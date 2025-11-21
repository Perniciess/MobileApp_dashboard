import { Client, Message as PahoMessage } from 'paho-mqtt'
import { useEffect, useState } from 'react'

const MQTT_URL = 'wss://test.mosquitto.org:8081/mqtt'
type Listener = (value: string) => void

const topicListeners = new Map<string, Set<Listener>>()
let client: Client | null = null

function generateClientId() {
	return `app_${Math.random().toString(16).slice(2)}_${Date.now()}`
}

function initClient(): Client {
	if (client)
		return client

	client = new Client(MQTT_URL, generateClientId())

	client.onMessageArrived = (msg: PahoMessage) => {
		const listeners = topicListeners.get(msg.destinationName)
		if (listeners) {
			listeners.forEach(fn => fn(msg.payloadString || ''))
		}
	}

	client.onConnectionLost = () => {
		console.warn('MQTT disconnected — reconnecting...')
		setTimeout(connectClient, 2000)
	}

	connectClient()
	return client
}

function connectClient() {
	if (!client || client.isConnected())
		return

	client.connect({
		keepAliveInterval: 60,
		reconnect: true,
		onSuccess: () => {
			console.log('MQTT connected')
			for (const topic of topicListeners.keys()) {
				client?.subscribe(topic)
			}
		},
		onFailure: (err) => {
			console.error('MQTT connect failed:', err)
			setTimeout(connectClient, 2000)
		},
	})
}

export function mqttPublish(topic: string, payload: string) {
	const c = initClient()
	if (!c.isConnected()) {
		console.warn('MQTT not connected, skipping publish')
		return
	}

	const msg = new PahoMessage(payload)
	msg.destinationName = topic
	c.send(msg)
}

export function useMqtt(topic: string, defaultValue = '0') {
	const [value, setValue] = useState(defaultValue)

	useEffect(() => {
		const c = initClient()

		if (!topicListeners.has(topic))
			topicListeners.set(topic, new Set())
		topicListeners.get(topic)?.add(setValue)

		if (c.isConnected())
			c.subscribe(topic)

		return () => {
			const listeners = topicListeners.get(topic)
			listeners?.delete(setValue)
			if (!listeners || listeners.size === 0) {
				c.unsubscribe(topic)
				topicListeners.delete(topic)
			}
		}
	}, [topic])

	return value
}

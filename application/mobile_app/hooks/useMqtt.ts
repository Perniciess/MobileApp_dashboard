import { Client, Message as PahoMessage } from 'paho-mqtt'
import { useEffect, useState } from 'react'

const MQTT_URL = 'wss://test.mosquitto.org:8081/mqtt'

type Listener = (value: string) => void

const topicListeners = new Map<string, Set<Listener>>()
const topicLastValue = new Map<string, string>()
const pendingPublishes: Array<{ topic: string; payload: string; retained?: boolean }> = []

let client: Client | null = null
let connecting = false

function generateClientId() {
	return `app_${Math.random().toString(16).slice(2)}_${Date.now()}`
}

function ensureClient(): Client {
	if (client) return client

	client = new Client(MQTT_URL, generateClientId())

	client.onMessageArrived = (msg: PahoMessage) => {
		const topic = msg.destinationName
		const payload = msg.payloadString ?? ''
		topicLastValue.set(topic, payload)
		topicListeners.get(topic)?.forEach(fn => fn(payload))
	}

	client.onConnectionLost = () => {
		connecting = false
		setTimeout(connectClient, 1500)
	}

	connectClient()
	return client
}

function connectClient() {
	if (!client || client.isConnected() || connecting) return
	connecting = true

	client.connect({
		keepAliveInterval: 60,
		reconnect: true,
		onSuccess: () => {
			connecting = false
			for (const topic of topicListeners.keys()) {
				client!.subscribe(topic)
			}

			while (client!.isConnected() && pendingPublishes.length) {
				const { topic, payload, retained } = pendingPublishes.shift()!
				const msg = new PahoMessage(payload)
				msg.destinationName = topic
				msg.retained = Boolean(retained)
				client!.send(msg)
			}
		},
		onFailure: () => {
			connecting = false
			setTimeout(connectClient, 1500)
		},
	})
}

export function mqttPublish(topic: string, payload: string, opts?: { retained?: boolean }) {
	const c = ensureClient()

	if (!c.isConnected()) {
		pendingPublishes.push({ topic, payload, retained: opts?.retained })
		connectClient()
		return
	}

	const msg = new PahoMessage(payload)
	msg.destinationName = topic
	msg.retained = Boolean(opts?.retained)
	c.send(msg)
}

export function useMqtt(topic: string, defaultValue = '0') {
	const [value, setValue] = useState(() => topicLastValue.get(topic) ?? defaultValue)

	useEffect(() => {
		const c = ensureClient()

		if (!topicListeners.has(topic)) {
			topicListeners.set(topic, new Set())
		}
		topicListeners.get(topic)!.add(setValue)

		if (c.isConnected()) c.subscribe(topic)

		return () => {
			const set = topicListeners.get(topic)
			set?.delete(setValue)
			if (!set || set.size === 0) {
				if (c.isConnected()) c.unsubscribe(topic)
				topicListeners.delete(topic)
			}
		}
	}, [topic])

	return value
}

// src/hooks/useMqtt.ts
import { useEffect, useState } from 'react';
import { Client } from 'paho-mqtt';

const MQTT_BROKER = 'broker.hivemq.com';
const MQTT_PORT = 8000;

// Один клиент на всё приложение
let client: Client | null = null;

function initClient() {
    if (client) return client;

    client = new Client(
        MQTT_BROKER,
        Number(MQTT_PORT),
        `esp32_app_${Math.random().toString(16).slice(2)}`
    );

    client.connect({
        onSuccess: () => console.log('MQTT connected'),
        onFailure: (err) => console.error('MQTT connect failed:', err),
        useSSL: false
    });

    return client;
}

/**
 * Хук, возвращающий актуальное значение по MQTT-топику.
 */
export function useMqtt(topic: string, defaultValue = '0') {
    const [value, setValue] = useState(defaultValue);

    useEffect(() => {
        const client = initClient();

        const handleMessage = (message: any) => {
            if (message.destinationName === topic) {
                setValue(message.payloadString);
            }
        };

        const handleConnected = () => {
            client.subscribe(topic);
            console.log(`Subscribed to ${topic}`);
        };

        // Если клиент уже подключен — сразу подписываемся
        if (client.isConnected()) handleConnected();
        else client.connect = handleConnected;

        client.onMessageArrived = handleMessage;

        return () => {
            if (client.isConnected()) {
                client.unsubscribe(topic);
                console.log(`Unsubscribed from ${topic}`);
            }
        };
    }, [topic]);

    return value;
}

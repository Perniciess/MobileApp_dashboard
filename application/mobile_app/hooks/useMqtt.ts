// src/hooks/useMqtt.ts
import { useEffect, useState } from 'react';
import { Client, Message } from 'paho-mqtt';

const MQTT_BROKER = 'test.mosquitto.org';
const MQTT_PORT = 8080;

// Глобальные переменные
let client: Client | null = null;
const subscribers: { topic: string; setValue: (v: string) => void }[] = [];

function initClient() {
  if (client) return client;

  const clientId = `esp32_app_${Math.random().toString(16).slice(2)}`;

  // Правильный WebSocket URL
  client = new Client(`ws://${MQTT_BROKER}:${MQTT_PORT}/mqtt`, clientId);

  client.onConnectionLost = (resp) => {
    console.warn('MQTT connection lost:', resp.errorMessage);
  };

  // Глобальный обработчик — один на весь клиент
  client.onMessageArrived = (message: Message) => {
    const topic = message.destinationName;
    const payload = message.payloadString;

    // Рассылаем всем, кто подписан на этот топик
    subscribers.forEach((sub) => {
      if (sub.topic === topic) {
        sub.setValue(payload);
      }
    });
  };

  client.connect({
    useSSL: false,
    timeout: 10,
    keepAliveInterval: 60,
    onSuccess: () => {
      console.log('MQTT connected');

      // Подписываемся на все накопленные топики
      subscribers.forEach(({ topic }) => {
        client?.subscribe(topic);
        console.log(`Subscribed to ${topic}`);
      });
    },
    onFailure: (err) => {
      console.error('MQTT connect failed:', err);
    },
  });

  return client;
}

export function useMqtt(topic: string, defaultValue = '0') {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    const client = initClient();

    // Добавляем подписку
    const subscription = { topic, setValue };
    subscribers.push(subscription);

    // Если уже подключены — подписываемся сразу
    if (client.isConnected()) {
      client.subscribe(topic);
      console.log(`Subscribed to ${topic}`);
    }

    // Очистка при размонтировании
    return () => {
      const index = subscribers.indexOf(subscription);
      if (index !== -1) {
        subscribers.splice(index, 1);
      }

      if (client.isConnected()) {
        client.unsubscribe(topic);
        console.log(`Unsubscribed from ${topic}`);
      }
    };
  }, [topic]); // ← Только при смене topic

  return value;
}
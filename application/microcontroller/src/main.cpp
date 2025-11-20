#include <Arduino.h>
#include <WiFi.h>
#include <ArduinoMqttClient.h>
#include "DHT.h"


const char ssid[] = "138-40";
const char pass[] = "10022022"; 

const char broker[] = "test.mosquitto.org";
int        port     = 1883;
const char topicTemperature[] = "esp32/pernicies/temperature";
const char topicHumidity[]    = "esp32/pernicies/humidity";

WiFiClient wifiClient;
MqttClient mqttClient(wifiClient);

#define DHTPIN 4 
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

unsigned long lastMillis = 0;
const unsigned long interval = 5000;


void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println(ssid);
  WiFi.begin(ssid, pass);

  while (WiFi.status() != WL_CONNECTED) {
    Serial.print(".");
    delay(1000);
  }
  Serial.println("\nWiFi connected!");

  if (!mqttClient.connect(broker, port)) {
    Serial.print("MQTT connection failed! Error code = ");
    Serial.println(mqttClient.connectError());
    while (1);
  }
  Serial.println("Connected to MQTT broker!");

  dht.begin();
}

void loop() {
  mqttClient.poll();

  int messageSize = mqttClient.parseMessage();
  if (messageSize) {
    Serial.print("Received [");
    Serial.print(mqttClient.messageTopic());
    Serial.print("]: ");
    while (mqttClient.available()) {
      Serial.print((char)mqttClient.read());
    }
    Serial.println();
  }

  if (millis() - lastMillis > interval) {
    lastMillis = millis();

    float h = dht.readHumidity();
    float t = dht.readTemperature();

    mqttClient.beginMessage(topicTemperature);
    mqttClient.print(t);
    mqttClient.endMessage();

    mqttClient.beginMessage(topicHumidity);
    mqttClient.print(h);
    mqttClient.endMessage();
  }
}
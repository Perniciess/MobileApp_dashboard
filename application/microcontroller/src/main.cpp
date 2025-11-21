#include <Arduino.h>
#include <WiFi.h>
#include <ArduinoMqttClient.h>
#include "DHT.h"

const char ssid[] = "138-40";
const char pass[] = "10022022";

const char broker[] = "test.mosquitto.org";
int port = 1883;


const char topicTemperature[] = "esp32/pernicies/temperature";
const char topicHumidity[]    = "esp32/pernicies/humidity";
const char topicControl[]     = "esp32/pernicies/control";

WiFiClient wifiClient;
MqttClient mqttClient(wifiClient);

#define DHTPIN 4 
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

unsigned long lastMillis = 0;
const unsigned long interval = 5000;

bool sensorEnabled = true;

void setup() {
  Serial.begin(115200);
  delay(1000);

  WiFi.begin(ssid, pass);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    Serial.print(".");
    delay(500);
  }
  Serial.println("\nWiFi connected!");

  if (!mqttClient.connect(broker, port)) {
    Serial.print("MQTT connection failed! Error code = ");
    Serial.println(mqttClient.connectError());
    while (1);
  }
  Serial.println("Connected to MQTT broker!");

  mqttClient.subscribe(topicControl);

  dht.begin();
}

void loop() {
  mqttClient.poll();

  int messageSize = mqttClient.parseMessage();
  if (messageSize) {
    String topic = mqttClient.messageTopic();
    String payload = "";
    while (mqttClient.available()) {
      payload += (char)mqttClient.read();
    }

    Serial.print("Received [");
    Serial.print(topic);
    Serial.print("]: ");
    Serial.println(payload);

    if (topic == topicControl) {
      payload.trim();
      if (payload == "ON") sensorEnabled = true;
      else if (payload == "OFF") sensorEnabled = false;
    }
  }

  if (sensorEnabled && millis() - lastMillis > interval) {
    lastMillis = millis();

    float h = dht.readHumidity();
    float t = dht.readTemperature();

    if (!isnan(t)) {
      mqttClient.beginMessage(topicTemperature);
      mqttClient.print(t);
      mqttClient.endMessage();
    }

    if (!isnan(h)) {
      mqttClient.beginMessage(topicHumidity);
      mqttClient.print(h);
      mqttClient.endMessage();
    }
  }
}

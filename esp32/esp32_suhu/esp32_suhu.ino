// ESP32 + DS18B20 -> hantar suhu ke API PHP (HTTPS) setiap 60 saat.
// Pustaka: OneWire, DallasTemperature (Library Manager). Papan: "ESP32 Dev Module".
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include <OneWire.h>
#include <DallasTemperature.h>

// ====== UBAH BAHAGIAN INI ======
const char* WIFI_SSID = "NAMA_WIFI";
const char* WIFI_PASS = "KATA_LALUAN_WIFI";
const char* API_URL   = "https://domain-anda.my/iot/baca.php";
const char* API_KEY   = "KUNCI_RAHSIA_ANDA";   // sama seperti config.php
const char* DEVICE_ID = "peti-01";
const int   PIN_DATA  = 4;                       // pin DATA sensor DS18B20
const unsigned long SELANG_MS = 60UL * 1000UL;   // 60 saat
// ================================

OneWire oneWire(PIN_DATA);
DallasTemperature sensor(&oneWire);
unsigned long terakhir = 0;

void sambungWiFi() {
  if (WiFi.status() == WL_CONNECTED) return;
  Serial.print("Menyambung WiFi");
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  for (int i = 0; i < 40 && WiFi.status() != WL_CONNECTED; i++) { delay(500); Serial.print("."); }
  Serial.println(WiFi.status() == WL_CONNECTED ? " berjaya" : " gagal");
}

bool hantar(float suhu) {
  WiFiClientSecure klien;
  klien.setInsecure();   // MUDAH untuk ujian. Produksi: gunakan setCACert() dengan sijil akar pelayan anda.
  HTTPClient http;
  if (!http.begin(klien, API_URL)) return false;
  http.addHeader("Content-Type", "application/json");
  http.addHeader("X-API-Key", API_KEY);
  http.setTimeout(8000);
  String badan = String("{\"device\":\"") + DEVICE_ID + "\",\"suhu\":" + String(suhu, 2) + ",\"rssi\":" + WiFi.RSSI() + "}";
  int kod = http.POST(badan);
  Serial.printf("POST %s -> %d\n", badan.c_str(), kod);
  http.end();
  return kod == 200;
}

void setup() {
  Serial.begin(115200);
  sensor.begin();
  sambungWiFi();
}

void loop() {
  if (millis() - terakhir >= SELANG_MS || terakhir == 0) {
    terakhir = millis();
    sambungWiFi();
    sensor.requestTemperatures();
    float t = sensor.getTempCByIndex(0);
    if (t == DEVICE_DISCONNECTED_C || t < -55 || t > 125) {
      Serial.println("Sensor tidak dikesan / bacaan tidak sah, langkau.");
    } else {
      bool ok = false;
      for (int cuba = 0; cuba < 3 && !ok; cuba++) { ok = hantar(t); if (!ok) delay(2000); }
      if (!ok) Serial.println("Gagal hantar selepas 3 cubaan (akan cuba pada kitaran seterusnya).");
    }
  }
  delay(200);
}

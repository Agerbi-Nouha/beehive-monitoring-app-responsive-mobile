import React from 'react';

import imgDht from '../assets/sensors/dht.png';
import imgLoad from '../assets/sensors/loadcell.png';
import imgLdr from '../assets/sensors/ldr.png';
import imgPir from '../assets/sensors/pir.png';
import imgRain from '../assets/sensors/rain.png';
import imgFlame from '../assets/sensors/flame.png';
import imgMic from '../assets/sensors/microphone.png';
import imgGps from '../assets/sensors/gps.png';

const sensors = [
  {
    name: 'Temperature + Humidity (DHT)',
    img: imgDht,
    fields: ['temperature', 'humidity'],
    desc: 'Monitors hive microclimate. Healthy brood often stays in a narrow temperature band.',
  },
  {
    name: 'Weight (Load Cell + HX711)',
    img: imgLoad,
    fields: ['weight'],
    desc: 'Tracks nectar flow, swarming (rapid drops), and colony consumption over time.',
  },
  {
    name: 'Light (LDR)',
    img: imgLdr,
    fields: ['light'],
    desc: 'Helps detect lid openings or daylight patterns. Used for night correlation in sound alerts.',
  },
  {
    name: 'Motion (PIR)',
    img: imgPir,
    fields: ['motion'],
    desc: 'Detects movement near the hive—useful for intrusions or unusual activity.',
  },
  {
    name: 'Rain Sensor',
    img: imgRain,
    fields: ['rain'],
    desc: 'Used to reduce false positives in sound alerts and interpret foraging patterns.',
  },
  {
    name: 'Flame Sensor',
    img: imgFlame,
    fields: ['flame'],
    desc: 'Safety sensor. Triggers high-severity alerts when flame is detected.',
  },
  {
    name: 'Sound (Microphone Module)',
    img: imgMic,
    fields: ['soundRms', 'soundPeakHz'],
    desc: 'Uses RMS energy and dominant frequency (Hz). Smart alerts consider baseline + correlations.',
  },
  {
    name: 'GPS Module',
    img: imgGps,
    fields: ['lat', 'lng'],
    desc: 'Reports hive coordinates (optional). Map page can open hive location in Google Maps.',
  },
];

export default function Sensors() {
  return (
    <div className="space-y-4 sm:space-y-5">
      <div>
        <h1 className="text-2xl font-semibold sm:text-3xl">Sensors</h1>
        <div className="text-sm text-muted">Real sensor images are included in <code>src/assets/sensors</code>.</div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {sensors.map((s) => (
          <div key={s.name} className="card overflow-hidden">
            <div className="aspect-[4/3] bg-black/5 dark:bg-white/5 flex items-center justify-center">
              <img src={s.img} alt={s.name} className="h-full w-full object-contain p-3" />
            </div>
            <div className="space-y-3 p-4">
              <div className="font-semibold">{s.name}</div>
              <div className="text-sm text-muted">{s.desc}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {s.fields.map((f) => (
                  <span key={f} className="badge bg-accent/10 text-accent">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-4 text-sm">
        <div className="mb-2 font-semibold">ESP32 payload fields</div>
        <div className="text-muted">
          Live hives send measurements to <code>/api/sensors</code> with header <code>x-api-key</code>. Fields:
        </div>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-black/5 p-3 text-xs dark:bg-white/5">{`{
  "temperature": 35.2,
  "humidity": 62.1,
  "weight": 27.65,
  "battery": 78.0,
  "light": 120,
  "motion": 0,
  "rain": 0,
  "flame": 0,
  "lat": 36.8008,
  "lng": 10.1800,
  "soundRms": 0.031,
  "soundPeakHz": 320,
  "soundBands": [ ... optional ... ]
}`}</pre>
      </div>
    </div>
  );
}

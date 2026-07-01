import { useMemo } from 'react'
import './WeatherScene.css'

function range(n) {
  return Array.from({ length: n }, (_, i) => i)
}

function seededRandom(seed) {
  let x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

function SunScene() {
  return (
    <div className="scene scene-clear-day">
      <div className="sun">
        <div className="sun-core" />
        <div className="sun-rays" />
      </div>
    </div>
  )
}

function ClearNightScene() {
  const stars = useMemo(() => range(28).map((i) => ({
    top: seededRandom(i * 3.1) * 70,
    left: seededRandom(i * 7.7) * 100,
    delay: seededRandom(i * 1.3) * 4,
    size: 1 + seededRandom(i * 9.1) * 1.6
  })), [])

  return (
    <div className="scene scene-clear-night">
      <div className="moon">
        <div className="moon-crater c1" />
        <div className="moon-crater c2" />
        <div className="moon-crater c3" />
      </div>
      {stars.map((s, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`
          }}
        />
      ))}
    </div>
  )
}

function Clouds({ count = 3, className = '' }) {
  const clouds = useMemo(() => range(count).map((i) => ({
    top: 10 + seededRandom(i * 5.2) * 40,
    scale: 0.7 + seededRandom(i * 2.4) * 0.6,
    duration: 40 + seededRandom(i * 6.6) * 30,
    delay: -seededRandom(i * 8.8) * 40
  })), [count])

  return (
    <>
      {clouds.map((c, i) => (
        <div
          key={i}
          className={`cloud ${className}`}
          style={{
            top: `${c.top}%`,
            transform: `scale(${c.scale})`,
            animationDuration: `${c.duration}s`,
            animationDelay: `${c.delay}s`
          }}
        >
          <div className="cloud-puff a" />
          <div className="cloud-puff b" />
          <div className="cloud-puff c" />
        </div>
      ))}
    </>
  )
}

function PartlyCloudyScene() {
  return (
    <div className="scene scene-partly-cloudy">
      <div className="sun small">
        <div className="sun-core" />
        <div className="sun-rays" />
      </div>
      <Clouds count={2} />
    </div>
  )
}

function CloudyScene({ night = false }) {
  return (
    <div className={`scene ${night ? 'scene-cloudy-night' : 'scene-cloudy'}`}>
      <Clouds count={4} className="dense" />
    </div>
  )
}

function RainScene({ heavy = false }) {
  const drops = useMemo(() => range(heavy ? 60 : 34).map((i) => ({
    left: seededRandom(i * 4.4) * 100,
    duration: 0.5 + seededRandom(i * 3.3) * 0.4,
    delay: -seededRandom(i * 9.9) * 2
  })), [heavy])

  return (
    <div className="scene scene-rain">
      <Clouds count={3} className="dense low" />
      <div className="rain-layer">
        {drops.map((d, i) => (
          <div
            key={i}
            className="raindrop"
            style={{
              left: `${d.left}%`,
              animationDuration: `${d.duration}s`,
              animationDelay: `${d.delay}s`
            }}
          />
        ))}
      </div>
    </div>
  )
}

function StormScene() {
  const drops = useMemo(() => range(46).map((i) => ({
    left: seededRandom(i * 5.5) * 100,
    duration: 0.4 + seededRandom(i * 2.2) * 0.3,
    delay: -seededRandom(i * 6.6) * 2
  })), [])

  return (
    <div className="scene scene-storm">
      <Clouds count={3} className="dense low storm" />
      <div className="rain-layer">
        {drops.map((d, i) => (
          <div
            key={i}
            className="raindrop storm-drop"
            style={{
              left: `${d.left}%`,
              animationDuration: `${d.duration}s`,
              animationDelay: `${d.delay}s`
            }}
          />
        ))}
      </div>
      <div className="lightning" />
    </div>
  )
}

function SnowScene() {
  const flakes = useMemo(() => range(42).map((i) => ({
    left: seededRandom(i * 4.1) * 100,
    duration: 6 + seededRandom(i * 3.7) * 6,
    delay: -seededRandom(i * 8.2) * 10,
    size: 3 + seededRandom(i * 5.5) * 4,
    drift: -20 + seededRandom(i * 9.3) * 40
  })), [])

  return (
    <div className="scene scene-snow">
      <Clouds count={3} className="dense low pale" />
      <div className="snow-layer">
        {flakes.map((f, i) => (
          <div
            key={i}
            className="snowflake"
            style={{
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              '--drift': `${f.drift}px`
            }}
          />
        ))}
      </div>
    </div>
  )
}

function FogScene() {
  return (
    <div className="scene scene-fog">
      {range(4).map((i) => (
        <div key={i} className={`fog-band band-${i}`} />
      ))}
    </div>
  )
}

const scenes = {
  'clear-day': SunScene,
  'clear-night': ClearNightScene,
  'partly-cloudy': PartlyCloudyScene,
  'cloudy-night': () => <CloudyScene night />,
  cloudy: () => <CloudyScene />,
  rain: () => <RainScene />,
  drizzle: () => <RainScene />,
  storm: StormScene,
  snow: SnowScene,
  fog: FogScene
}

export default function WeatherScene({ scene }) {
  const Scene = scenes[scene] || CloudyScene
  return (
    <div className="weather-scene">
      <Scene />
    </div>
  )
}

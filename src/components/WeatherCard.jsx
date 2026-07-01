import { useTranslation } from 'react-i18next' // Импортируем хук локализации
import WeatherScene from './WeatherScene'
import { resolveScene, isDaytime } from '../utils/weatherCode' 
import { cityTime, formatFullDate, round } from '../utils/time'
import './WeatherCard.css'

export default function WeatherCard({ data }) {
  const { t } = useTranslation() // Инициализируем хук перевода
  const weatherId = data.weather[0].id
  const day = isDaytime(data)
  const scene = resolveScene(weatherId, day)
  const now = cityTime(data.dt, data.timezone)

  // Проверяем, идет ли сейчас дождь
  const isRainy = scene === 'rain' || scene === 'drizzle'

  // Генерируем 20 уникальных капель со случайным смещением, задержкой и скоростью падения
  const rainDrops = isRainy
    ? Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 1.5}s`,
        duration: `${0.6 + Math.random() * 0.4}s`,
      }))
    : []

  return (
    <div className="weather-card">
      <WeatherScene scene={scene} />
      
      {/* Если идет дождь, добавляем контейнер с падающими каплями */}
      {isRainy && (
        <div className="rain-drops-container">
          {rainDrops.map((drop) => (
            <div
              key={drop.id}
              className="rain-drop"
              style={{
                left: drop.left,
                animationDelay: drop.delay,
                animationDuration: drop.duration
              }}
            />
          ))}
        </div>
      )}

      <div className="weather-card-overlay">
        <div className="weather-card-top">
          <span className="type-mono-label location-label">
            {data.name}{data.sys?.country ? `, ${data.sys.country}` : ''}
          </span>
          <span className="type-micro date-label">{formatFullDate(now)}</span>
        </div>

        <div className="weather-card-main">
          <span className="type-hero temp-display">{round(data.main.temp)}°</span>
          <div className="weather-card-desc">
            <span className="type-feature">{t(scene)}</span>
            <span className="type-body feels-like">
              {t('feels_like')} {round(data.main.feels_like)}°
            </span>
          </div>
        </div>

        <div className="weather-card-range type-caption">
          <span>{t('min')} {round(data.main.temp_min)}°</span>
          <span className="range-divider" />
          <span>{t('max')} {round(data.main.temp_max)}°</span>
        </div>
      </div>
    </div>
  )
}
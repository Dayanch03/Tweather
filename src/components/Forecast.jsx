import { useTranslation } from 'react-i18next' // Импортируем хук
import { resolveScene } from '../utils/weatherCode'
import { cityTime, formatHour } from '../utils/time'
import './Forecast.css'

const miniIcons = {
  'clear-day': '☀',
  'clear-night': '☾',
  'partly-cloudy': '⛅',
  'cloudy-night': '☁',
  cloudy: '☁',
  rain: '☂',
  drizzle: '☂',
  storm: '⚡',
  snow: '❄',
  fog: '≈'
}

export default function Forecast({ items, timezone, title }) {
  const { t } = useTranslation() // Инициализируем перевод

  if (!items.length) {
    return (
      <div className="forecast">
        <span className="type-mono-label forecast-title">{title}</span>
        <span className="type-body forecast-empty">
          {t('no_forecast_data')} {/* Используем ключ перевода */}
        </span>
      </div>
    )
  }

  return (
    <div className="forecast">
      <span className="type-mono-label forecast-title">{title}</span>
      <div className="forecast-row">
        {items.map((item) => {
          const time = cityTime(item.dt, timezone)
          const scene = resolveScene(item.weather[0].id, true)
          return (
            <div className="forecast-item" key={item.dt}>
              <span className="type-caption forecast-time">{formatHour(time)}</span>
              <span className="forecast-icon">{miniIcons[scene]}</span>
              <span className="type-body forecast-temp">{Math.round(item.main.temp)}°</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
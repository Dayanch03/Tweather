import { useTranslation } from 'react-i18next' // Импортируем хук
import { resolveScene } from '../utils/weatherCode' // Убрали sceneLabels
import { formatDayLabel, round } from '../utils/time'
import './DailyForecast.css'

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

export default function DailyForecast({ days, isTodayFirst }) {
  const { t } = useTranslation() // Инициализируем t()

  return (
    <div className="daily-forecast">
      {days.map((day, idx) => {
        const scene = resolveScene(day.weatherId, true)
        const isToday = isTodayFirst && idx === 0
        return (
          <div className="daily-row" key={day.key}>
            <span className="type-body daily-day">
              {isToday ? t('today') : formatDayLabel(day.date)}
            </span>
            <span className="daily-condition">
              <span className="daily-icon" aria-hidden="true">{miniIcons[scene]}</span>
              {/* Описание погоды снизу теперь тоже переводится динамически */}
              <span className="type-caption daily-desc">{t(scene)}</span>
            </span>
            <span className="type-body daily-range">
              <span className="daily-max">{round(day.max)}°</span>
              <span className="daily-min">{round(day.min)}°</span>
            </span>
          </div>
        )
      })}
    </div>
  )
}
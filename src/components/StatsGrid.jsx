import { useTranslation } from 'react-i18next'
import './StatsGrid.css'

function windDirection(deg) {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  return dirs[Math.round(deg / 22.5) % 16]
}

export default function StatsGrid({ data }) {
  const { t } = useTranslation()

  // Функция для определения подсказок в зависимости от языка
  const getHumidityHint = (h) => h > 70 ? t('high') : h < 30 ? t('low') : t('comfortable')
  const getVisibilityHint = (v) => v >= 10000 ? t('excellent') : t('limited')

  const stats = [
    {
      label: t('humidity'),
      value: `${data.main.humidity}%`,
      hint: getHumidityHint(data.main.humidity)
    },
    {
      label: t('wind'),
      value: `${Math.round(data.wind.speed)} ${t('m_s')}`,
      hint: windDirection(data.wind.deg ?? 0)
    },
    {
      label: t('pressure'),
      value: `${Math.round(data.main.pressure * 0.75006)} ${t('mm_hg')}`,
      hint: `${data.main.pressure} hPa`
    },
    {
      label: t('visibility'),
      value: `${(data.visibility / 1000).toFixed(1)} ${t('km')}`,
      hint: getVisibilityHint(data.visibility)
    }
  ]

  return (
    <div className="stats-grid">
      {stats.map((s) => (
        <div className="stat-card" key={s.label}>
          <span className="type-mono-label stat-label">{s.label}</span>
          <span className="type-card-heading stat-value">{s.value}</span>
          <span className="type-caption stat-hint">{s.hint}</span>
        </div>
      ))}
    </div>
  )
}
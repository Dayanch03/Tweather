import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useWeather } from './hooks/useWeather'
import { groupByDay } from './utils/groupForecast'
import { dateKey, cityTime } from './utils/time'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import StatsGrid from './components/StatsGrid'
import Forecast from './components/Forecast'
import DailyForecast from './components/DailyForecast'
import RangeTabs from './components/RangeTabs'
import StatusPanel from './components/StatusPanel'
import './i18n' // Подключение вашей конфигурации локализации
import './App.css'

export default function App() {
  const { t, i18n } = useTranslation()
  const { current, forecast, status, error, fetchByCity, useGeolocation } = useWeather()
  const [range, setRange] = useState('today')

  const dayGroups = useMemo(() => {
    if (!forecast || !current) return []
    return groupByDay(forecast.list, current.timezone)
  }, [forecast, current])

  const isHourly = range === 'today' || range === 'tomorrow'

  const hourlyItems = useMemo(() => {
    if (!isHourly || !current) return []
    const targetOffset = range === 'today' ? 0 : 1
    const targetDate = new Date(cityTime(current.dt, current.timezone).getTime() + targetOffset * 86400000)
    const targetKey = dateKey(targetDate)
    return dayGroups.find((g) => g.key === targetKey)?.items ?? []
  }, [dayGroups, isHourly, range, current])

  const requestedDays = { '3d': 3, '5d': 5 }[range]
  const dailyGroups = requestedDays ? dayGroups.slice(0, requestedDays) : []
  const isLimited = requestedDays && dayGroups.length < requestedDays

  return (
    /* Добавляем key={i18n.language}, чтобы при смене языка всё дерево компонентов, 
       включая функции дат в time.js, мгновенно принудительно обновлялось */
    <div className="app" key={i18n.language}>
      <header className="app-header">
        <div className="brand">
          <h1 className="tweather-logo">Tweather</h1>
          <span className="type-micro brand-sub">{t('realtime')}</span>
        </div>
        
        {/* Исправленный и очищенный от двойных тегов переключатель языков */}
        <div className="lang-switcher">
          <button 
            className={i18n.language === 'tm' ? 'active-lang' : ''} 
            onClick={() => i18n.changeLanguage('tm')}
            title="Türkmençe"
          >
            TM
          </button>
          <button 
            className={i18n.language === 'ru' ? 'active-lang' : ''} 
            onClick={() => i18n.changeLanguage('ru')}
            title="Русский"
          >
            RU
          </button>
          <button 
            className={i18n.language === 'en' ? 'active-lang' : ''} 
            onClick={() => i18n.changeLanguage('en')}
            title="English"
          >
            EN
          </button>
        </div>

        <SearchBar onSearch={fetchByCity} onLocate={useGeolocation} loading={status === 'loading'} />
      </header>

      <main className="app-main">
        {status === 'loading' && !current && <StatusPanel status={status} error={error} onRetry={useGeolocation} />}
        {status === 'error' && !current && <StatusPanel status={status} error={error} onRetry={useGeolocation} />}

        {current && (
          <>
            <WeatherCard data={current} />
            <StatsGrid data={current} />

            <section className="forecast-section">
              <RangeTabs value={range} onChange={setRange} />

              {isHourly && (
                <Forecast items={hourlyItems} timezone={current.timezone} title={t(range)} />
              )}

              {!isHourly && (
                <div className="daily-section">
                  <span className="type-mono-label forecast-title">{t(range)}</span>
                  <DailyForecast days={dailyGroups} isTodayFirst />
                  {isLimited && (
                    <span className="type-caption range-limit-note">
                      {t('limit_note', { count: dayGroups.length })}
                    </span>
                  )}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <footer className="app-footer type-micro">
        <span>{t('provider')}</span>
      </footer>
    </div>
  )
}
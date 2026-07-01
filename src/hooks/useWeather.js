import { useState, useCallback, useEffect } from 'react'

const API_KEY = import.meta.env.VITE_OWM_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

function buildQuery(params) {
  const search = new URLSearchParams({
    appid: API_KEY,
    units: 'metric',
    lang: 'ru',
    ...params
  })
  return search.toString()
}

export function useWeather() {
  const [current, setCurrent] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [status, setStatus] = useState('idle') // idle | loading | ready | error
  const [error, setError] = useState(null)

  const fetchByCoords = useCallback(async (lat, lon) => {
    setStatus('loading')
    setError(null)
    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${BASE_URL}/weather?${buildQuery({ lat, lon })}`),
        fetch(`${BASE_URL}/forecast?${buildQuery({ lat, lon })}`)
      ])

      if (!currentRes.ok) throw new Error('Не удалось получить погоду для этой точки')
      if (!forecastRes.ok) throw new Error('Не удалось получить прогноз')

      const currentData = await currentRes.json()
      const forecastData = await forecastRes.json()

      setCurrent(currentData)
      setForecast(forecastData)
      setStatus('ready')
    } catch (err) {
      setError(err.message || 'Что-то пошло не так')
      setStatus('error')
    }
  }, [])

  const fetchByCity = useCallback(async (city) => {
    setStatus('loading')
    setError(null)
    try {
      const currentRes = await fetch(`${BASE_URL}/weather?${buildQuery({ q: city })}`)
      if (!currentRes.ok) {
        if (currentRes.status === 404) throw new Error('Город не найден')
        throw new Error('Не удалось получить погоду')
      }
      const currentData = await currentRes.json()

      const forecastRes = await fetch(`${BASE_URL}/forecast?${buildQuery({ q: city })}`)
      if (!forecastRes.ok) throw new Error('Не удалось получить прогноз')
      const forecastData = await forecastRes.json()

      setCurrent(currentData)
      setForecast(forecastData)
      setStatus('ready')
    } catch (err) {
      setError(err.message || 'Что-то пошло не так')
      setStatus('error')
    }
  }, [])

  const useGeolocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Геолокация не поддерживается браузером')
      setStatus('error')
      return
    }
    setStatus('loading')
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchByCoords(pos.coords.latitude, pos.coords.longitude),
      () => {
        setError('Не удалось определить местоположение')
        setStatus('error')
      },
      { timeout: 8000 }
    )
  }, [fetchByCoords])

  useEffect(() => {
    useGeolocation()
  }, [useGeolocation])

  return { current, forecast, status, error, fetchByCity, fetchByCoords, useGeolocation }
}

// OpenWeatherMap коды состояний: https://openweathermap.org/weather-conditions
// сводим их к небольшому набору сцен для анимации

export function resolveScene(weatherId, isDay) {
  if (weatherId >= 200 && weatherId < 300) return 'storm'
  if (weatherId >= 300 && weatherId < 400) return 'drizzle'
  if (weatherId >= 500 && weatherId < 600) return 'rain'
  if (weatherId >= 600 && weatherId < 700) return 'snow'
  if (weatherId >= 700 && weatherId < 800) return 'fog'
  if (weatherId === 800) return isDay ? 'clear-day' : 'clear-night'
  if (weatherId === 801 || weatherId === 802) return isDay ? 'partly-cloudy' : 'cloudy-night'
  if (weatherId >= 803) return 'cloudy'
  return 'cloudy'
}

export function isDaytime(current) {
  if (!current?.sys || !current?.dt) return true
  const { sunrise, sunset } = current.sys
  return current.dt >= sunrise && current.dt < sunset
}

export const sceneLabels = {
  'clear-day': 'Ясно',
  'clear-night': 'Ясная ночь',
  'partly-cloudy': 'Переменная облачность',
  'cloudy-night': 'Облачно',
  cloudy: 'Облачно',
  rain: 'Дождь',
  drizzle: 'Морось',
  storm: 'Гроза',
  snow: 'Снег',
  fog: 'Туман'
}

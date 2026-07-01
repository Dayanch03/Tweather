import i18n from 'i18next'

export function cityTime(unixSeconds, timezoneOffsetSeconds) {
  const utcMs = (unixSeconds + timezoneOffsetSeconds) * 1000
  return new Date(utcMs)
}

export function formatHour(date) {
  return date.toISOString().slice(11, 16)
}

export function formatWeekday(date) {
  // Достаем массив дней ("days") из i18n текущего выбранного языка
  const days = i18n.t('days', { returnObjects: true })
  const dayName = days[date.getUTCDay()]
  // Возвращает первые 3 буквы (например: "çar", "вос", "mon")
  return dayName ? dayName.substring(0, 3).toLowerCase() : ''
}

// === ИСПРАВЛЕННАЯ ФУНКЦИЯ ДЛЯ БОЛЬШОЙ КАРТОЧКИ ===
export function formatFullDate(date) {
  // Вытаскиваем массивы переведенных названий напрямую из i18n.js
  const days = i18n.t('days', { returnObjects: true })
  const months = i18n.t('months', { returnObjects: true })
  
  const dayOfWeek = days[date.getUTCDay()]
  const dayOfMonth = date.getUTCDate()
  const monthName = months[date.getUTCMonth()]

  // Для английского выстраиваем порядок: Wednesday, July 1
  if (i18n.language === 'en') {
    return `${dayOfWeek}, ${monthName} ${dayOfMonth}`
  }
  // Для русского и туркменского: Среда, 1 июля / Çarşenbe, 1 Ýanwar
  return `${dayOfWeek}, ${dayOfMonth} ${monthName}`
}

export function round(n) {
  return Math.round(n)
}

// === ИСПРАВЛЕННАЯ ФУНКЦИЯ ДЛЯ КАРТОЧЕК 3-5 ДНЕЙ ===
export function formatDayLabel(date) {
  const days = i18n.t('days', { returnObjects: true })
  const w = days[date.getUTCDay()] || ''
  return w.charAt(0).toUpperCase() + w.slice(1)
}

export function dateKey(date) {
  return date.toISOString().slice(0, 10)
}
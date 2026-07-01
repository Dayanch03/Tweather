import { cityTime, dateKey } from './time'

// API отдаёт срез на 5 дней вперёд с шагом 3 часа (максимум бесплатного тарифа).
// Группируем эти срезы по календарным дням в часовом поясе города.
export function groupByDay(list, timezone) {
  const groups = []
  const index = new Map()

  for (const item of list) {
    const date = cityTime(item.dt, timezone)
    const key = dateKey(date)
    let group = index.get(key)
    if (!group) {
      group = { key, date, items: [] }
      index.set(key, group)
      groups.push(group)
    }
    group.items.push({ ...item, _date: date })
  }

  return groups.map((group) => {
    const min = Math.min(...group.items.map((i) => i.main.temp_min))
    const max = Math.max(...group.items.map((i) => i.main.temp_max))
    // за "погоду дня" берём срез, ближайший к полудню — он лучше всего
    // представляет день, чем случайный первый попавшийся
    const midday = group.items.reduce((best, cur) => {
      const bestDiff = Math.abs(best._date.getUTCHours() - 13)
      const curDiff = Math.abs(cur._date.getUTCHours() - 13)
      return curDiff < bestDiff ? cur : best
    })
    return {
      key: group.key,
      date: group.date,
      items: group.items,
      min,
      max,
      weatherId: midday.weather[0].id
    }
  })
}

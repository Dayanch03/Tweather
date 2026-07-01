import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: { 
      translation: {
        today: "Today", tomorrow: "Tomorrow", '3d': "3 Days", '5d': "5 Days", app_name: "Tweather", realtime: "real-time", "humidity": "Humidity", "wind": "Wind", "pressure": "Pressure", "visibility": "Visibility",
        "m_s": "m/s", "mm_hg": "mmHg", "km": "km", "high": "High", "low": "Low", "comfortable": "Comfortable", "excellent": "Excellent", "limited": "Limited","no_forecast_data": "No further forecast data available for this day.","search_placeholder": "Search city...",
        "search_btn": "Find",
        "locate_title": "Locate me","today_hours": "Today, hourly",
        "tomorrow_hours": "Tomorrow, hourly",
        "next_3days": "Next 3 days",
        "next_5days": "Next 5 days",
        "3days": "3 Days",
        "5days": "5 Days",
        "provider": "Data provided by OpenWeatherMap",
        "limit_note": "Free OpenWeatherMap plan provides up to {{count}} days maximum, displaying all available days.",
        "feels_like": "Feels like",
        "min": "Min",
        "max": "Max",
        // Погодные состояния
        "clear-day": "Clear",
        "clear-night": "Clear",
        "partly-cloudy": "Partly cloudy",
        "cloudy-night": "Cloudy",
        "cloudy": "Cloudy",
        "rain": "Rain",
        "drizzle": "Drizzle",
        "storm": "Thunderstorm",
        "snow": "Snow",
        "fog": "Fog",
        // Массивы для надежного перевода дат
        "days": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "months": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
      } 
    },
    ru: { 
      translation: { 
        today: "Сегодня", tomorrow: "Завтра", '3d': "3 дня", '5d': "5 дней", app_name: "Tweather", realtime: "в реальном времени", "humidity": "Влажность", "wind": "Ветер", "pressure": "Давление", "visibility": "Видимость",
        "m_s": "м/с", "mm_hg": "мм рт. ст.", "km": "км", "high": "Высокая", "low": "Низкая", "comfortable": "Комфортная", "excellent": "Отличная", "limited": "Ограниченная","no_forecast_data": "На этот день срезов прогноза больше нет — данные заканчиваются раньше.","search_placeholder": "Найти город...",
        "search_btn": "Найти",
        "locate_title": "Определить местоположение" ,"today_hours": "Сегодня, по часам",
        "tomorrow_hours": "Завтра, по часам",
        "next_3days": "Ближайшие 3 дня",
        "next_5days": "Ближайшие 5 дней",
        "3days": "3 дня",
        "5days": "5 дней",
        "provider": "Данные предоставлены OpenWeatherMap",
        "limit_note": "Бесплатный тариф OpenWeatherMap отдаёт прогноз максимум на {{count}} дней вперёд, поэтому показаны все доступные дни.",
        "feels_like": "Ощущается как",
        "min": "Мин",
        "max": "Макс",
        "clear-day": "Ясно",
        "clear-night": "Ясно",
        "partly-cloudy": "Облачно с прояснениями",
        "cloudy-night": "Облачно",
        "cloudy": "Пасмурно",
        "rain": "Дождь",
        "drizzle": "Морось",
        "storm": "Гроза",
        "snow": "Снег",
        "fog": "Туман",
        // Массивы для надежного перевода дат
        "days": ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"],
        "months": ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]
      } 
    },
    tm: { 
      translation: {
        today: "Şu gün", tomorrow: "Ertir", '3d': "3 gün", '5d': "5 gün", app_name: "Tweather", realtime: "hakyky wagtda", "humidity": "Çyglylyk", "wind": "Şemal", "pressure": "Basyş", "visibility": "Görünüş",
        "m_s": "m/s", "mm_hg": "mm sim. süt.", "km": "km", "high": "Ýokary", "low": "Pes", "comfortable": "Ýakymly", "excellent": "Gowy", "limited": "Erbet Däl","no_forecast_data": "Şu gün üçin goшmaça maglumat ýok.","search_placeholder": "Şäher gözle...",
        "search_btn": "Tap",
        "locate_title": "Ýerleşýän ýeriňi kesgitlemek","today_hours": "Şu gün, sagatlaýyn",
        "tomorrow_hours": "Ertir, sagatlaýyn",
        "next_3days": "Yzky 3 gün",
        "next_5days": "Yzky 5 gün",
        "3days": "3 gün",
        "5days": "5 дней", // Заменено на 5 gün для консистентности
        "provider": "Maglumatlar OpenWeatherMap tarapyndan üpjün edildi",
        "limit_note": "Mugt OpenWeatherMap meýilnamasy iň köp {{count}} gün öňünden çykaryp bilýär, şonuň üçin elýeterli günler görkezilýär.",
        "feels_like": "Görünýşi ýaly",
        "min": "Min",
        "max": "Maks",
        // Погодные состояния
        "clear-day": "Açyk asman",
        "clear-night": "Açyk asman",
        "partly-cloudy": "Wagtlaýyn bulutly",
        "cloudy-night": "Bulutly",
        "cloudy": "Goýy bulutly",
        "rain": "Ýagyn",
        "drizzle": "Çabalaýan ýagyn",
        "storm": "Gök gürlemegi",
        "snow": "Gar",
        "fog": "Duman",
        // Массивы для надежного перевода дат
        "days": ["Ýekşenbe", "Duşenbe", "Sişenbe", "Çarşenbe", "Penşenbe", "Anna", "Şenbe"],
        "months": ["Ýanwar", "Fewral", "Mart", "Aprel", "Maý", "Iýun", "Iýul", "Awgust", "Sentýabr", "Oktýabr", "Noýabr", "Dekabr"]
      } 
    }
  },
  lng: "ru",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;
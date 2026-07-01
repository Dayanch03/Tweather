import { useState } from 'react'
import { useTranslation } from 'react-i18next' // Импортируем хук локализации
import './SearchBar.css'

export default function SearchBar({ onSearch, onLocate, loading }) {
  const [value, setValue] = useState('')
  const { t } = useTranslation() // Инициализируем t()

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onSearch(trimmed)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        className="search-input type-body"
        type="text"
        placeholder={t('search_placeholder')} // Локализованный placeholder
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label={t('search_placeholder')}
      />
      <button type="submit" className="search-submit type-mono-label" disabled={loading}>
        {t('search_btn')} {/* Локализованный текст кнопки поиска */}
      </button>
      <button
        type="button"
        className="search-locate"
        onClick={onLocate}
        disabled={loading}
        title={t('locate_title')} // Локализованная подсказка
        aria-label={t('locate_title')}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </form>
  )
}
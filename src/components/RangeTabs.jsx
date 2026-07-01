import { useTranslation } from 'react-i18next'
import './RangeTabs.css'

export default function RangeTabs({ value, onChange }) {
  const { t } = useTranslation()
  const RANGES = [
    { id: 'today', label: t('today') },
    { id: 'tomorrow', label: t('tomorrow') },
    { id: '3d', label: t('3d') },
    { id: '5d', label: t('5d') }
  ]

  return (
    <div className="range-tabs">
      {RANGES.map((r) => (
        <div 
          key={r.id} 
          className={`tab-card ${value === r.id ? 'active' : ''}`}
          onClick={() => onChange(r.id)}
        >
          {r.label}
        </div>
      ))}
    </div>
  )
}
export default function StatusPanel({ status, error, onRetry }) {
  if (status === 'loading') {
    return (
      <div className="status-panel">
        <div className="status-spinner" />
        <span className="type-body">Определяем погоду…</span>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="status-panel">
        <span className="type-feature">Не получилось</span>
        <span className="type-body status-error-text">{error}</span>
        <button className="status-retry type-mono-label" onClick={onRetry}>
          Повторить
        </button>
      </div>
    )
  }

  return null
}

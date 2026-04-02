import "./Error.css"

type ErrorProps = {
  message: string
  onRetry?: () => void
}

export const Error = ({ message, onRetry }: ErrorProps) => {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <p className="error-message">{message}</p>
      {onRetry && (
        <button className="error-retry" onClick={onRetry}>
          Попробовать снова
        </button>
      )}
    </div>
  )
}

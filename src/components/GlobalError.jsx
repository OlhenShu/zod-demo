export default function GlobalError({ message, onRetry }) {
    if (!message) return null;

    return (
        <div className="global-error-container">
            <div className="global-error-message">
                <span> {message}</span>
                {onRetry && (
                    <button type="button" onClick={onRetry} className="retry-button">
                        Retry
                    </button>
                )}
            </div>
        </div>
    );
}

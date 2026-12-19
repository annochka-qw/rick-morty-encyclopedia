/** Shows the loading indicator or the network error with a retry button. */
export default function RequestStatus({ loading, error, onRetry }) {
  if (loading) {
    return (
      <p className="message" role="status">
        Завантаження…
      </p>
    );
  }

  if (error) {
    return (
      <div className="message message--error" role="alert">
        <p>Не вдалося завантажити дані. Перевірте з'єднання.</p>
        <button type="button" onClick={onRetry}>
          Повторити
        </button>
      </div>
    );
  }

  return null;
}

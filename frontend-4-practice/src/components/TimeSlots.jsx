export default function TimeSlots({
  slots,
  loading,
  error,
  selectedTime,
  onSelectTime,
}) {
  return (
    <section className="slots" aria-label="Выбор времени">
      <h2 className="section-title">Время</h2>

      {loading && <p className="status-message">Загрузка слотов…</p>}

      {!loading && error && (
        <p className="status-message status-message--error">{error}</p>
      )}

      {!loading && !error && (
        <ul className="slots__list">
          {slots.map(({ time, available }) => {
            const isBusy = !available;
            const isSelected = time === selectedTime;
            const classes = [
              "slot",
              isBusy ? "slot--busy" : "",
              isSelected ? "slot--active" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <li key={time}>
                <button
                  type="button"
                  className={classes}
                  disabled={isBusy}
                  onClick={() => onSelectTime(time)}
                >
                  {time}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

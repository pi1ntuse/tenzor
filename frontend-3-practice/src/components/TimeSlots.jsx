export default function TimeSlots({ slots, selectedTime, onSelectTime }) {
  return (
    <section className="slots" aria-label="Выбор времени">
      <h2 className="section-title">Время</h2>
      <ul className="slots__list">
        {slots.map(({ time, isBusy }) => {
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
    </section>
  );
}

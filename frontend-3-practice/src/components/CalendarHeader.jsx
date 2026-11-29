import { MONTHS_NOMINATIVE } from "../data/date";

export default function CalendarHeader({
  currentMonth,
  currentYear,
  onPrevMonth,
  onNextMonth,
}) {
  return (
    <div className="dates__header">
      <button
        type="button"
        className="dates__arrow"
        onClick={onPrevMonth}
        aria-label="Предыдущий месяц"
      >
        ‹
      </button>
      <h2 className="section-title">
        {MONTHS_NOMINATIVE[currentMonth]} {currentYear}
      </h2>
      <button
        type="button"
        className="dates__arrow"
        onClick={onNextMonth}
        aria-label="Следующий месяц"
      >
        ›
      </button>
    </div>
  );
}

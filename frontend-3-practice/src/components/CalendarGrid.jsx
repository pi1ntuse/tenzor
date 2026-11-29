import {
  DAYS_SHORT,
  getDaysInMonth,
  getFirstDayOfMonth,
  isDateSelectable,
} from "../data/date";

export default function CalendarGrid({
  currentYear,
  currentMonth,
  selectedDay,
  today,
  onSelectDay,
}) {
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOffset = getFirstDayOfMonth(currentYear, currentMonth);

  const emptyCells = Array.from({ length: firstDayOffset }, (_, i) => i);
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <ul className="dates__list">
      {emptyCells.map((i) => (
        <li key={`empty-${i}`}>
          <span className="date date--empty" />
        </li>
      ))}

      {daysArray.map((day) => {
        const dayOfWeek = new Date(currentYear, currentMonth, day).getDay();
        const selectable = isDateSelectable(day, currentMonth, currentYear, today);
        const isActive = day === selectedDay;

        const classes = [
          "date",
          !selectable ? "date--disabled" : "",
          isActive ? "date--active" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <li key={day}>
            <button
              type="button"
              className={classes}
              disabled={!selectable}
              onClick={() => selectable && onSelectDay(day)}
            >
              <span className="date__day">{DAYS_SHORT[dayOfWeek]}</span>
              <span className="date__num">{day}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

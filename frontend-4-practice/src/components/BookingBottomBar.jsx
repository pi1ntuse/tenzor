import { DAYS_OF_WEEK, MONTHS_GENITIVE } from "../data/date";

export default function BookingBottomBar({
  currentYear,
  currentMonth,
  selectedDay,
  selectedTime,
}) {
  if (!selectedDay || currentYear === null || currentMonth === null) {
    return (
      <footer className="footer">
        <p className="footer__text">Выберите дату и время</p>
      </footer>
    );
  }

  const dateObj = new Date(currentYear, currentMonth, selectedDay);

  return (
    <footer className="footer">
      <p className="footer__text">
        <b>
          {DAYS_OF_WEEK[dateObj.getDay()]}, {selectedDay}{" "}
          {MONTHS_GENITIVE[currentMonth]} {currentYear}
        </b>{" "}
        • {selectedTime || "время не выбрано"}
      </p>
    </footer>
  );
}

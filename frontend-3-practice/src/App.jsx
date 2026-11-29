import { useState } from "react";
import "./styles/booking.css";
import Header from "./components/Header";
import CalendarHeader from "./components/CalendarHeader";
import CalendarGrid from "./components/CalendarGrid";
import TimeSlots from "./components/TimeSlots";
import BookingBottomBar from "./components/BookingBottomBar";
import { getSlotsForDay, isDateSelectable } from "./data/date";

export default function App() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(() =>
    getSlotsForDay(today.getFullYear(), today.getMonth(), today.getDate())
  );

  function handleDayClick(day) {
    if (!isDateSelectable(day, currentMonth, currentYear, today)) return;
    setSelectedDay(day);
    setSelectedTime(null);
    setSlots(getSlotsForDay(currentYear, currentMonth, day));
  }

  function handleTimeClick(time) {
    setSelectedTime(time);
  }

  function handlePrevMonth() {
    const nextYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    const nextMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const defaultDay =
      nextYear === today.getFullYear() && nextMonth === today.getMonth()
        ? today.getDate()
        : 1;

    setCurrentYear(nextYear);
    setCurrentMonth(nextMonth);
    setSelectedDay(defaultDay);
    setSelectedTime(null);
    setSlots(getSlotsForDay(nextYear, nextMonth, defaultDay));
  }

  function handleNextMonth() {
    const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
    const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    const defaultDay =
      nextYear === today.getFullYear() && nextMonth === today.getMonth()
        ? today.getDate()
        : 1;

    setCurrentYear(nextYear);
    setCurrentMonth(nextMonth);
    setSelectedDay(defaultDay);
    setSelectedTime(null);
    setSlots(getSlotsForDay(nextYear, nextMonth, defaultDay));
  }

  return (
    <>
      <Header />
      <main className="booking">
        <h1 className="booking__title">Выбор даты и времени</h1>
        <p className="booking__subtitle">Выберите удобный день и время визита</p>

        <section className="dates" aria-label="Выбор даты">
          <CalendarHeader
            currentMonth={currentMonth}
            currentYear={currentYear}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
          />
          <CalendarGrid
            currentYear={currentYear}
            currentMonth={currentMonth}
            selectedDay={selectedDay}
            today={today}
            onSelectDay={handleDayClick}
          />
        </section>

        <TimeSlots
          slots={slots}
          selectedTime={selectedTime}
          onSelectTime={handleTimeClick}
        />

        <button type="button" className="btn btn--primary">
          Записаться
        </button>
      </main>

      <BookingBottomBar
        currentYear={currentYear}
        currentMonth={currentMonth}
        selectedDay={selectedDay}
        selectedTime={selectedTime}
      />
    </>
  );
}

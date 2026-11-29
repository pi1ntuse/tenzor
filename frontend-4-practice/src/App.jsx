import { useEffect, useState } from "react";
import "./styles/booking.css";
import Header from "./components/Header";
import CalendarHeader from "./components/CalendarHeader";
import CalendarGrid from "./components/CalendarGrid";
import TimeSlots from "./components/TimeSlots";
import BookingBottomBar from "./components/BookingBottomBar";
import { fetchSlots, fetchToday } from "./api";
import { isDateSelectable } from "./data/date";

export default function App() {
  const [today, setToday] = useState(null);
  const [todayLoading, setTodayLoading] = useState(true);
  const [todayError, setTodayError] = useState(null);

  const [currentYear, setCurrentYear] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    async function loadToday() {
      setTodayLoading(true);
      setTodayError(null);
      try {
        const data = await fetchToday();
        if (isCancelled) return;
        setToday(data);
        setCurrentYear(data.year);
        setCurrentMonth(data.month);
        setSelectedDay(data.day);
      } catch (err) {
        if (isCancelled) return;
        setTodayError(err.message || "Не удалось загрузить текущую дату");
      } finally {
        if (!isCancelled) {
          setTodayLoading(false);
        }
      }
    }

    loadToday();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    if (selectedDay === null || currentMonth === null || currentYear === null) {
      return;
    }

    let isCancelled = false;

    async function loadSlots() {
      setSlotsLoading(true);
      setSlotsError(null);
      try {
        const data = await fetchSlots({
          day: selectedDay,
          month: currentMonth,
          year: currentYear,
        });
        if (isCancelled) return;

        if (
          data.date &&
          data.date.day === selectedDay &&
          data.date.month === currentMonth &&
          data.date.year === currentYear
        ) {
          setSlots(data.slots || []);
        }
      } catch (err) {
        if (isCancelled) return;
        setSlotsError(err.message || "Не удалось загрузить слоты");
      } finally {
        if (!isCancelled) {
          setSlotsLoading(false);
        }
      }
    }

    loadSlots();

    return () => {
      isCancelled = true;
    };
  }, [selectedDay, currentMonth, currentYear]);

  function handleDayClick(day) {
    if (!isDateSelectable(day, currentMonth, currentYear, today)) return;
    if (day !== selectedDay) {
      setSelectedTime(null);
      setSelectedDay(day);
    }
  }

  function handleTimeClick(time) {
    setSelectedTime(time);
  }

  function handlePrevMonth() {
    if (!today) return;
    const nextYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    const nextMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const defaultDay =
      nextYear === today.year && nextMonth === today.month ? today.day : 1;

    setCurrentYear(nextYear);
    setCurrentMonth(nextMonth);
    setSelectedDay(defaultDay);
    setSelectedTime(null);
  }

  function handleNextMonth() {
    if (!today) return;
    const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
    const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    const defaultDay =
      nextYear === today.year && nextMonth === today.month ? today.day : 1;

    setCurrentYear(nextYear);
    setCurrentMonth(nextMonth);
    setSelectedDay(defaultDay);
    setSelectedTime(null);
  }

  return (
    <>
      <Header />
      <main className="booking">
        <h1 className="booking__title">Выбор даты и времени</h1>
        <p className="booking__subtitle">Выберите удобный день и время визита</p>

        {todayLoading && <p className="status-message">Загрузка…</p>}

        {!todayLoading && todayError && (
          <p className="status-message status-message--error">{todayError}</p>
        )}

        {!todayLoading && !todayError && today && (
          <>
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
              loading={slotsLoading}
              error={slotsError}
              selectedTime={selectedTime}
              onSelectTime={handleTimeClick}
            />

            <button type="button" className="btn btn--primary">
              Записаться
            </button>
          </>
        )}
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

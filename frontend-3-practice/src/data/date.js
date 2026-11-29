export const MONTHS_NOMINATIVE = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

export const MONTHS_GENITIVE = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря",
];

export const DAYS_OF_WEEK = [
  "Воскресенье", "Понедельник", "Вторник", "Среда",
  "Четверг", "Пятница", "Суббота",
];

export const DAYS_SHORT = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

export const ALL_SLOTS = [
  "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
];

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year, month) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

export function isDateSelectable(day, month, year, today) {
  const date = new Date(year, month, day);
  date.setHours(0, 0, 0, 0);
  const todayClean = new Date(today);
  todayClean.setHours(0, 0, 0, 0);
  return date >= todayClean;
}

export function getSlotsForDay(year, month, day) {
  if (!day) return [];
  const seed = year * 10000 + (month + 1) * 100 + day;
  return ALL_SLOTS.map((time, idx) => ({
    time,
    isBusy: (seed + idx * 7) % 5 === 0,
  }));
}

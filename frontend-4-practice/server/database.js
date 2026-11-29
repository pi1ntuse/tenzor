const now = new Date();

export const todayData = {
  day: now.getDate(),
  month: now.getMonth(),
  year: now.getFullYear(),
};

const SLOTS_SET_A = [
  { time: "10:00", available: true },
  { time: "10:30", available: false },
  { time: "11:00", available: true },
  { time: "11:30", available: true },
  { time: "12:00", available: false },
  { time: "12:30", available: true },
  { time: "13:00", available: true },
  { time: "13:30", available: false },
  { time: "14:00", available: true },
  { time: "14:30", available: true },
  { time: "15:00", available: true },
  { time: "15:30", available: false },
];

const SLOTS_SET_B = [
  { time: "10:00", available: false },
  { time: "10:30", available: true },
  { time: "11:00", available: true },
  { time: "11:30", available: false },
  { time: "12:00", available: true },
  { time: "12:30", available: true },
  { time: "13:00", available: false },
  { time: "13:30", available: true },
  { time: "14:00", available: true },
  { time: "14:30", available: false },
  { time: "15:00", available: true },
  { time: "15:30", available: true },
];

export function getSlotsByDate({ day, month, year }) {
  const sum = Number(day) + Number(month) + Number(year);
  return sum % 2 === 0 ? SLOTS_SET_A : SLOTS_SET_B;
}

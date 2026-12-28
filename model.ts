// Учебное расписание с макета. Минуты от полуночи.
export const events = [
  { name: "Фаджр", until: "Фаджра", time: 410, color: "#78B6F5" },
  { name: "Восход", until: "", time: 500, color: "#FF963D" },
  { name: "Зухр", until: "Зухра", time: 780, color: "#F5CE47" },
  { name: "Аср", until: "Асра", time: 910, color: "#F5AD85" },
  { name: "Магриб", until: "Магриба", time: 1025, color: "#B59AE8" },
  { name: "Иша", until: "Иша", time: 1125, color: "#344E89" },
];
export const hm = (m: number, pad = true) =>
  String(Math.floor(m / 60)).padStart(pad ? 2 : 1, "0") +
  ":" +
  String(m % 60).padStart(2, "0");
export const duration = (m: number) =>
  Math.floor(m / 60) + " ч " + (m % 60) + " мин";
export function phase(m: number, schedule: typeof events) {
  let current = 5;
  schedule.forEach((e, i) => {
    if (e.time <= m) current = i;
  });
  const next = schedule.find((e) => e.time > m && e.until) ?? schedule[0];
  return { current, next, left: (next.time - m + 1440) % 1440 };
}
export const palette = (night: boolean) =>
  night
    ? {
        bg: "#10141D",
        card: "#1A202D",
        ink: "#F3F5F9",
        soft: "#AEB9CC",
        accent: "#91BBFF",
        muted: "#303B51",
        good: "#83DABB",
      }
    : {
        bg: "#F4F6F9",
        card: "#FFFFFF",
        ink: "#192336",
        soft: "#546379",
        accent: "#235BC1",
        muted: "#DFEAFE",
        good: "#167562",
      };
export type Theme = ReturnType<typeof palette>;

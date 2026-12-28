import { CalculationMethod, Coordinates, HighLatitudeRule, Madhab, PrayerTimes } from "adhan";

export const cities: Record<string, [number, number, string]> = {
  "Бишкек": [42.8746, 74.5698, "Asia/Bishkek"],
  "Ош": [40.514, 72.7985, "Asia/Bishkek"],
  "Алматы": [43.2389, 76.8897, "Asia/Almaty"],
  "Астана": [51.1694, 71.4491, "Asia/Almaty"],
  "Ташкент": [41.2995, 69.2401, "Asia/Tashkent"],
  "Москва": [55.7558, 37.6173, "Europe/Moscow"],
  "Стамбул": [41.0082, 28.9784, "Europe/Istanbul"],
};

export type Schedule = {
  place: string;
  day: string;
  seventh: boolean;
  offset: number;
  values: number[];
  tomorrow: number[];
};

export function scheduleFor(city: string, gps: Coordinates | undefined, now: Date, hanafi: boolean): Schedule {
  const [lat, lon, zone] = cities[city] ?? cities["Бишкек"];
  const position = gps ?? new Coordinates(lat, lon);
  const options = CalculationMethod.MuslimWorldLeague();
  options.highLatitudeRule = HighLatitudeRule.recommended(position);
  options.madhab = hanafi ? Madhab.Hanafi : Madhab.Shafi;
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: gps ? undefined : zone,
    year: "numeric", month: "numeric", day: "numeric",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });
  function parts(date: Date) {
    const fields: Record<string, number> = {};
    for (const {type, value} of formatter.formatToParts(date)) fields[type] = Number(value);
    return fields;
  }
  const {year, month, day, hour, minute} = parts(now);
  const offset = Date.UTC(year, month-1, day, hour, minute) / 60000 - Math.floor(now.getTime()/60000);
  function calculate(delta: number) {
    // Adhan uses the calendar fields of the supplied Date; convert each result back to city time.
    const date = new Date(year, month-1, day+delta, 12);
    const p = new PrayerTimes(position, date, options);
    const values = [p.fajr,p.sunrise,p.dhuhr,p.asr,p.maghrib,p.isha].map(d=>{
      if (!Number.isFinite(d.getTime())) return NaN;
      const time = parts(d);
      return time.hour * 60 + time.minute;
    });
    return values.every((v,i)=>Number.isFinite(v) && (!i || v>values[i-1])) ? values : [];
  }
  return {seventh:options.highLatitudeRule===HighLatitudeRule.SeventhOfTheNight,place:gps?"GPS":city, day:[year,month,day].join("-"), offset,
    values:calculate(0), tomorrow:calculate(1)};
}

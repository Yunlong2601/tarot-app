/** City presets so the calculator never needs a paid geocoding API. */
export interface PlacePreset {
  id: string;
  tz: string;
  lat: number;
  lon: number;
  en: string;
  zh: string;
}

export const PLACE_PRESETS: PlacePreset[] = [
  { id: "pensacola", tz: "America/Chicago", lat: 30.4213, lon: -87.2169, en: "Pensacola", zh: "彭萨科拉" },
  { id: "shanghai", tz: "Asia/Shanghai", lat: 31.2304, lon: 121.4737, en: "Shanghai", zh: "上海" },
  { id: "beijing", tz: "Asia/Shanghai", lat: 39.9042, lon: 116.4074, en: "Beijing", zh: "北京" },
  { id: "hongkong", tz: "Asia/Hong_Kong", lat: 22.3193, lon: 114.1694, en: "Hong Kong", zh: "香港" },
  { id: "taipei", tz: "Asia/Taipei", lat: 25.033, lon: 121.5654, en: "Taipei", zh: "台北" },
  { id: "singapore", tz: "Asia/Singapore", lat: 1.3521, lon: 103.8198, en: "Singapore", zh: "新加坡" },
  { id: "tokyo", tz: "Asia/Tokyo", lat: 35.6762, lon: 139.6503, en: "Tokyo", zh: "东京" },
  { id: "seoul", tz: "Asia/Seoul", lat: 37.5665, lon: 126.978, en: "Seoul", zh: "首尔" },
  { id: "sydney", tz: "Australia/Sydney", lat: -33.8688, lon: 151.2093, en: "Sydney", zh: "悉尼" },
  { id: "dubai", tz: "Asia/Dubai", lat: 25.2048, lon: 55.2708, en: "Dubai", zh: "迪拜" },
  { id: "mumbai", tz: "Asia/Kolkata", lat: 19.076, lon: 72.8777, en: "Mumbai", zh: "孟买" },
  { id: "london", tz: "Europe/London", lat: 51.5074, lon: -0.1278, en: "London", zh: "伦敦" },
  { id: "paris", tz: "Europe/Paris", lat: 48.8566, lon: 2.3522, en: "Paris", zh: "巴黎" },
  { id: "berlin", tz: "Europe/Berlin", lat: 52.52, lon: 13.405, en: "Berlin", zh: "柏林" },
  { id: "newyork", tz: "America/New_York", lat: 40.7128, lon: -74.006, en: "New York", zh: "纽约" },
  { id: "chicago", tz: "America/Chicago", lat: 41.8781, lon: -87.6298, en: "Chicago", zh: "芝加哥" },
  { id: "denver", tz: "America/Denver", lat: 39.7392, lon: -104.9903, en: "Denver", zh: "丹佛" },
  { id: "losangeles", tz: "America/Los_Angeles", lat: 34.0522, lon: -118.2437, en: "Los Angeles", zh: "洛杉矶" },
  { id: "saopaulo", tz: "America/Sao_Paulo", lat: -23.5558, lon: -46.6396, en: "São Paulo", zh: "圣保罗" },
  { id: "utc", tz: "UTC", lat: 0, lon: 0, en: "UTC", zh: "UTC" },
];

export const CUSTOM_PLACE_ID = "custom";

export function placeById(id: string): PlacePreset | undefined {
  return PLACE_PRESETS.find((p) => p.id === id);
}

/** Convert a local clock time and UTC offset into a UTC date/time pair. */
export function utcFromOffset(date: string, time: string, offsetHours: number, offsetMinutes = 0): { date: string; time: string } | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}(?::\d{2})?$/.test(time)) return null;
  if (!Number.isFinite(offsetHours) || offsetHours < -12 || offsetHours > 14) return null;
  if (!Number.isFinite(offsetMinutes) || offsetMinutes < 0 || offsetMinutes > 59) return null;
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  if (!y || !m || !d || hh === undefined || mm === undefined) return null;
  const sign = offsetHours < 0 ? -1 : 1;
  const totalMinutes = offsetHours * 60 + sign * offsetMinutes;
  const utcMs = Date.UTC(y, m - 1, d, hh, mm) - totalMinutes * 60_000;
  const dt = new Date(utcMs);
  if (Number.isNaN(dt.getTime())) return null;
  return { date: dt.toISOString().slice(0, 10), time: dt.toISOString().slice(11, 16) };
}

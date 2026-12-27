export interface NatalCity {
  id: string;
  en: string;
  zh: string;
  latitude: number;
  longitude: number;
}

/** Practical presets so the chart can be drawn without a paid geocoding API. */
export const NATAL_CITIES: NatalCity[] = [
  { id: "singapore", en: "Singapore", zh: "新加坡", latitude: 1.3521, longitude: 103.8198 },
  { id: "beijing", en: "Beijing", zh: "北京", latitude: 39.9042, longitude: 116.4074 },
  { id: "shanghai", en: "Shanghai", zh: "上海", latitude: 31.2304, longitude: 121.4737 },
  { id: "guangzhou", en: "Guangzhou", zh: "广州", latitude: 23.1291, longitude: 113.2644 },
  { id: "shenzhen", en: "Shenzhen", zh: "深圳", latitude: 22.5431, longitude: 114.0579 },
  { id: "chengdu", en: "Chengdu", zh: "成都", latitude: 30.5728, longitude: 104.0668 },
  { id: "hongkong", en: "Hong Kong", zh: "香港", latitude: 22.3193, longitude: 114.1694 },
  { id: "taipei", en: "Taipei", zh: "台北", latitude: 25.033, longitude: 121.5654 },
  { id: "tokyo", en: "Tokyo", zh: "东京", latitude: 35.6762, longitude: 139.6503 },
  { id: "seoul", en: "Seoul", zh: "首尔", latitude: 37.5665, longitude: 126.978 },
  { id: "bangkok", en: "Bangkok", zh: "曼谷", latitude: 13.7563, longitude: 100.5018 },
  { id: "kualalumpur", en: "Kuala Lumpur", zh: "吉隆坡", latitude: 3.139, longitude: 101.6869 },
  { id: "jakarta", en: "Jakarta", zh: "雅加达", latitude: -6.2088, longitude: 106.8456 },
  { id: "manila", en: "Manila", zh: "马尼拉", latitude: 14.5995, longitude: 120.9842 },
  { id: "mumbai", en: "Mumbai", zh: "孟买", latitude: 19.076, longitude: 72.8777 },
  { id: "delhi", en: "New Delhi", zh: "新德里", latitude: 28.6139, longitude: 77.209 },
  { id: "dubai", en: "Dubai", zh: "迪拜", latitude: 25.2048, longitude: 55.2708 },
  { id: "sydney", en: "Sydney", zh: "悉尼", latitude: -33.8688, longitude: 151.2093 },
  { id: "melbourne", en: "Melbourne", zh: "墨尔本", latitude: -37.8136, longitude: 144.9631 },
  { id: "auckland", en: "Auckland", zh: "奥克兰", latitude: -36.8509, longitude: 174.7645 },
  { id: "london", en: "London", zh: "伦敦", latitude: 51.5074, longitude: -0.1278 },
  { id: "paris", en: "Paris", zh: "巴黎", latitude: 48.8566, longitude: 2.3522 },
  { id: "berlin", en: "Berlin", zh: "柏林", latitude: 52.52, longitude: 13.405 },
  { id: "madrid", en: "Madrid", zh: "马德里", latitude: 40.4168, longitude: -3.7038 },
  { id: "rome", en: "Rome", zh: "罗马", latitude: 41.9028, longitude: 12.4964 },
  { id: "moscow", en: "Moscow", zh: "莫斯科", latitude: 55.7558, longitude: 37.6173 },
  { id: "newyork", en: "New York", zh: "纽约", latitude: 40.7128, longitude: -74.006 },
  { id: "losangeles", en: "Los Angeles", zh: "洛杉矶", latitude: 34.0522, longitude: -118.2437 },
  { id: "chicago", en: "Chicago", zh: "芝加哥", latitude: 41.8781, longitude: -87.6298 },
  { id: "toronto", en: "Toronto", zh: "多伦多", latitude: 43.6532, longitude: -79.3832 },
  { id: "vancouver", en: "Vancouver", zh: "温哥华", latitude: 49.2827, longitude: -123.1207 },
  { id: "mexicocity", en: "Mexico City", zh: "墨西哥城", latitude: 19.4326, longitude: -99.1332 },
  { id: "saopaulo", en: "São Paulo", zh: "圣保罗", latitude: -23.5558, longitude: -46.6396 },
  { id: "cairo", en: "Cairo", zh: "开罗", latitude: 30.0444, longitude: 31.2357 },
  { id: "johannesburg", en: "Johannesburg", zh: "约翰内斯堡", latitude: -26.2041, longitude: 28.0473 },
];

export const cityById = (id: string) => NATAL_CITIES.find((c) => c.id === id);

export function cityLabel(city: NatalCity, zh: boolean) {
  return zh ? city.zh : city.en;
}

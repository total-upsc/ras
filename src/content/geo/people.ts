// Census 2011, the 33 districts of that time. people in lakh, growth 2001-11 in %, sex = women per 1,000 men,
// literacy in %, density per sq km, st = Scheduled Tribe share in %.
export interface People {
  name: string;
  /** name used on the district map when it differs */
  map?: string;
  people: number;
  growth: number;
  sex: number;
  literacy: number;
  density: number;
  st: number;
}
export const PEOPLE: People[] = [
  { name: "Jaipur", people: 66.3, growth: 26.2, sex: 910, literacy: 75.5, density: 595, st: 8.0 },
  { name: "Jodhpur", people: 36.9, growth: 27.7, sex: 916, literacy: 65.9, density: 161, st: 3.2 },
  { name: "Alwar", people: 36.7, growth: 22.8, sex: 895, literacy: 70.7, density: 438, st: 7.9 },
  { name: "Nagaur", people: 33.1, growth: 19.2, sex: 950, literacy: 62.8, density: 187, st: 0.3 },
  { name: "Udaipur", people: 30.7, growth: 23.7, sex: 958, literacy: 61.8, density: 262, st: 49.7 },
  { name: "Sikar", people: 26.8, growth: 17.0, sex: 947, literacy: 71.9, density: 346, st: 2.8 },
  { name: "Barmer", people: 26.0, growth: 32.5, sex: 902, literacy: 56.5, density: 92, st: 6.8 },
  { name: "Ajmer", people: 25.8, growth: 18.4, sex: 951, literacy: 69.3, density: 305, st: 2.5 },
  { name: "Bharatpur", people: 25.5, growth: 21.3, sex: 880, literacy: 70.1, density: 503, st: 2.1 },
  { name: "Bhilwara", people: 24.1, growth: 19.6, sex: 973, literacy: 61.4, density: 230, st: 9.5 },
  { name: "Bikaner", people: 23.6, growth: 24.3, sex: 905, literacy: 65.1, density: 78, st: 0.3 },
  { name: "Jhunjhunu", map: "Jhunjhunun", people: 21.4, growth: 11.7, sex: 950, literacy: 74.1, density: 361, st: 1.9 },
  { name: "Churu", people: 20.4, growth: 20.2, sex: 940, literacy: 66.8, density: 147, st: 0.6 },
  { name: "Pali", people: 20.4, growth: 11.9, sex: 987, literacy: 62.4, density: 164, st: 7.1 },
  { name: "Sri Ganganagar", map: "Ganganagar", people: 19.7, growth: 10.0, sex: 887, literacy: 69.6, density: 179, st: 0.7 },
  { name: "Kota", people: 19.5, growth: 24.4, sex: 911, literacy: 76.6, density: 374, st: 9.4 },
  { name: "Jalore", map: "Jalor", people: 18.3, growth: 26.2, sex: 952, literacy: 54.9, density: 172, st: 9.8 },
  { name: "Banswara", people: 18.0, growth: 26.5, sex: 980, literacy: 56.3, density: 397, st: 76.4 },
  { name: "Hanumangarh", people: 17.7, growth: 16.9, sex: 906, literacy: 67.1, density: 184, st: 0.8 },
  { name: "Dausa", people: 16.3, growth: 24.1, sex: 905, literacy: 68.2, density: 476, st: 26.5 },
  { name: "Chittorgarh", map: "Chittaurgarh", people: 15.4, growth: 16.1, sex: 972, literacy: 61.7, density: 197, st: 13.1 },
  { name: "Karauli", people: 14.6, growth: 20.6, sex: 861, literacy: 66.2, density: 264, st: 22.3 },
  { name: "Tonk", people: 14.2, growth: 17.3, sex: 952, literacy: 61.6, density: 198, st: 12.5 },
  { name: "Jhalawar", people: 14.1, growth: 19.6, sex: 946, literacy: 61.5, density: 227, st: 12.9 },
  { name: "Dungarpur", people: 13.9, growth: 25.4, sex: 994, literacy: 59.5, density: 368, st: 70.8 },
  { name: "Sawai Madhopur", people: 13.4, growth: 19.6, sex: 897, literacy: 65.4, density: 297, st: 21.4 },
  { name: "Baran", people: 12.2, growth: 19.7, sex: 929, literacy: 66.7, density: 175, st: 22.6 },
  { name: "Dholpur", map: "Dhaulpur", people: 12.1, growth: 22.7, sex: 846, literacy: 69.1, density: 398, st: 4.9 },
  { name: "Rajsamand", people: 11.6, growth: 17.2, sex: 990, literacy: 63.1, density: 248, st: 13.9 },
  { name: "Bundi", people: 11.1, growth: 15.4, sex: 925, literacy: 61.5, density: 192, st: 20.6 },
  { name: "Sirohi", people: 10.4, growth: 21.8, sex: 940, literacy: 55.2, density: 202, st: 28.2 },
  { name: "Pratapgarh", people: 8.7, growth: 22.8, sex: 983, literacy: 56.0, density: 195, st: 63.4 },
  { name: "Jaisalmer", people: 6.7, growth: 31.8, sex: 852, literacy: 57.2, density: 17, st: 6.3 },
];

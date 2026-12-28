/** left, top, width and height, in % of the machine. */
export type Box = [number, number, number, number];

export interface Slot {
  /** The product's id in Salla: its price, stock and page are always read live. */
  id: number;
  ar: string;
  en: string;
  box: Box;
  /** Where its cut-out sits on the picture's lower strip (background-position). */
  art: [number, number];
}

/** What stands on the shelves of the picture, from the top left. */
export const SLOTS: Slot[] = [
  {
    id: 1529247707,
    ar: 'سيروم بلانتنري بالرمان',
    en: 'Plantnery Pomegranate Serum',
    box: [11.75, 2.6, 8.79, 8.29],
    art: [0.17, 85.25],
  },
  {
    id: 641670250,
    ar: 'سيروم د. بونغ بالريتنال',
    en: 'Dr.PONG Retinal-X Serum',
    box: [38.29, 2.6, 9.13, 8.29],
    art: [11.76, 85.25],
  },
  {
    id: 1631293151,
    ar: 'صابونة جام بالأرز والحليب',
    en: 'Jam Rice Milk Soap',
    box: [65.17, 4.2, 9.47, 6.7],
    art: [23.35, 85.25],
  },
  {
    id: 2121903207,
    ar: 'مقشر ليتا للجسم',
    en: 'Lita Body Scrub',
    box: [3.63, 15.1, 16.74, 9.62],
    art: [34.94, 85.25],
  },
  {
    id: 714747925,
    ar: 'كريم اورينتال برنسس للركب والأكواع',
    en: 'Oriental Princess Knee and Elbow Cream',
    box: [29.5, 15.1, 8.79, 9.62],
    art: [46.52, 85.25],
  },
  {
    id: 1112757773,
    ar: 'كريم اورينتال برنسس للبكيني',
    en: 'Oriental Princess Bikini Care Cream',
    box: [56.55, 15.1, 8.96, 9.62],
    art: [58.11, 85.25],
  },
  {
    id: 306153469,
    ar: 'كريم شيروي جلوتا بيري للجسم',
    en: 'Shiroi Gluta Berry Body Cream',
    box: [3.63, 28.39, 16.57, 10.15],
    art: [69.7, 85.25],
  },
  {
    id: 1259070183,
    ar: 'زيت الجسم جوسي',
    en: 'JOSE Body Oil',
    box: [20.2, 28.12, 9.3, 10.42],
    art: [81.29, 85.25],
  },
  {
    id: 1807873993,
    ar: 'كريم الاستحمام سنتيو بالحليب',
    en: 'Scentio Double Milk Bath Cream',
    box: [47.42, 26.53, 8.96, 12.01],
    art: [92.87, 85.25],
  },
  {
    id: 1705353855,
    ar: 'سيروم د. بونغ MC1',
    en: 'Dr.PONG MC1+ Serum',
    box: [65.34, 30.25, 9.3, 8.29],
    art: [0.17, 99.68],
  },
  {
    id: 770428615,
    ar: 'كريم اورينتال برنسس للإبط',
    en: 'Oriental Princess Underarm Cream',
    box: [3.3, 42.74, 8.28, 9.52],
    art: [11.76, 99.68],
  },
  {
    id: 1972403925,
    ar: 'ماسك وبدلة كينغ شي للجسم',
    en: 'Qingxi Body Mask',
    box: [20.71, 40.62, 25.53, 11.64],
    art: [23.35, 99.68],
  },
  {
    id: 1002317116,
    ar: 'ماسك فارغر للشعر',
    en: 'Farger Hair Treatment',
    box: [56.04, 40.35, 9.64, 11.91],
    art: [34.94, 99.68],
  },
  {
    id: 1104677124,
    ar: 'صابونة ومقشر جوسي بالقهوة',
    en: 'JOSE Coffee Soap and Scrub',
    box: [28.66, 56.83, 10.48, 9.46],
    art: [46.52, 99.68],
  },
  {
    id: 1798690058,
    ar: 'كريم رابي بالحليب والعسل',
    en: 'Rabye Milk and Honey Cream',
    box: [47.93, 56.83, 17.24, 9.46],
    art: [58.11, 99.68],
  },
];

/** The keypad: 1 to 9, cancel, E, confirm. */
export const KEYS: Box[] = [
  [83.52, 39.87, 3.04, 2.02],
  [87.32, 39.87, 3.04, 2.02],
  [91.12, 39.87, 3.04, 2.02],
  [83.52, 42.34, 3.04, 2.02],
  [87.32, 42.34, 3.04, 2.02],
  [91.12, 42.34, 3.04, 2.02],
  [83.52, 44.82, 3.04, 2.02],
  [87.32, 44.82, 3.04, 2.02],
  [91.12, 44.82, 3.04, 2.02],
  [83.52, 47.29, 3.04, 2.02],
  [87.32, 47.29, 3.04, 2.02],
  [91.12, 47.29, 3.04, 2.02],
];

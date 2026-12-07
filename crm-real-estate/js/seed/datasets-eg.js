// js/seed/datasets-eg.js — Egyptian datasets
export const FIRST_NAMES_AR = ['أحمد','محمد','علي','حسن','حسين','عمر','خالد','يوسف','إبراهيم','عبدالله','فاطمة','مريم','نور','سارة','هند','رنا','لمى','دانة','Reem'.replace('Reem','ريم'),'منى'];
export const LAST_NAMES_AR = ['السبيعي','القحطاني','الشمري','الدوسري','العنزي','المطيري','الحربي','الغامدي','الزهراني','الشهري','العتيبي','الرشيدي'];
export const AREAS = ['القاهرة الجديدة','العاصمة الإدارية','الشيخ زايد','الساحل الشمالي','الإسكندرية','الجيزة','October 6','New Cairo','Zayed','North Coast'];
export const UNIT_TYPES = ['Apartment','Villa','Townhouse','Duplex','Studio','Office','Retail','Penthouse'];
export const PROJECTS = ['White Walk','Cinco','Granoy','The Gryd','A to Z','Blue Waves','Palm Hills','Marassi'];
export const SOURCES = ['Company','Facebook','Instagram','Broker','Walk-in','Website','Referral','Call Center'];
export const STATUSES_UNIT = ['Available','Hold','Booked','Reserved','Sold','Blocked'];
export const PHONE_PREFIXES = ['010','011','012','015'];
export function genPhone(rng) {
  const p = rng.pick(PHONE_PREFIXES);
  let n = p;
  for (let i=0;i<7;i++) n += rng.int(0,9);
  return n;
}
export function genNID(rng) {
  // 14 digits fake
  let s = rng.int(2,3).toString(); // century
  // year 2 digits
  s += String(rng.int(80,99)).padStart(2,'0');
  s += String(rng.int(1,12)).padStart(2,'0');
  s += String(rng.int(1,28)).padStart(2,'0');
  for (let i=0;i<7;i++) s += rng.int(0,9);
  return s.slice(0,14);
}
export function genName(rng) {
  return rng.pick(FIRST_NAMES_AR) + ' ' + rng.pick(LAST_NAMES_AR);
}

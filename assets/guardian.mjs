import {fmt, validDate} from './lifecycle.mjs';

export const purposes = {
  absence: "Today's Absence",
  repeated: "Repeated Absence",
  progress: "Study Progress",
  graduation: "Graduation / Congratulations",
  holiday: "Class Holiday",
  lesson: "Lesson Preparation",
  behaviour: "Behaviour & Discipline",
  late: "Late Arrival",
  custom: "Custom Message"
};

// Register weeks start on Monday. Use calendar dates even across year boundaries.
function shift(date, days) {
  const d = new Date(date + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function absenceSummary(id, date, attendance, holidays, leaves) {
  const weekday = new Date(date + 'T00:00:00Z').getUTCDay();
  const monday = shift(date, -((weekday + 6) % 7));
  const start = shift(monday, -7), end = shift(monday, -1);
  const approved = leaves.filter(l => l.studentId === id);
  const covers = (range, day) => range.startDate <= day && day <= range.endDate;
  const previous = [];
  let week = 0, month = 0, lastPresent = '', lastBreak = '';
  const absences = [];
  for (const {date: day, records} of attendance) {
    if (day > date || !validDate(day) || holidays.some(h => covers(h, day))) continue;
    const mark = records?.[id];
    if (mark === 'P' && day > lastPresent) lastPresent = day;
    const leave = mark === 'L' || approved.some(l => covers(l, day));
    if (mark === 'P' || leave) {
      if (day > lastBreak) lastBreak = day;
      continue;
    }
    if (mark !== 'A') continue;
    absences.push(day);
    if (day >= start && day <= end) previous.push(day);
    if (day >= monday) week++;
    if (day.slice(0,7) === date.slice(0,7)) month++;
  }
  return {start, end, previous: previous.sort(), week, month, lastPresent,
    consecutive: absences.filter(day => day > lastBreak).length};
}

export const suggestedPurpose = summary => summary.previous.length >= 2 ? 'repeated' : 'absence';

// Scan in register order, wrapping once. Never count the current student as next.
export function nextPending(students, currentId, done) {
  const index = students.findIndex(s => s.id === currentId);
  return [...students.slice(index+1), ...students.slice(0, Math.max(0,index))]
    .find(s => !done(s.id));
}

export function messageText(name, purpose, language, date, summary) {
  const ur = language === 'Urdu';
  const display = day => ur
    ? new Date(day+'T12:00:00').toLocaleDateString('ur-PK',{day:'numeric',month:'long',year:'numeric'})
    : fmt(day);
  let body;
  switch (purpose) {
    case 'absence':
      body = ur
        ? `${name} مورخہ ${display(date)} کو قرآن کلاس میں غیر حاضر تھے۔ براہِ کرم غیر حاضری کی وجہ سے آگاہ فرمائیں۔`
        : `${name} was absent from Quran class on ${display(date)}. Please let me know the reason.`;
      break;
    case 'repeated': {
      const days = summary.previous;
      if (!days.length) return '';
      const dates = days.map(display).join(ur ? '، ' : ', ');
      body = ur
        ? `گزشتہ ہفتے ${name} کی قرآن کلاس میں غیر حاضری کے دنوں کی تعداد ${days.length} تھی۔\nتاریخیں: ${dates}۔\nبراہِ کرم وجہ سے آگاہ فرمائیں اور باقاعدہ حاضری میں تعاون کریں۔`
        : `${name} missed ${days.length} Quran ${days.length === 1 ? 'class' : 'classes'} last week (${dates}). Please let me know the reason and help ensure regular attendance.`;
      break;
    }
    case 'progress':
      body = ur ? `میں آپ سے ${name} کی تعلیمی پیش رفت کے بارے میں بات کرنا چاہتا ہوں۔ براہِ کرم اپنی سہولت کے مطابق رابطہ فرمائیں۔`
        : `I'd like to discuss ${name}’s progress in Quran class. Please let me know a convenient time to talk.`;
      break;
    case 'graduation':
      body = ur ? `ماشاءاللہ، ${name} کی کامیابی پر آپ کو بہت مبارک ہو۔ اللہ تعالیٰ ان کے علم میں برکت عطا فرمائے۔`
        : `MashaAllah, congratulations on ${name}’s achievement at Faiza Masjid. May Allah bless this knowledge.`;
      break;
    case 'holiday':
      body = ur ? 'قرآن کلاس کی اگلی نشست تعطیل کی وجہ سے منعقد نہیں ہوگی۔ براہِ کرم گھر پر سبق کی دہرائی جاری رکھیں۔'
        : 'Our next Quran class will be closed for a holiday. Please continue revising the lesson at home.';
      break;
    case 'lesson':
      body = ur ? `براہِ کرم گھر پر ${name} کے سبق کی تیاری اور پچھلے سبق کی دہرائی میں مدد فرمائیں۔`
        : `Please help ${name} prepare the next lesson and revise the previous one at home.`;
      break;
    case 'behaviour':
      body = ur ? `میں آپ سے کلاس میں ${name} کے رویے کے بارے میں بات کرنا چاہتا ہوں۔ براہِ کرم مناسب وقت پر رابطہ فرمائیں۔`
        : `I'd like to discuss ${name}’s behaviour in class and how we can help together. Please contact me when convenient.`;
      break;
    case 'late':
      body = ur ? `براہِ کرم ${name} کی بروقت حاضری یقینی بنائیں تاکہ سبق کا آغاز رہ نہ جائے۔`
        : `Please help ${name} arrive on time for Quran class so the start of the lesson isn't missed.`;
      break;
    default: return '';
  }
  return ur ? `السلام علیکم،\n\n${body}\n\nجزاک اللہ خیر\nحافظ رحمان علی`
    : `Assalamu Alaikum,\n\n${body}\n\nJazakAllah Khair.\nHafiz Rehman Ali\nFaiza Masjid`;
}

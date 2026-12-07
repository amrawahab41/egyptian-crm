// js/core/i18n.js
import { settings } from './config.js';

const dict = {
  ar: {
    home:'الرئيسية', back:'رجوع', next:'التالي', save:'حفظ', cancel:'إلغاء', delete:'حذف',
    search:'بحث', filter:'فلتر', export:'تصدير', import:'استيراد', new:'جديد', edit:'تعديل',
    details:'تفاصيل', overview:'نظرة عامة', status:'الحالة', created:'أُنشئ', updated:'عُدّل',
    audit:'سجل التدقيق', linked:'السجلات المرتبطة', financial:'مالي', attachments:'مرفقات',
    timeline:'الجدول الزمني', settings:'الإعدادات', dashboard:'لوحة التحكم', reports:'التقارير',
    noRecords:'لا توجد سجلات', loading:'جاري التحميل...', error:'خطأ', success:'تم بنجاح',
    demoMode:'وضع تجريبي', localMode:'محلي', syncMode:'مزامنة',
  },
  en: {
    home:'Home', back:'Back', next:'Next', save:'Save', cancel:'Cancel', delete:'Delete',
    search:'Search', filter:'Filter', export:'Export', import:'Import', new:'New', edit:'Edit',
    details:'Details', overview:'Overview', status:'Status', created:'Created', updated:'Updated',
    audit:'Audit', linked:'Linked Records', financial:'Financial', attachments:'Attachments',
    timeline:'Timeline', settings:'Settings', dashboard:'Dashboard', reports:'Reports',
    noRecords:'No records', loading:'Loading...', error:'Error', success:'Success',
    demoMode:'Demo Mode', localMode:'Local-only', syncMode:'Sheets-Sync',
  }
};
export function t(key, lang) {
  const l = lang || settings.lang || 'ar';
  return (dict[l] && dict[l][key]) || (dict.en[key]) || key;
}
export function setLang(lang) {
  settings.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang==='ar') ? 'rtl' : 'ltr';
}
export function currentLang() { return settings.lang || 'ar'; }
export default { t, setLang, currentLang };

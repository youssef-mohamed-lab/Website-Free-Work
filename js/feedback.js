import { projectUrl, publishableKey } from './comments-config.js';
import { createClient } from './vendor/supabase.js';

export function connect(admin = false) {
  if (!projectUrl || !publishableKey) return null;
  const auth = {
    storageKey: 'service-comments-' + (admin ? 'admin-' : 'visitor-') + new URL(projectUrl).host,
    detectSessionInUrl: false,
  };
  if (admin) auth.storage = window.sessionStorage;
  return createClient(projectUrl, publishableKey, { auth });
}

const translations = {
  title: ['تعليقات الزوار', 'Visitor comments'],
  name: ['اسمك', 'Your name'], comment: ['تعليقك', 'Your comment'],
  submit: ['إرسال للمراجعة', 'Submit for review'],
  hint: ['يظهر تعليقك بعد موافقة الإدارة.', 'Your comment will appear after approval.'],
  approvedEmpty: ['لا توجد تعليقات منشورة حتى الآن.', 'No published comments yet.'],
  pendingEmpty: ['لا توجد تعليقات بانتظار الموافقة.', 'No comments awaiting approval.'],
  pending: ['بانتظار الموافقة', 'Pending'], approved: ['منشورة', 'Published'],
  next: ['التالي', 'Next'], prev: ['السابق', 'Previous'],
  delay: ['انتظر دقيقة بين التعليقات.', 'Please wait one minute between comments.'],
  success: ['وصل تعليقك وبانتظار المراجعة.', 'Your comment is awaiting approval.'],
  unavailable: ['التعليقات غير متاحة حاليًا.', 'Comments are currently unavailable.'],
  invalid: ['أدخل اسمًا من ١ إلى ٦٠ حرفًا وتعليقًا من ٣ إلى ١٠٠٠ حرف.', 'Enter a name of 1–60 characters and a comment of 3–1,000 characters.'],
  failed: ['تعذّر الاتصال. حاول مرة أخرى.', 'Could not reach the service. Please try again.'],
  retry: ['إعادة المحاولة', 'Retry'], waiting: ['جارٍ التحميل…', 'Loading…'],
  admin: ['إدارة التعليقات', 'Manage comments'], email: ['البريد الإلكتروني', 'Email'],
  password: ['كلمة المرور', 'Password'], login: ['دخول', 'Sign in'], logout: ['خروج', 'Sign out'],
  authFailed: ['تعذّر تسجيل الدخول. تحقق من البريد وكلمة المرور والاتصال.', 'Sign-in failed. Check your email, password and connection.'],
  denied: ['هذا الحساب لا يملك صلاحية إدارة التعليقات.', 'This account does not have moderation access.'],
  approve: ['موافقة', 'Approve'], remove: ['حذف', 'Delete'],
  confirmDelete: ['هل تريد حذف هذا التعليق نهائيًا؟', 'Permanently delete this comment?'],
  updated: ['تم تحديث التعليقات.', 'Comments updated.'],
  changed: ['هذا التعليق تغيّر بالفعل. تم تحديث القائمة.', 'This comment has already changed. The list has been refreshed.'],
  filter: ['عرض التعليقات', 'Show comments'], dark: ['الوضع الليلي', 'Dark mode'],
  light: ['الوضع النهاري', 'Light mode'], home: ['الرئيسية', 'Home'],
};

export function arabic() {
  return !document.documentElement.lang.toLowerCase().startsWith('en');
}
export function phrase(key) {
  return translations[key]?.[arabic() ? 0 : 1] || '';
}
export function label(element, key) {
  element.dataset.feedbackText = key;
  element.textContent = phrase(key);
}
export function translate(root) {
  root.querySelectorAll('[data-feedback-text]').forEach(el => {
    el.textContent = phrase(el.dataset.feedbackText);
  });
}

export function card(row, admin = false) {
  const article = document.createElement('article');
  article.className = 'fb-card';
  const name = document.createElement('strong');
  name.dir = 'auto';
  name.textContent = row.name;
  const content = document.createElement('p');
  content.dir = 'auto';
  content.textContent = row.comment;
  article.append(name, content);
  if (admin) {
    const service = document.createElement('small');
    service.dir = 'auto';
    service.textContent = row.service;
    article.append(service);
  }
  return article;
}

export const pageSize = 10;
export async function readPage(client, page, approved, service) {
  let query = client.from('service_comments')
    .select('id,name,comment,service,created_at').eq('approved', approved);
  if (service) query = query.eq('service', service);
  const start = page * pageSize;
  const { data, error } = await query.order('created_at', {ascending: false})
    .order('id', {ascending: false}).range(start, start + pageSize);
  if (error) throw error;
  return { rows: data.slice(0, pageSize), hasNext: data.length > pageSize };
}

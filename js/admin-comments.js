import { arabic, card, connect, label, phrase, readPage, translate } from './feedback.js';

const byId = id => document.getElementById(id);
const login = byId('login');
const panel = byId('moderation');
const list = byId('list');
const status = byId('status');
const filter = byId('filter');
const retry = byId('retry');
const root = document.documentElement;
let client;
let currentPage = 0;
let busy = false;

function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* The choice still applies in this tab. */ }
}
function updateLabels() {
  translate(document);
  document.title = phrase('admin');
  byId('language').textContent = arabic() ? 'English' : 'العربية';
  byId('language').lang = arabic() ? 'en' : 'ar';
  label(byId('theme'), root.dataset.theme === 'dark' ? 'light' : 'dark');
}
byId('language').onclick = () => {
  const next = arabic() ? 'en' : 'ar';
  root.dir = next === 'ar' ? 'rtl' : 'ltr';
  root.lang = next;
  save('site-lang', next);
  updateLabels();
};
byId('theme').onclick = () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  save('site-theme', theme);
};
new MutationObserver(updateLabels).observe(root, {attributes: true, attributeFilter: ['data-theme']});
updateLabels();

function controls(locked) {
  busy = locked;
  panel.querySelectorAll('button,select').forEach(element => { element.disabled = locked; });
}
function showLogin(key = '') {
  list.replaceChildren();
  login.hidden = false;
  panel.hidden = retry.hidden = true;
  login.reset();
  label(status, key);
}
async function showPage(page, resultMessage = '') {
  label(status, 'waiting');
  retry.hidden = true;
  controls(true);
  try {
    const approved = filter.value === 'approved';
    const {rows, hasNext} = await readPage(client, page, approved);
    if (page && !rows.length) return await showPage(page - 1, resultMessage);
    currentPage = page;
    list.replaceChildren(...rows.map(row => {
      const article = card(row, true);
      const actions = document.createElement('div');
      actions.className = 'fb-actions';
      for (const action of approved ? ['remove'] : ['approve', 'remove']) {
        const button = document.createElement('button');
        button.type = 'button';
        label(button, action);
        button.onclick = () => moderate(row, action);
        actions.append(button);
      }
      article.append(actions);
      return article;
    }));
    byId('prev').hidden = page === 0;
    byId('next').hidden = !hasNext;
    label(status, resultMessage || (rows.length ? '' : approved ? 'approvedEmpty' : 'pendingEmpty'));
  } catch {
    list.replaceChildren();
    byId('prev').hidden = byId('next').hidden = true;
    retry.hidden = false;
    retry.onclick = () => showPage(page);
    label(status, 'failed');
  } finally {
    controls(false);
  }
}
async function moderate(row, action) {
  if (busy || (action === 'remove' && !window.confirm(phrase('confirmDelete')))) return;
  controls(true);
  try {
    const table = client.from('service_comments');
    const query = action === 'remove' ? table.delete() : table.update({approved:true});
    const {data, error} = await query.eq('id', row.id).eq('approved', filter.value === 'approved').select('id');
    if (error) throw error;
    await showPage(currentPage, data.length ? 'updated' : 'changed');
  } catch {
    label(status, 'failed');
  } finally {
    controls(false);
  }
}
async function checkAccess() {
  const {data, error} = await client.rpc('is_comment_moderator');
  if (error) throw error;
  if (data !== true) {
    await client.auth.signOut({scope:'local'});
    showLogin('denied');
    return;
  }
  login.hidden = true;
  panel.hidden = false;
  filter.value = 'pending';
  await showPage(0);
}
login.onsubmit = async event => {
  event.preventDefault();
  const button = login.querySelector('button');
  if (button.disabled) return;
  button.disabled = true;
  label(status, 'waiting');
  try {
    const {error} = await client.auth.signInWithPassword({
      email: login.elements.email.value.trim(), password: login.elements.password.value,
    });
    if (error) throw error;
    login.elements.password.value = '';
    await checkAccess();
  } catch {
    label(status, 'authFailed');
  } finally {
    button.disabled = false;
  }
};
byId('logout').onclick = async () => {
  controls(true);
  try {
    const {error} = await client.auth.signOut({scope:'local'});
    if (error) throw error;
    showLogin();
  } catch {
    label(status, 'failed');
  } finally { controls(false); }
};
filter.onchange = () => showPage(0);
byId('prev').onclick = () => showPage(currentPage - 1);
byId('next').onclick = () => showPage(currentPage + 1);

async function initialize() {
  try {
    client = connect(true);
    if (!client) { label(status, 'unavailable'); return; }
    const {data, error} = await client.auth.getSession();
    if (error) throw error;
    if (data.session) await checkAccess();
    else showLogin();
  } catch {
    showLogin('failed');
    if (!client) login.hidden = true;
  }
}
initialize();

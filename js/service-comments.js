import { card, connect, label, readPage, translate } from './feedback.js';

let visitorClient;

class ServiceComments extends HTMLElement {
  connectedCallback() {
    if (!this.initialized) {
      this.initialized = true;
      this.initialize();
    }
    this.languageObserver.observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
    translate(this);
  }
  disconnectedCallback() {
    this.languageObserver.disconnect();
  }
  initialize() {
    this.languageObserver = new MutationObserver(() => translate(this));
    this.classList.add('fb-panel');
    this.innerHTML = `
      <section>
        <h2 data-feedback-text="title"></h2>
        <form class="fb-form">
          <label><span data-feedback-text="name"></span><input name="name" dir="auto" required maxlength="60" autocomplete="given-name"></label>
          <label><span data-feedback-text="comment"></span><textarea name="comment" dir="auto" required minlength="3" maxlength="1000" rows="4"></textarea></label>
          <label class="fb-trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <small data-feedback-text="hint"></small>
          <button type="submit" data-feedback-text="submit"></button>
        </form>
        <p class="fb-status" role="status" data-submit-status></p>
        <div class="fb-list"></div>
        <p class="fb-status" role="status" data-list-status></p>
        <div class="fb-actions">
          <button type="button" data-feedback-text="retry" hidden></button>
          <button type="button" data-feedback-text="prev" hidden></button>
          <button type="button" data-feedback-text="next" hidden></button>
        </div>
      </section>`;
    this.form = this.querySelector('form');
    this.submitButton = this.form.querySelector('button');
    this.list = this.querySelector('.fb-list');
    this.listStatus = this.querySelector('[data-list-status]');
    this.submitStatus = this.querySelector('[data-submit-status]');
    this.page = 0;
    this.service = this.getAttribute('service') || '';
    try { visitorClient ||= connect(); } catch { /* Handled by the unavailable state. */ }
    if (!visitorClient || !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(this.service)) {
      Array.from(this.form.elements).forEach(control => { control.disabled = true; });
      label(this.listStatus, 'unavailable');
      return;
    }
    this.form.addEventListener('submit', event => this.submit(event));
    this.prev = this.querySelector('[data-feedback-text=prev]');
    this.next = this.querySelector('[data-feedback-text=next]');
    this.retry = this.querySelector('[data-feedback-text=retry]');
    this.prev.onclick = () => this.loadPage(this.page - 1);
    this.next.onclick = () => this.loadPage(this.page + 1);
    this.retry.onclick = () => this.loadPage(this.page);
    this.loadPage(0);
  }
  async loadPage(page) {
    this.prev.hidden = this.next.hidden = this.retry.hidden = true;
    label(this.listStatus, 'waiting');
    try {
      const {rows, hasNext} = await readPage(visitorClient, page, true, this.service);
      if (page && !rows.length) return this.loadPage(page - 1);
      this.page = page;
      this.list.replaceChildren(...rows.map(row => card(row)));
      label(this.listStatus, rows.length ? '' : 'approvedEmpty');
      this.prev.hidden = !page;
      this.next.hidden = !hasNext;
    } catch {
      label(this.listStatus, 'failed');
      this.retry.hidden = false;
    }
  }
  async submit(event) {
    event.preventDefault();
    if (this.submitButton.disabled) return;
    const fields = this.form.elements;
    const name = fields.name.value.trim();
    const comment = fields.comment.value.trim();
    if (!name || [...name].length > 60 || [...comment].length < 3 || [...comment].length > 1000) {
      label(this.submitStatus, 'invalid');
      return;
    }
    this.submitButton.disabled = true;
    label(this.submitStatus, 'waiting');
    try {
      const {data, error: sessionError} = await visitorClient.auth.getSession();
      if (sessionError) throw sessionError;
      if (!data.session) {
        const {error} = await visitorClient.auth.signInAnonymously();
        if (error) throw error;
      }
      const {error} = await visitorClient.rpc('submit_service_comment', {
        p_service: this.service, p_name: name, p_comment: comment, p_website: fields.website.value,
      });
      if (error) throw error;
      this.form.reset();
      label(this.submitStatus, 'success');
    } catch (error) {
      const key = error.message === 'comment_rate_limited' ? 'delay' : 'failed';
      label(this.submitStatus, error.code === '22023' ? 'invalid' : key);
    } finally {
      this.submitButton.disabled = false;
    }
  }
}
if (!customElements.get('service-comments')) customElements.define('service-comments', ServiceComments);

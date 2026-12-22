const panel = document.querySelector('#release-panel');
let active = null;
let closeTimer;
const mobile = () => matchMedia('(max-width:700px)').matches;

function positionPanel() {
  if (!active || mobile()) return;
  const r = active.getBoundingClientRect();
  const width = panel.offsetWidth;
  const height = panel.offsetHeight;
  let left = r.right - 8;
  if (left + width > innerWidth - 18) left = r.left - width + 8;
  left = Math.max(18, Math.min(left, innerWidth - width - 18));
  panel.style.left = `${left}px`;
  panel.style.top = `${Math.max(14, Math.min(r.top + 25, innerHeight - height - 14))}px`;
}
function closePanel({ restoreFocus = false } = {}) {
  clearTimeout(closeTimer);
  if (!active) return;
  const toggle = active.querySelector('.info-toggle');
  active.classList.remove('is-active');
  toggle.setAttribute('aria-expanded', 'false');
  active = null;
  panel.hidden = true;
  panel.replaceChildren();
  if (restoreFocus) toggle.focus();
}
function openPanel(record, focus = false) {
  clearTimeout(closeTimer);
  if (active !== record) {
    closePanel();
    active = record;
    active.classList.add('is-active');
    active.querySelector('.info-toggle').setAttribute('aria-expanded', 'true');
    panel.append(record.querySelector('template').content.cloneNode(true));
    panel.hidden = false;
    panel.querySelector('.close-info').addEventListener('click', () => closePanel({restoreFocus:true}));
    panel.querySelector('details')?.addEventListener('toggle', positionPanel);
  }
  positionPanel();
  if (focus) panel.querySelector('.close-info').focus();
}
const scheduleClose = () => {
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    if (!panel.contains(document.activeElement)) closePanel();
  }, 180);
};
document.querySelectorAll('.record').forEach(record => {
  record.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') openPanel(record);
  });
  record.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') scheduleClose();
  });
  record.querySelector('.info-toggle').addEventListener('click', event => {
    event.stopPropagation();
    active === record ? closePanel() : openPanel(record, event.detail === 0);
  });
  const cover = record.querySelector('.cover');
  let touch = false;
  cover.addEventListener('pointerdown', e => { touch = e.pointerType === 'touch'; });
  cover.addEventListener('click', event => {
    if (touch || cover.tagName === 'BUTTON') {
      event.preventDefault();
      active === record ? closePanel() : openPanel(record, event.detail === 0);
    }
    touch = false;
  });
});
panel.addEventListener('pointerenter', () => clearTimeout(closeTimer));
panel.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') scheduleClose();
});
document.addEventListener('pointerdown', event => {
  if (active && !active.contains(event.target) && !panel.contains(event.target)) closePanel();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closePanel({restoreFocus: panel.contains(document.activeElement)});
});
document.addEventListener('focusin', event => {
  if (active && !active.contains(event.target) && !panel.contains(event.target)) closePanel();
});
document.querySelectorAll('.shelf').forEach(shelf => {
  const scroll = shelf.querySelector('.shelf-scroll');
  let lastLeft = scroll.scrollLeft;
  scroll.addEventListener('scroll', () => {
    if (Math.abs(scroll.scrollLeft - lastLeft) > 1 && active && shelf.contains(active)) closePanel();
    lastLeft = scroll.scrollLeft;
  }, {passive:true});
  shelf.querySelectorAll('[data-scroll]').forEach(button => button.addEventListener('click', () => {
    closePanel();
    scroll.scrollBy({left:Number(button.dataset.scroll) * Math.max(240, scroll.clientWidth * .65), behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'});
  }));
});
document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click', () => {
  closePanel();
  document.getElementById(button.dataset.dialog).showModal();
}));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
});
window.addEventListener('resize', () => closePanel());
window.addEventListener('scroll', () => { if (!mobile()) closePanel(); }, {passive:true});

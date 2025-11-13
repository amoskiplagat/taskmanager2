export function uid() {
  return 't_' + Math.random().toString(36).slice(2, 10);
}

export function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]
  ));
}

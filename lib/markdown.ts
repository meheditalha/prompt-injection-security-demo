export function renderMarkdown(text: string): string {
  if (!text) return '';
  // Escape HTML first
  let h = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // Code blocks
  h = h.replace(/```(\w*)\n([\s\S]*?)```/g, (_, _l, c) => '<pre><code>' + c.trimEnd() + '</code></pre>');
  // Inline code
  h = h.replace(/`([^`\n]+)`/g, '<code>$1</code>');
  // Bold
  h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  h = h.replace(/__(.+?)__/g, '<strong>$1</strong>');
  // Italic
  h = h.replace(/\*(.+?)\*/g, '<em>$1</em>');
  // Lists
  const lines = h.split('\n');
  const r: string[] = [];
  let inUl = false, inOl = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const ulM = line.match(/^\s*[-*]\s+(.+)/);
    const olM = line.match(/^\s*\d+\.\s+(.+)/);
    if (ulM) {
      if (inOl) { r.push('</ol>'); inOl = false; }
      if (!inUl) { r.push('<ul>'); inUl = true; }
      r.push('<li>' + ulM[1] + '</li>');
    } else if (olM) {
      if (inUl) { r.push('</ul>'); inUl = false; }
      if (!inOl) { r.push('<ol>'); inOl = true; }
      r.push('<li>' + olM[1] + '</li>');
    } else {
      if (inUl) { r.push('</ul>'); inUl = false; }
      if (inOl) { r.push('</ol>'); inOl = false; }
      r.push(line);
    }
  }
  if (inUl) r.push('</ul>');
  if (inOl) r.push('</ol>');
  h = r.join('\n');
  h = h.split(/\n{2,}/).map((b) => {
    const t = b.trim();
    if (!t) return '';
    if (/^<(pre|ul|ol|li|h[1-6]|blockquote)/i.test(t)) return t;
    return '<p>' + t.replace(/\n/g, '<br>') + '</p>';
  }).join('\n');
  return h;
}

export function escapeHtml(t: string): string {
  const d = document.createElement('div');
  d.textContent = t;
  return d.innerHTML;
}

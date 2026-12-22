// Widget chatbot "Mak Teh"
(function () {
  const root = document.getElementById('chatbot');
  if (!root) return;
  const base = window.APP_BASE || '/homestaybookingsystem/';
  const win = document.getElementById('chatWindow');
  const body = document.getElementById('chatBody');
  const chips = document.getElementById('chatChips');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatText');
  const KEY = 'teratak-chat';
  let history = [];
  try { history = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch (e) { history = []; }

  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Format ringkas: **tebal**, *condong*, [teks](url dalaman)
  const fmt = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((\/homestaybookingsystem\/[^)\s]*)\)/g, '<a href="$2">$1</a>');

  const scroll = () => { body.scrollTop = body.scrollHeight; };
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(history.slice(-30))); } catch (e) {} };

  function render(item) {
    if (item.who === 'cards') {
      const wrap = document.createElement('div');
      wrap.className = 'chat-cards';
      item.cards.forEach((c) => {
        const a = document.createElement('a');
        a.className = 'chat-card'; a.href = c.url;
        a.innerHTML = `<img src="${esc(c.image)}" alt="" loading="lazy"><div><strong>${esc(c.name)}</strong><small>📍 ${esc(c.location)}</small><span>${esc(c.price)}/malam</span>${c.rating ? ` · <small style="display:inline">★ ${esc(c.rating)}</small>` : ''}</div>`;
        wrap.appendChild(a);
      });
      body.appendChild(wrap);
    } else {
      const d = document.createElement('div');
      d.className = 'msg ' + item.who;
      d.innerHTML = item.who === 'bot' ? fmt(item.text) : esc(item.text);
      body.appendChild(d);
    }
    scroll();
  }
  function setChips(list) {
    chips.innerHTML = '';
    // Jangan ulang soalan yang baru ditanya
    const last = [...history].reverse().find((h) => h.who === 'user');
    (list || []).filter((t) => !last || t.toLowerCase() !== last.text.toLowerCase()).slice(0, 5).forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = t;
      b.addEventListener('click', () => send(t));
      chips.appendChild(b);
    });
  }
  function push(item) { history.push(item); save(); render(item); }

  async function send(text, silent) {
    text = text.trim();
    if (!text) return;
    if (!silent) push({ who: 'user', text });
    input.value = '';
    setChips([]);
    const typing = document.createElement('div');
    typing.className = 'msg bot typing'; typing.innerHTML = '<i></i><i></i><i></i>';
    body.appendChild(typing); scroll();
    try {
      const [res] = await Promise.all([
        fetch(base + 'api/chatbot.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text }) }).then((r) => r.json()),
        new Promise((r) => setTimeout(r, 650)),
      ]);
      typing.remove();
      push({ who: 'bot', text: res.reply });
      if (res.cards && res.cards.length) push({ who: 'cards', cards: res.cards });
      setChips(res.chips);
    } catch (e) {
      typing.remove();
      push({ who: 'bot', text: 'Maaf, sambungan terputus 📶. Sila cuba sebentar lagi.' });
    }
  }

  function open() {
    win.hidden = false; root.classList.add('open');
    if (!body.childElementCount) {
      if (history.length) history.forEach(render);
      else send('hai', true);
    }
    if (!chips.childElementCount) setChips(['Homestay tepi pantai', 'Bawah RM200', 'Untuk 10 orang', 'Cara tempah']);
    setTimeout(() => input.focus(), 300);
  }
  function close() { win.hidden = true; root.classList.remove('open'); }

  document.getElementById('chatFab').addEventListener('click', open);
  document.getElementById('chatClose').addEventListener('click', close);
  form.addEventListener('submit', (e) => { e.preventDefault(); send(input.value); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !win.hidden) close(); });
})();

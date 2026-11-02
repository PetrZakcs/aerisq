// Server-side Trello REST API access (API key + token, no OAuth flow) -- replaces the earlier
// monday.com integration (api/_lib/monday.js, kept but unused) since Trello's free plan has no
// seat/board limits that matter here, unlike monday.com which is paid past a small team.
// Requires env vars TRELLO_API_KEY and TRELLO_API_TOKEN (see SETUP.md for how to get both from
// https://trello.com/power-ups/admin -- a personal API key + token, not a full Power-Up).
// NEVER import this file's key/token into client code.
const API_URL = 'https://api.trello.com/1';

// Returns the same shape getBoardItems() in monday.js does -- {name, status, date}[] -- so
// portal-document-url.js's handleProgress needed no changes beyond the import line. "status" here
// is the Trello list (column) name a card sits in, "date" is the card's due date if set.
async function getBoardItems(boardId) {
  if (!boardId) return [];
  const key = process.env.TRELLO_API_KEY;
  const token = process.env.TRELLO_API_TOKEN;
  if (!key || !token) {
    console.error('[trello] TRELLO_API_KEY/TRELLO_API_TOKEN not set in the environment.');
    return [];
  }
  try {
    const auth = `key=${encodeURIComponent(key)}&token=${encodeURIComponent(token)}`;
    const [listsRes, cardsRes] = await Promise.all([
      fetch(`${API_URL}/boards/${encodeURIComponent(boardId)}/lists?${auth}&fields=name`),
      fetch(`${API_URL}/boards/${encodeURIComponent(boardId)}/cards?${auth}&fields=name,due,idList`)
    ]);
    if (!listsRes.ok || !cardsRes.ok) return [];
    const lists = await listsRes.json().catch(() => []);
    const cards = await cardsRes.json().catch(() => []);
    if (!Array.isArray(lists) || !Array.isArray(cards)) return [];
    const listNameById = Object.fromEntries(lists.map((l) => [l.id, l.name]));
    return cards.map((c) => ({
      name: c.name,
      status: listNameById[c.idList] || '—',
      date: c.due ? String(c.due).slice(0, 10) : ''
    }));
  } catch (e) {
    console.error('[trello] getBoardItems failed', e);
    return [];
  }
}

module.exports = { getBoardItems };

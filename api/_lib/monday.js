// Server-side monday.com GraphQL API access (personal API token — no OAuth flow).
// NEVER import this file's token into client code. Requires env var MONDAY_API_TOKEN.
const API_URL = 'https://api.monday.com/v2';

// Returns a simplified list of items on one board (one board per client/project — see SETUP.md),
// or [] on any failure — a missing/wrong board id shouldn't break the portal page around it.
async function getBoardItems(boardId) {
  if (!boardId) return [];
  const token = process.env.MONDAY_API_TOKEN;
  if (!token) {
    console.error('[monday] MONDAY_API_TOKEN is not set in the environment.');
    return [];
  }
  try {
    const query = `query($boardId: [ID!]) {
      items_page(limit: 100, query_params: { board_id: $boardId }) {
        items {
          id
          name
          column_values {
            id
            type
            text
          }
        }
      }
    }`;
    const res = await fetch(API_URL, {
      method: 'POST',
      // monday.com's Authorization header takes the raw token, no "Bearer " prefix.
      headers: { Authorization: token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { boardId: [String(boardId)] } })
    });
    if (!res.ok) return [];
    const data = await res.json().catch(() => null);
    const items = data?.data?.items_page?.items;
    if (!Array.isArray(items)) return [];
    return items.map((item) => {
      const statusCol = item.column_values.find((c) => c.type === 'status' || c.type === 'color');
      const dateCol = item.column_values.find((c) => c.type === 'date');
      return {
        name: item.name,
        status: statusCol?.text || '',
        date: dateCol?.text || ''
      };
    });
  } catch (e) {
    console.error('[monday] getBoardItems failed', e);
    return [];
  }
}

module.exports = { getBoardItems };

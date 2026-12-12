import crypto from 'node:crypto';
import { metric } from '@vercel/functions';

const COOKIE_NAME = 'mhu_admin';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const ALLOWED_TIMEZONES = new Set([
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Anchorage',
  'Pacific/Honolulu',
]);
const ALLOWED_MIME_EXT = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

function getConfig() {
  return {
    adminUsername: process.env.ADMIN_USERNAME || 'admin',
    adminPassword: process.env.ADMIN_PASSWORD || '',
    sessionSecret: process.env.ADMIN_SESSION_SECRET || '',
    githubToken: process.env.GITHUB_TOKEN || '',
    githubRepo: process.env.GITHUB_REPO || 'sachinvermat/MyHealthUnBox-site',
    githubBranch: process.env.GITHUB_BRANCH || 'main',
  };
}

function sha256Buffer(value) {
  return crypto.createHash('sha256').update(String(value)).digest();
}

function safeEqual(a, b) {
  return crypto.timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

function signSession(username, expMs, secret) {
  const payload = Buffer.from(JSON.stringify({ u: username, exp: expMs })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    out[key] = decodeURIComponent(val);
  }
  return out;
}

function verifySession(request, secret) {
  if (!secret) return null;
  const cookies = parseCookies(request.headers.get('cookie'));
  const token = cookies[COOKIE_NAME];
  if (!token) return null;
  const dot = token.indexOf('.');
  if (dot === -1) return null;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (!safeEqual(sig, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data?.u || typeof data.exp !== 'number' || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

function buildCookieHeader(value, maxAgeSec, request) {
  const isHttps =
    request.headers.get('x-forwarded-proto') === 'https' ||
    new URL(request.url).protocol === 'https:';
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSec}`,
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

function jsonResponse(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  });
}

async function githubFetch(cfg, path, options = {}) {
  if (!cfg.githubToken) {
    throw new Error('Server is missing GITHUB_TOKEN environment variable.');
  }
  const url = `https://api.github.com/repos/${cfg.githubRepo}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${cfg.githubToken}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'MyHealthUnBox-Admin',
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub API ${res.status}: ${text.slice(0, 200)}`);
  }
  return res;
}

async function readRepoJson(cfg, filePath, fallback) {
  try {
    const res = await githubFetch(
      cfg,
      `/contents/${filePath}?ref=${encodeURIComponent(cfg.githubBranch)}`,
      { headers: { Accept: 'application/vnd.github.raw+json' } }
    );
    return await res.json();
  } catch (err) {
    if (String(err.message).includes('GitHub API 404')) return fallback;
    throw err;
  }
}

async function commitRepoChanges(cfg, message, changes) {
  const refRes = await githubFetch(
    cfg,
    `/git/ref/heads/${encodeURIComponent(cfg.githubBranch)}`
  );
  const refData = await refRes.json();
  const baseCommitSha = refData.object.sha;

  const commitRes = await githubFetch(cfg, `/git/commits/${baseCommitSha}`);
  const commitData = await commitRes.json();
  const baseTreeSha = commitData.tree.sha;

  const treeEntries = [];
  for (const item of changes) {
    const blobRes = await githubFetch(cfg, '/git/blobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: item.content,
        encoding: item.encoding || 'utf-8',
      }),
    });
    const blobData = await blobRes.json();
    treeEntries.push({
      path: item.path,
      mode: '100644',
      type: 'blob',
      sha: blobData.sha,
    });
  }

  const treeRes = await githubFetch(cfg, '/git/trees', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      base_tree: baseTreeSha,
      tree: treeEntries,
    }),
  });
  const treeData = await treeRes.json();

  const newCommitRes = await githubFetch(cfg, '/git/commits', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      tree: treeData.sha,
      parents: [baseCommitSha],
    }),
  });
  const newCommit = await newCommitRes.json();

  await githubFetch(cfg, `/git/refs/heads/${encodeURIComponent(cfg.githubBranch)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sha: newCommit.sha, force: false }),
  });

  return newCommit.sha;
}

function escapeScriptTags(jsonStr) {
  return jsonStr.replace(/</g, '\\u003C').replace(/>/g, '\\u003E');
}

export function buildProductsJs(categories, products, bar) {
  const publicProducts = products.map((p) => ({
    n: p.n,
    c: p.c,
    img: p.img,
    d: p.d,
    o: p.o,
    a: p.a,
    r: p.r,
    rc: p.rc,
    t: p.t,
  }));
  return (
    '/* Generated by the admin panel. Do not edit by hand. */\n' +
    `var CATS_X=${escapeScriptTags(JSON.stringify(categories))};\n` +
    `var P=${escapeScriptTags(JSON.stringify(publicProducts))};\n` +
    `var BAR=${escapeScriptTags(JSON.stringify(bar || null))};\n`
  );
}

function validateUrl(raw) {
  const val = String(raw ?? '').trim();
  if (!val) return '';
  let parsed;
  try {
    parsed = new URL(val);
  } catch {
    throw new Error('URLs must start with http:// or https://');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('URLs must start with http:// or https://');
  }
  return val;
}

function formatUtcTimestamp() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

function validateProductPayload(body, categories, existingProducts) {
  const id = String(body.id ?? '').trim();
  const name = String(body.n ?? '').trim();
  const category = String(body.c ?? '').trim();

  if (!name || name.length > 80) {
    throw new Error('Product name is required (max 80 characters).');
  }
  if (!categories.includes(category)) {
    throw new Error('Choose a valid category.');
  }

  const rRaw = String(body.r ?? '').trim();
  let rating = null;
  if (rRaw !== '') {
    const num = Number(rRaw);
    if (!Number.isFinite(num) || num < 0 || num > 5) {
      throw new Error('Rating must be between 0 and 5.');
    }
    rating = Math.round(num * 10) / 10;
  }

  const rcRaw = String(body.rc ?? '').trim();
  let ratingCount = null;
  if (rcRaw !== '') {
    if (!/^\d+$/.test(rcRaw)) {
      throw new Error('Rating count must be a whole number.');
    }
    ratingCount = Number(rcRaw);
  }

  const caption = String(body.t ?? '').trim();
  if (caption.length > 200) {
    throw new Error('Caption is too long (max 200 characters).');
  }

  const idx = id ? existingProducts.findIndex((p) => p.id === id) : -1;
  const existing = idx !== -1 ? existingProducts[idx] : null;
  let imgPath = existing ? existing.img : '';
  let uploadedImage = null;

  if (body.imageBase64) {
    const ext = ALLOWED_MIME_EXT[body.imageMime];
    if (!ext) {
      throw new Error('Only JPG, PNG, or WEBP images are allowed.');
    }
    const cleanBase64 = String(body.imageBase64).replace(/^data:[^;]+;base64,/, '');
    const buf = Buffer.from(cleanBase64, 'base64');
    if (buf.length === 0 || buf.length > MAX_IMAGE_BYTES) {
      throw new Error('Image upload failed (max 2 MB).');
    }
    imgPath = `images/${crypto.randomBytes(6).toString('hex')}.${ext}`;
    uploadedImage = {
      path: imgPath,
      content: buf.toString('base64'),
      encoding: 'base64',
    };
  }

  const row = {
    id: existing ? existing.id : crypto.randomBytes(5).toString('hex'),
    n: name,
    c: category,
    img: imgPath,
    d: existing ? existing.d : formatUtcTimestamp(),
    o: validateUrl(body.o),
    a: validateUrl(body.a),
    r: rating,
    rc: ratingCount,
    t: caption,
  };

  return { row, idx, uploadedImage };
}

function validateBarPayload(body) {
  const tz = String(body.tz ?? '');
  if (!ALLOWED_TIMEZONES.has(tz)) {
    throw new Error('Choose a valid U.S. time zone.');
  }
  let end = String(body.end ?? '').trim();
  if (end !== '' && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(end)) {
    throw new Error('Invalid end date.');
  }
  if (end.length === 16) end += ':00';

  const label = String(body.label ?? '').trim();
  if (label.length > 40) {
    throw new Error('Label is too long (max 40 characters).');
  }

  const rawLines = Array.isArray(body.lines)
    ? body.lines
    : String(body.linesText ?? '').split(/\r?\n/);

  const lines = [];
  for (const raw of rawLines) {
    if (Array.isArray(raw)) {
      const text = String(raw[0] ?? '').trim();
      const link = String(raw[1] ?? '').trim();
      if (!text) continue;
      if (text.length > 120) throw new Error('Each line can be 120 characters at most.');
      if (link) {
        if (!/^(\/|#|https?:\/\/)/.test(link)) {
          throw new Error('Links must start with /, # or http(s)://');
        }
        lines.push([text, link]);
      } else {
        lines.push([text]);
      }
      continue;
    }
    const line = String(raw ?? '').trim();
    if (!line) continue;
    const pipeIdx = line.indexOf('|');
    const text = (pipeIdx === -1 ? line : line.slice(0, pipeIdx)).trim();
    const link = (pipeIdx === -1 ? '' : line.slice(pipeIdx + 1)).trim();
    if (text.length > 120) throw new Error('Each line can be 120 characters at most.');
    if (link) {
      if (!/^(\/|#|https?:\/\/)/.test(link)) {
        throw new Error('Links must start with /, # or http(s)://');
      }
      lines.push([text, link]);
    } else {
      lines.push([text]);
    }
  }

  if (lines.length < 1 || lines.length > 8) {
    throw new Error('Add 1 to 8 rotating lines.');
  }

  return {
    label,
    end,
    tz,
    showCd: Boolean(body.showCd),
    showClock: Boolean(body.showClock),
    lines,
  };
}

async function handleGet(request, action, cfg) {
  if (action === 'session') {
    const session = verifySession(request, cfg.sessionSecret);
    return jsonResponse({
      authenticated: Boolean(session),
      username: session?.u || null,
      configured: Boolean(cfg.adminPassword && cfg.sessionSecret && cfg.githubToken),
    });
  }

  const session = verifySession(request, cfg.sessionSecret);
  if (!session) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }

  if (action === 'data') {
    const [categories, products, bar] = await Promise.all([
      readRepoJson(cfg, 'admin/data/categories.json', []),
      readRepoJson(cfg, 'admin/data/products.json', []),
      readRepoJson(cfg, 'admin/data/bar.json', null),
    ]);
    return jsonResponse({
      categories,
      products,
      bar,
      repo: cfg.githubRepo,
      branch: cfg.githubBranch,
    });
  }

  return jsonResponse({ error: 'Unknown action' }, 400);
}

async function handlePost(request, action, cfg) {
  const body = await request.json().catch(() => ({}));

  if (action === 'login') {
    if (!cfg.adminPassword || !cfg.sessionSecret) {
      return jsonResponse({ error: 'Admin authentication is not configured on the server.' }, 500);
    }
    const username = String(body.username ?? '').trim();
    const password = String(body.password ?? '');
    const valid =
      safeEqual(username, cfg.adminUsername) && safeEqual(password, cfg.adminPassword);

    if (!valid) {
      metric('admin.auth', 1, { outcome: 'denied' });
      return jsonResponse({ error: 'Wrong username or password.' }, 401);
    }

    metric('admin.auth', 1, { outcome: 'success' });
    const exp = Date.now() + SESSION_TTL_MS;
    const token = signSession(username, exp, cfg.sessionSecret);
    return jsonResponse(
      { ok: true, username },
      200,
      { 'Set-Cookie': buildCookieHeader(token, SESSION_TTL_MS / 1000, request) }
    );
  }

  if (action === 'logout') {
    return jsonResponse(
      { ok: true },
      200,
      { 'Set-Cookie': buildCookieHeader('', 0, request) }
    );
  }

  const session = verifySession(request, cfg.sessionSecret);
  if (!session) {
    return jsonResponse({ error: 'Unauthorized. Please log in again.' }, 401);
  }

  const startedAt = performance.now();
  try {
    const [categories, products, bar] = await Promise.all([
      readRepoJson(cfg, 'admin/data/categories.json', []),
      readRepoJson(cfg, 'admin/data/products.json', []),
      readRepoJson(cfg, 'admin/data/bar.json', null),
    ]);

    const changes = [];
    let commitMessage = 'Admin update';
    let nextCategories = categories;
    let nextProducts = products;
    let nextBar = bar;

    if (action === 'save_product') {
      const { row, idx, uploadedImage } = validateProductPayload(body, categories, products);
      nextProducts = [...products];
      if (idx !== -1) nextProducts[idx] = row;
      else nextProducts.push(row);

      if (uploadedImage) changes.push(uploadedImage);
      changes.push({
        path: 'admin/data/products.json',
        content: JSON.stringify(nextProducts, null, 1),
      });
      commitMessage = `Admin: ${idx !== -1 ? 'update' : 'add'} product "${row.n}"`;
    } else if (action === 'delete_product') {
      const id = String(body.id ?? '').trim();
      const target = products.find((p) => p.id === id);
      if (!target) throw new Error('Product not found.');
      nextProducts = products.filter((p) => p.id !== id);
      changes.push({
        path: 'admin/data/products.json',
        content: JSON.stringify(nextProducts, null, 1),
      });
      commitMessage = `Admin: delete product "${target.n}"`;
    } else if (action === 'add_category') {
      const category = String(body.category ?? '').trim();
      if (!category || category.length > 40) {
        throw new Error('Enter a category name (max 40 characters).');
      }
      if (categories.includes(category)) {
        throw new Error('That category already exists.');
      }
      nextCategories = [...categories, category];
      changes.push({
        path: 'admin/data/categories.json',
        content: JSON.stringify(nextCategories, null, 1),
      });
      commitMessage = `Admin: add category "${category}"`;
    } else if (action === 'delete_category') {
      const category = String(body.category ?? '').trim();
      if (products.some((p) => p.c === category)) {
        throw new Error('Move or delete the products in this category first.');
      }
      nextCategories = categories.filter((c) => c !== category);
      changes.push({
        path: 'admin/data/categories.json',
        content: JSON.stringify(nextCategories, null, 1),
      });
      commitMessage = `Admin: delete category "${category}"`;
    } else if (action === 'save_bar') {
      nextBar = validateBarPayload(body);
      changes.push({
        path: 'admin/data/bar.json',
        content: JSON.stringify(nextBar, null, 1),
      });
      commitMessage = 'Admin: update top announcement bar';
    } else {
      return jsonResponse({ error: 'Unknown action' }, 400);
    }

    changes.push({
      path: 'products.js',
      content: buildProductsJs(nextCategories, nextProducts, nextBar),
    });

    const commitSha = await commitRepoChanges(cfg, commitMessage, changes);
    metric('admin.mutation', 1, { action, outcome: 'success' });
    metric('admin.mutation.duration_ms', Math.round(performance.now() - startedAt), {
      action,
      outcome: 'success',
    });

    return jsonResponse({
      ok: true,
      commitSha,
      categories: nextCategories,
      products: nextProducts,
      bar: nextBar,
    });
  } catch (err) {
    console.error('Admin POST error:', action, err);
    metric('admin.mutation', 1, { action, outcome: 'error' });
    return jsonResponse({ error: err.message || 'Save failed.' }, 400);
  }
}

export default {
  async fetch(request) {
    const cfg = getConfig();
    const url = new URL(request.url);
    const action = url.searchParams.get('action') || '';

    try {
      if (request.method === 'GET') {
        return await handleGet(request, action, cfg);
      }
      if (request.method === 'POST') {
        return await handlePost(request, action, cfg);
      }
      return jsonResponse({ error: 'Method not allowed' }, 405);
    } catch (err) {
      console.error('Unhandled admin API error:', err);
      return jsonResponse({ error: err.message || 'Internal server error' }, 500);
    }
  },
};

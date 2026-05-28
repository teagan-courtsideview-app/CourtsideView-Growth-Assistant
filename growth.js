const STORAGE_KEY = 'courtsideview.growthAssistant.v1';

const categories = [
  'Needs research',
  'Volleyball club account',
  'Club director',
  'Club coach',
  'Recruiting coordinator',
  'High school volleyball program',
  'College volleyball program',
  'Tournament/event organizer',
  'Volleyball trainer',
  'Volleyball parent/community page',
  'Volleyball creator/media page',
  'Not relevant / skip',
];

const levels = [
  'Unknown',
  'Youth',
  'Club',
  'High school',
  'College',
  'Adult',
  'Beach',
  'Mixed',
];

const searchTemplates = [
  {
    label: 'USA club accounts',
    detail: 'Search public web results for club profile links',
    query: 'site:instagram.com volleyball club USA',
  },
  {
    label: 'Club directors',
    detail: 'Find director and recruiting profiles from public pages',
    query: 'site:instagram.com volleyball club director recruiting',
  },
  {
    label: 'Tournament accounts',
    detail: 'Events, showcases, qualifiers, and tournament directors',
    query: 'site:instagram.com volleyball tournament club qualifier',
  },
  {
    label: 'High school programs',
    detail: 'Public team and booster profiles',
    query: 'site:instagram.com high school volleyball team',
  },
  {
    label: 'College programs',
    detail: 'Official programs and staff pages',
    query: 'site:instagram.com college volleyball official',
  },
];

const clientStarterCandidates = [
  ['@a5volleyball', '@a5volleyball', 'A5 Volleyball Club', 'Volleyball club account', 'Georgia', 'Club'],
  ['@texasadvantagevolleyball', '@texasadvantagevolleyball', 'Texas Advantage Volleyball', 'Volleyball club account', 'Texas', 'Club'],
  ['@tstreetvb', '@tstreetvb', 'Tstreet Volleyball Club', 'Volleyball club account', 'California', 'Club'],
  ['@mizunolongbeach', '@mizunolongbeach', 'Mizuno Long Beach Volleyball', 'Volleyball club account', 'California', 'Club'],
  ['@muncianavb', '@muncianavb', 'Munciana Volleyball', 'Volleyball club account', 'Indiana', 'Club'],
  ['@sportsperformancevolleyball', '@sportsperformancevolleyball', 'Sports Performance Volleyball', 'Volleyball club account', 'Illinois', 'Club'],
  ['@1stalliancevbc', '@1stalliancevbc', '1st Alliance Volleyball Club', 'Volleyball club account', 'Illinois', 'Club'],
  ['@skylinejuniors', '@skylinejuniors', 'Skyline Juniors Volleyball', 'Volleyball club account', 'Texas', 'Club'],
  ['@houstonskylinejrs', '@houstonskylinejrs', 'Houston Skyline Juniors', 'Volleyball club account', 'Texas', 'Club'],
  ['@madfrogvolleyball', '@madfrogvolleyball', 'MADFROG Volleyball', 'Volleyball club account', 'Texas', 'Club'],
  ['@wavevolleyball', '@wavevolleyball', 'WAVE Volleyball', 'Volleyball club account', 'California', 'Club'],
  ['@socalvbc', '@socalvbc', 'SoCal Volleyball Club', 'Volleyball club account', 'California', 'Club'],
  ['@legacyvbc', '@legacyvbc', 'Legacy Volleyball Club', 'Volleyball club account', 'Michigan', 'Club'],
  ['@milwaukeesting', '@milwaukeesting', 'Milwaukee Sting Volleyball Club', 'Volleyball club account', 'Wisconsin', 'Club'],
  ['@azstormvolleyball', '@azstormvolleyball', 'Arizona Storm Volleyball', 'Volleyball club account', 'Arizona', 'Club'],
  ['@otvolleyball', '@otvolleyball', 'OT Volleyball', 'Volleyball club account', 'Florida', 'Club'],
  ['@trianglevbc', '@trianglevbc', 'Triangle Volleyball Club', 'Volleyball club account', 'North Carolina', 'Club'],
  ['@citybeachvbc', '@citybeachvbc', 'City Beach Volleyball Club', 'Volleyball club account', 'California', 'Club'],
  ['@baytobayvolleyball', '@baytobayvolleyball', 'Bay to Bay Volleyball Club', 'Volleyball club account', 'California', 'Club'],
  ['@balboabayvolleyball', '@balboabayvolleyball', 'Balboa Bay Volleyball Club', 'Volleyball club account', 'California', 'Club'],
  ['@visionvolleyballclub', '@visionvolleyballclub', 'Vision Volleyball Club', 'Volleyball club account', 'California', 'Club'],
  ['@norcalvbc', '@norcalvbc', 'NorCal Volleyball Club', 'Volleyball club account', 'California', 'Club'],
  ['@vcunited', '@vcunited', 'VC United', 'Volleyball club account', 'Illinois', 'Club'],
  ['@circlecityvbc', '@circlecityvbc', 'Circle City Volleyball Club', 'Volleyball club account', 'Indiana', 'Club'],
  ['@academyvolleyballcle', '@academyvolleyballcle', 'Academy Volleyball Cleveland', 'Volleyball club account', 'Ohio', 'Club'],
  ['@excelvbc', '@excelvbc', 'Excel Volleyball Club', 'Volleyball club account', 'Texas', 'Club'],
  ['@tejasvolleyball', '@tejasvolleyball', 'Tejas Volleyball', 'Volleyball club account', 'Texas', 'Club'],
  ['@alamo_volleyball', '@alamo_volleyball', 'Alamo Volleyball Association', 'Volleyball club account', 'Texas', 'Club'],
  ['@jjva_volleyball', '@jjva_volleyball', 'JJVA Volleyball', 'Volleyball club account', 'Florida', 'Club'],
  ['@aauvolleyball', '@aauvolleyball', 'AAU Volleyball', 'Tournament/event organizer', 'USA', 'Youth'],
  ['@jvavolleyball', '@jvavolleyball', 'Junior Volleyball Association', 'Tournament/event organizer', 'USA', 'Club'],
  ['@usavolleyball', '@usavolleyball', 'USA Volleyball', 'Volleyball creator/media page', 'USA', 'Mixed'],
  ['@prepvolleyball', '@prepvolleyball', 'PrepVolleyball', 'Volleyball creator/media page', 'USA', 'Club'],
  ['@volleyballmagazine', '@volleyballmagazine', 'VolleyballMag', 'Volleyball creator/media page', 'USA', 'Mixed'],
  ['@ncaavolleyball', '@ncaavolleyball', 'NCAA Volleyball', 'College volleyball program', 'USA', 'College'],
  ['@lovb', '@leagueonevolleyball', 'League One Volleyball', 'Volleyball creator/media page', 'USA', 'Mixed'],
  ['@lovbclubs', '@lovb', 'LOVB Clubs', 'Volleyball club account', 'USA', 'Club'],
];

const defaultState = {
  accounts: [],
  interactions: [],
  queue: [],
  pulse: '',
  selectedReviewId: '',
  discoveryRuns: [],
};

let state = loadState();
let backendSaveTimer;
let backendAvailable = true;

const els = {
  toast: document.getElementById('toast'),
  metrics: document.getElementById('metrics-grid'),
  priorityCount: document.getElementById('priority-count'),
  priorityList: document.getElementById('priority-list'),
  pulse: document.getElementById('community-pulse'),
  accountForm: document.getElementById('account-form'),
  bulkImport: document.getElementById('bulk-import'),
  sourceUrls: document.getElementById('source-urls'),
  searchQueries: document.getElementById('search-queries'),
  discoveryRegion: document.getElementById('discovery-region'),
  quickRegion: document.getElementById('quick-region'),
  quickFocus: document.getElementById('quick-focus'),
  discoveryStatus: document.getElementById('discovery-status'),
  dailyResults: document.getElementById('daily-results'),
  searchLinks: document.getElementById('search-links'),
  accountSearch: document.getElementById('account-search'),
  categoryFilter: document.getElementById('category-filter'),
  accountsTable: document.getElementById('accounts-table'),
  queueList: document.getElementById('queue-list'),
  reviewSelect: document.getElementById('review-select'),
  reviewCard: document.getElementById('review-card'),
  commentDrafts: document.getElementById('comment-drafts'),
  interactionForm: document.getElementById('interaction-form'),
  interactionList: document.getElementById('interaction-list'),
};

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (parsed && Array.isArray(parsed.accounts)) {
      return {
        ...defaultState,
        ...parsed,
        interactions: Array.isArray(parsed.interactions) ? parsed.interactions : [],
        queue: Array.isArray(parsed.queue) ? parsed.queue : [],
        discoveryRuns: Array.isArray(parsed.discoveryRuns) ? parsed.discoveryRuns : [],
      };
    }
  } catch {}
  return { ...defaultState };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.clearTimeout(backendSaveTimer);
  backendSaveTimer = window.setTimeout(syncStateToBackend, 180);
}

function saveStateLocalOnly() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

async function syncStateToBackend() {
  if (!backendAvailable) return;
  try {
    await fetch('./api/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    });
  } catch {
    backendAvailable = false;
  }
}

async function loadBackendState() {
  try {
    const response = await fetch('./api/state');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const nextState = await response.json();
    state = {
      ...defaultState,
      ...nextState,
      accounts: Array.isArray(nextState.accounts) ? nextState.accounts : [],
      interactions: Array.isArray(nextState.interactions) ? nextState.interactions : [],
      queue: Array.isArray(nextState.queue) ? nextState.queue : [],
      discoveryRuns: Array.isArray(nextState.discoveryRuns) ? nextState.discoveryRuns : [],
    };
    saveStateLocalOnly();
    renderAll();
  } catch {
    backendAvailable = false;
    showToast('Using local browser CRM copy. Vercel/static mode is still ready.');
  }
}

function uid(prefix) {
  const id = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${prefix}_${id}`;
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function formatDateTime(value) {
  if (!value) return 'Never';
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value));
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function normalizeHandle(input) {
  const trimmed = String(input || '').trim();
  if (!trimmed) return '';
  const withoutProtocol = trimmed
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
    .replace(/^instagram\.com\//i, '')
    .replace(/^@/, '');
  const handle = withoutProtocol.split(/[/?#\s]/)[0].replace(/[^a-zA-Z0-9._]/g, '');
  return handle ? `@${handle}` : '';
}

function normalizeTikTokHandle(input) {
  const trimmed = String(input || '').trim();
  if (!trimmed) return '';
  const withoutProtocol = trimmed
    .replace(/^https?:\/\/(www\.)?tiktok\.com\//i, '')
    .replace(/^tiktok\.com\//i, '')
    .replace(/^@/, '');
  const handle = withoutProtocol.split(/[/?#\s]/)[0].replace(/[^a-zA-Z0-9._]/g, '');
  return handle ? `@${handle}` : '';
}

function profileUrl(handle) {
  const clean = normalizeHandle(handle).replace('@', '');
  return clean ? `https://www.instagram.com/${clean}/` : '#';
}

function tiktokUrl(handle) {
  const clean = normalizeTikTokHandle(handle).replace('@', '');
  return clean ? `https://www.tiktok.com/@${clean}` : '#';
}

function accountById(id) {
  return state.accounts.find((account) => account.id === id);
}

function lastInteraction(accountId) {
  return state.interactions.find((entry) => entry.accountId === accountId);
}

function isBlocked(account) {
  return account.doNotContact || account.status === 'Do not contact' || account.status === 'Skipped' || account.category === 'Not relevant / skip';
}

function fitLabel(account) {
  const score = Number(account.fitScore || 1);
  if (score >= 5) return 'Priority';
  if (score >= 4) return 'Strong fit';
  if (score >= 3) return 'Review';
  if (score >= 2) return 'Low fit';
  return 'Weak fit';
}

function suggestedAction(account) {
  if (isBlocked(account)) return 'Skip';
  if (!account.recentPost) return 'Research recent post';
  if (Number(account.fitScore || 1) >= 4) return 'Follow, like one relevant post, and consider one thoughtful comment';
  if (Number(account.fitScore || 1) === 3) return 'Review profile and save for later';
  return 'Observe only';
}

function engagementQuality(account) {
  const score = Number(account.fitScore || 1);
  const hasPost = account.recentPost ? 1 : 0;
  const hasWhy = account.why ? 1 : 0;
  const value = Math.min(5, score + hasPost + hasWhy - 1);
  return `${value}/5`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => els.toast.classList.remove('visible'), 2600);
}

function setTab(tabId) {
  document.querySelectorAll('.rail-item').forEach((button) => {
    button.classList.toggle('active', button.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === tabId);
  });
}

function initSelects() {
  const categoryOptions = categories.map((category) => `<option>${escapeHtml(category)}</option>`).join('');
  const levelOptions = levels.map((level) => `<option>${escapeHtml(level)}</option>`).join('');
  els.accountForm.elements.category.innerHTML = categoryOptions;
  els.accountForm.elements.level.innerHTML = levelOptions;
  els.categoryFilter.innerHTML = `<option value="">All categories</option>${categoryOptions}`;
}

function renderSearchLinks() {
  els.searchLinks.innerHTML = searchTemplates.map((item) => {
    const url = `https://www.google.com/search?q=${encodeURIComponent(item.query)}`;
    return `
      <div class="search-link">
        <div>
          <a href="${url}" target="_blank" rel="noreferrer">${escapeHtml(item.label)}</a>
          <span>${escapeHtml(item.detail)}</span>
        </div>
        <span>${escapeHtml(item.query)}</span>
      </div>
    `;
  }).join('');
}

function renderMetrics() {
  const accounts = state.accounts;
  const queued = state.queue.filter((id) => accountById(id)).length;
  const blocked = accounts.filter(isBlocked).length;
  const priorities = accounts.filter((account) => Number(account.fitScore || 1) >= 4 && !isBlocked(account)).length;
  const recent = state.interactions.filter((entry) => {
    const age = Date.now() - new Date(entry.createdAt).getTime();
    return age < 7 * 24 * 60 * 60 * 1000;
  }).length;
  const comments = state.interactions.filter((entry) => entry.action === 'Commented manually').length;

  const data = [
    ['Accounts', accounts.length],
    ['Awaiting review', accounts.filter((account) => !isBlocked(account) && account.status !== 'Engaged').length],
    ['Priority fits', priorities],
    ['In daily queue', queued],
    ['Actions this week', recent],
    ['Manual comments', comments],
  ];

  els.metrics.innerHTML = data.map(([label, value]) => `
    <article class="metric">
      <strong>${value}</strong>
      <span>${label}</span>
    </article>
  `).join('');
}

function renderPriorityList() {
  const priorities = [...state.accounts]
    .filter((account) => !isBlocked(account))
    .sort(compareForQueue)
    .slice(0, 5);

  els.priorityCount.textContent = `${priorities.length} ready`;
  els.priorityList.innerHTML = priorities.length ? priorities.map(renderAccountMini).join('') : empty('Add accounts or import handles to start the relationship pipeline.');
}

function renderAccountMini(account) {
  return `
    <article class="account-card">
      <header>
        <div>
          <span class="handle">${escapeHtml(account.handle)}</span>
          <h4>${escapeHtml(account.displayName || account.organization || 'Needs name')}</h4>
        </div>
        <span class="score">${Number(account.fitScore || 1)}</span>
      </header>
      <div class="meta-row">
        <span class="pill">${escapeHtml(account.category || 'Needs research')}</span>
        <span class="pill gray">${escapeHtml(account.region || 'Region unknown')}</span>
      </div>
      <p class="body-copy">${escapeHtml(account.why || account.recentPost || 'Needs manual research before engagement.')}</p>
      <div class="card-actions">
        <button class="text-button" data-review="${account.id}">Review</button>
        <a class="text-button" href="${profileUrl(account.handle)}" target="_blank" rel="noreferrer">Open Profile</a>
      </div>
    </article>
  `;
}

function renderAccountsTable() {
  const query = els.accountSearch.value.trim().toLowerCase();
  const category = els.categoryFilter.value;
  const accounts = state.accounts.filter((account) => {
    const haystack = [
      account.handle,
      account.tiktok,
      account.displayName,
      account.category,
      account.region,
      account.organization,
      account.level,
      account.why,
      account.notes,
    ].join(' ').toLowerCase();
    return (!query || haystack.includes(query)) && (!category || account.category === category);
  });

  els.accountsTable.innerHTML = accounts.length ? accounts.map((account) => `
    <tr>
      <td>
        <strong>${escapeHtml(account.handle)}</strong>
        <small>${escapeHtml(account.displayName || account.organization || 'Needs research')}</small>
      </td>
      <td>
        ${account.tiktok ? `<a class="text-button" href="${tiktokUrl(account.tiktok)}" target="_blank" rel="noreferrer">${escapeHtml(account.tiktok)}</a>` : '<small>Add if found</small>'}
      </td>
      <td>${escapeHtml(account.category || 'Needs research')}</td>
      <td>${escapeHtml(account.region || 'Unknown')}<small>${escapeHtml(account.level || 'Unknown')}</small></td>
      <td><span class="score">${Number(account.fitScore || 1)}</span><small>${fitLabel(account)}</small></td>
      <td>${escapeHtml(account.status || 'Needs research')}</td>
      <td>${escapeHtml(suggestedAction(account))}</td>
      <td>
        <div class="card-actions">
          <button class="text-button" data-review="${account.id}">Review</button>
          <button class="text-button danger" data-skip="${account.id}">Skip</button>
        </div>
      </td>
    </tr>
  `).join('') : `<tr><td colspan="8">${empty('No accounts match the current filters.')}</td></tr>`;
}

function compareForQueue(a, b) {
  const score = Number(b.fitScore || 1) - Number(a.fitScore || 1);
  if (score !== 0) return score;
  const aRecent = a.recentPost ? 1 : 0;
  const bRecent = b.recentPost ? 1 : 0;
  if (aRecent !== bRecent) return bRecent - aRecent;
  const aReviewed = a.lastReviewed ? new Date(a.lastReviewed).getTime() : 0;
  const bReviewed = b.lastReviewed ? new Date(b.lastReviewed).getTime() : 0;
  return aReviewed - bReviewed;
}

function buildQueue() {
  const queue = [...state.accounts]
    .filter((account) => !isBlocked(account))
    .sort(compareForQueue)
    .slice(0, 25)
    .map((account) => account.id);
  state.queue = queue;
  saveState();
  renderAll();
  showToast(`Built a ${queue.length}-account human review queue.`);
}

function renderQueue() {
  const accounts = state.queue.map(accountById).filter(Boolean);
  els.queueList.innerHTML = accounts.length ? accounts.map((account, index) => `
    <article class="queue-card">
      <header>
        <div>
          <span class="handle">#${index + 1} ${escapeHtml(account.handle)}</span>
          <h4>${escapeHtml(account.displayName || account.organization || 'Needs research')}</h4>
        </div>
        <span class="score">${Number(account.fitScore || 1)}</span>
      </header>
      <div class="meta-row">
        <span class="pill">${escapeHtml(account.category)}</span>
        <span class="pill gray">${escapeHtml(account.region || 'Region unknown')}</span>
        <span class="pill gray">${escapeHtml(engagementQuality(account))} quality</span>
      </div>
      <p class="body-copy"><strong>Why:</strong> ${escapeHtml(account.why || 'Needs manual context before outreach.')}</p>
      <p class="body-copy"><strong>Suggested action:</strong> ${escapeHtml(suggestedAction(account))}</p>
      <div class="card-actions">
        <button class="text-button" data-review="${account.id}">Review</button>
        <a class="text-button" href="${profileUrl(account.handle)}" target="_blank" rel="noreferrer">Open Profile</a>
      </div>
    </article>
  `).join('') : empty('No queue yet. Build today\'s queue from Dashboard or Daily Queue.');
}

function renderDailyResults() {
  if (!els.dailyResults) return;
  const accounts = state.queue.map(accountById).filter(Boolean).slice(0, 25);

  if (!accounts.length) {
    els.dailyResults.innerHTML = empty('Click Discover 25 Accounts to build today\'s manual follow list.');
    return;
  }

  els.dailyResults.innerHTML = `
    <article class="card">
      <div class="card-title">
        <h3>Today&apos;s 25 Accounts</h3>
        <span>${accounts.length} ready for manual review</span>
      </div>
      <div class="daily-account-list">
        ${accounts.map((account, index) => `
          <article class="daily-account">
            <div class="daily-rank">${index + 1}</div>
            <div>
              <strong>${escapeHtml(account.handle)}</strong>
              <span>${escapeHtml(account.displayName || account.organization || account.category || 'Needs review')}</span>
              <small>${escapeHtml(account.category || 'Needs research')} · ${escapeHtml(account.region || 'USA')} · Fit ${Number(account.fitScore || 1)}/5${account.tiktok ? ` · TikTok ${escapeHtml(account.tiktok)}` : ''}</small>
            </div>
            <div class="daily-actions">
              <button class="text-button" data-copy-handle="${escapeHtml(account.handle)}">Copy</button>
              <a class="text-button" href="${profileUrl(account.handle)}" target="_blank" rel="noreferrer">Open</a>
              ${account.tiktok ? `<a class="text-button" href="${tiktokUrl(account.tiktok)}" target="_blank" rel="noreferrer">TikTok</a>` : ''}
              <button class="text-button danger" data-skip="${account.id}">Skip</button>
            </div>
          </article>
        `).join('')}
      </div>
    </article>
  `;
}

function renderReviewSelect() {
  const options = state.accounts
    .filter((account) => !isBlocked(account))
    .sort(compareForQueue)
    .map((account) => `<option value="${account.id}">${escapeHtml(account.handle)} - ${escapeHtml(account.displayName || account.category)}</option>`)
    .join('');
  els.reviewSelect.innerHTML = options || '<option value="">No accounts ready</option>';
  if (!state.selectedReviewId || !accountById(state.selectedReviewId)) {
    state.selectedReviewId = els.reviewSelect.value || '';
  }
  els.reviewSelect.value = state.selectedReviewId;
}

function renderReviewDesk() {
  const account = accountById(state.selectedReviewId);
  if (!account) {
    els.reviewCard.innerHTML = empty('Select or add an account to review.');
    els.commentDrafts.innerHTML = empty('Drafts appear after an account is selected.');
    return;
  }

  els.reviewCard.innerHTML = `
    <div class="review-profile">
      <div>
        <span class="handle">${escapeHtml(account.handle)}</span>
        <h3>${escapeHtml(account.displayName || account.organization || 'Needs research')}</h3>
      </div>
      <dl>
        <dt>Category</dt><dd>${escapeHtml(account.category || 'Needs research')}</dd>
        <dt>TikTok</dt><dd>${account.tiktok ? `<a class="text-button" href="${tiktokUrl(account.tiktok)}" target="_blank" rel="noreferrer">${escapeHtml(account.tiktok)}</a>` : 'Not added yet'}</dd>
        <dt>Region</dt><dd>${escapeHtml(account.region || 'Unknown')}</dd>
        <dt>Level</dt><dd>${escapeHtml(account.level || 'Unknown')}</dd>
        <dt>Fit</dt><dd>${Number(account.fitScore || 1)}/5 - ${fitLabel(account)}</dd>
        <dt>Recent post</dt><dd>${escapeHtml(account.recentPost || 'Needs manual post note.')}</dd>
        <dt>Why it matters</dt><dd>${escapeHtml(account.why || 'Needs relationship context.')}</dd>
        <dt>Suggested action</dt><dd>${escapeHtml(suggestedAction(account))}</dd>
        <dt>Last reviewed</dt><dd>${formatDateTime(account.lastReviewed)}</dd>
      </dl>
      <div class="card-actions">
        <a class="text-button" href="${profileUrl(account.handle)}" target="_blank" rel="noreferrer">Open Profile</a>
        ${account.tiktok ? `<a class="text-button" href="${tiktokUrl(account.tiktok)}" target="_blank" rel="noreferrer">Open TikTok</a>` : ''}
        <button class="text-button" data-mark-reviewed="${account.id}">Mark Reviewed</button>
        <button class="text-button" data-add-queue="${account.id}">Add to Queue</button>
        <button class="text-button danger" data-skip="${account.id}">Skip</button>
        <button class="text-button danger" data-dnc="${account.id}">Do Not Contact</button>
      </div>
      <p class="warning">This tool must not perform Instagram actions. Open Profile is for manual review only.</p>
    </div>
  `;

  renderDrafts(account);
}

function draftComments(account) {
  const post = account.recentPost || 'this volleyball moment';
  const org = account.displayName || account.organization || account.handle;
  const category = account.category || '';
  const isCoach = category.includes('coach') || category.includes('director') || category.includes('Recruiting');
  const isTournament = category.includes('Tournament');
  const isCollege = category.includes('College');

  if (isCoach) {
    return [
      `Love seeing coaches celebrate the details here. ${post} is the kind of stuff that builds a program.`,
      `This is why volleyball people notice the little things. Great work by the athletes and staff.`,
      `That kind of buy-in does not happen by accident. Respect to the whole ${org} crew.`,
    ];
  }

  if (isTournament) {
    return [
      `Big tournament energy. You can feel the long-weekend volleyball chaos in the best way.`,
      `Love seeing this many athletes getting after it. These are the weekends families remember.`,
      `The court-to-court energy is real. Huge respect to everyone keeping the day moving.`,
    ];
  }

  if (isCollege) {
    return [
      `That rally had serious college volleyball pace. Love seeing the work behind the point.`,
      `The tempo here is fun to watch. Setter deserves some love for keeping that moving.`,
      `That is the kind of sequence players will want to watch back later.`,
    ];
  }

  return [
    `That ${post} energy is everything. Love seeing the whole squad bought in.`,
    `The bench reaction says it all. This is why club season is chaos in the best way.`,
    `That is the kind of volleyball moment parents talk about the whole ride home.`,
  ];
}

function renderDrafts(account) {
  const drafts = draftComments(account);
  els.commentDrafts.innerHTML = drafts.map((draft, index) => `
    <article class="draft-card">
      <p>Option ${index + 1} - edit before posting manually</p>
      <textarea>${escapeHtml(draft)}</textarea>
      <div class="card-actions">
        <button class="text-button" data-copy-draft="${index}">Copy Draft</button>
      </div>
    </article>
  `).join('');
}

function renderInteractionForm() {
  const options = state.accounts
    .map((account) => `<option value="${account.id}">${escapeHtml(account.handle)} - ${escapeHtml(account.displayName || account.category)}</option>`)
    .join('');
  els.interactionForm.elements.accountId.innerHTML = options || '<option value="">Add accounts first</option>';
  if (state.selectedReviewId) {
    els.interactionForm.elements.accountId.value = state.selectedReviewId;
  }
}

function renderInteractions() {
  const entries = [...state.interactions].slice(0, 30);
  els.interactionList.innerHTML = entries.length ? entries.map((entry) => {
    const account = accountById(entry.accountId);
    return `
      <article class="log-entry">
        <strong>${escapeHtml(entry.action)} - ${escapeHtml(account?.handle || 'Unknown account')}</strong>
        <span>${escapeHtml(entry.outcome || 'Pending')}</span>
        <time>${formatDateTime(entry.createdAt)}</time>
        <p class="body-copy">${escapeHtml(entry.note || 'No notes')}</p>
      </article>
    `;
  }).join('') : empty('Manual interactions will appear here after you log them.');
}

function renderDiscoveryStatus(run) {
  if (!els.discoveryStatus) return;
  const latest = run || state.discoveryRuns?.[0];
  if (!latest) {
    els.discoveryStatus.innerHTML = `
      <div class="status-line warning-line">No discovery run yet. Click Discover 25 Accounts when you want today&apos;s list.</div>
    `;
    return;
  }

  const warnings = latest.warnings || [];
  els.discoveryStatus.innerHTML = `
    <div class="status-line">
      Last run imported ${latest.importedCount || 0} new account${latest.importedCount === 1 ? '' : 's'}
      from ${latest.candidateCount || 0} candidate${latest.candidateCount === 1 ? '' : 's'}.
      ${latest.duplicateCount || 0} duplicate${latest.duplicateCount === 1 ? '' : 's'} skipped.
    </div>
    ${warnings.slice(0, 4).map((warning) => `<div class="status-line warning-line">${escapeHtml(warning)}</div>`).join('')}
  `;
}

function empty(message) {
  return `<div class="empty">${escapeHtml(message)}</div>`;
}

function renderAll() {
  els.pulse.value = state.pulse || '';
  renderMetrics();
  renderPriorityList();
  renderAccountsTable();
  renderQueue();
  renderDailyResults();
  renderReviewSelect();
  renderReviewDesk();
  renderInteractionForm();
  renderInteractions();
  renderDiscoveryStatus();
}

function accountFromForm(form) {
  const data = new FormData(form);
  const handle = normalizeHandle(data.get('handle'));
  return {
    id: uid('acct'),
    handle,
    tiktok: normalizeTikTokHandle(data.get('tiktok')),
    displayName: String(data.get('displayName') || '').trim(),
    category: String(data.get('category') || 'Needs research'),
    region: String(data.get('region') || '').trim(),
    organization: String(data.get('organization') || '').trim(),
    level: String(data.get('level') || 'Unknown'),
    website: String(data.get('website') || '').trim(),
    followers: Number(data.get('followers') || 0),
    recentPost: String(data.get('recentPost') || '').trim(),
    why: String(data.get('why') || '').trim(),
    notes: String(data.get('notes') || '').trim(),
    fitScore: Number(data.get('fitScore') || 3),
    status: 'Needs research',
    doNotContact: false,
    lastReviewed: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function upsertAccount(account) {
  const existing = state.accounts.find((item) => item.handle.toLowerCase() === account.handle.toLowerCase());
  if (existing) {
    Object.assign(existing, {
      ...account,
      id: existing.id,
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString(),
    });
    state.selectedReviewId = existing.id;
    return 'updated';
  }
  state.accounts.unshift(account);
  state.selectedReviewId = account.id;
  return 'added';
}

function starterCandidateToAccount(candidate, index = 0) {
  const [handle, tiktok, displayName, category, region, level] = candidate;
  return {
    id: uid('acct'),
    handle: normalizeHandle(handle),
    tiktok: normalizeTikTokHandle(tiktok),
    displayName,
    category,
    region,
    organization: displayName,
    level,
    website: '',
    followers: 0,
    recentPost: '',
    why: 'Starter candidate for human review. Open the public profile, verify fit, then decide whether to follow manually.',
    notes: 'Static/Vercel-safe starter bank. No Instagram login, scraping, follows, likes, comments, or DMs are automated.',
    fitScore: category === 'Volleyball club account' ? 5 : 4,
    status: 'Discovered',
    doNotContact: false,
    sourceKind: 'starter candidate bank',
    sourceUrl: '',
    sourceQuery: '',
    lastReviewed: '',
    createdAt: new Date(Date.now() + index).toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function dayOffset(length) {
  if (!length) return 0;
  const date = new Date();
  const start = new Date(date.getFullYear(), 0, 0);
  const day = Math.floor((date - start) / 86_400_000);
  return day % length;
}

function accountMatchesDailyFocus(account, regionValue, focusValue) {
  const region = String(regionValue || '').trim().toLowerCase();
  const focus = String(focusValue || '').trim().toLowerCase();
  const haystack = [
    account.handle,
    account.tiktok,
    account.displayName,
    account.category,
    account.region,
    account.organization,
    account.level,
  ].join(' ').toLowerCase();
  return (!region || region === 'usa' || haystack.includes(region)) && (!focus || haystack.includes(focus));
}

function runClientDailyDiscovery(regionValue, focusValue) {
  const pool = clientStarterCandidates.map(starterCandidateToAccount);
  const matchingPool = pool.filter((account) => accountMatchesDailyFocus(account, regionValue, focusValue));
  const sourcePool = matchingPool.length >= 25 ? matchingPool : pool;
  const offset = dayOffset(sourcePool.length);
  const rotated = [...sourcePool.slice(offset), ...sourcePool.slice(0, offset)];
  const queued = [];
  let imported = 0;
  let duplicateCount = 0;

  rotated.forEach((candidate) => {
    if (queued.length >= 25) return;
    const existing = state.accounts.find((account) => account.handle.toLowerCase() === candidate.handle.toLowerCase());

    if (existing) {
      duplicateCount += 1;
      if (!existing.tiktok && candidate.tiktok) {
        existing.tiktok = candidate.tiktok;
        existing.updatedAt = new Date().toISOString();
      }
      if (!isBlocked(existing)) queued.push(existing.id);
      return;
    }

    state.accounts.unshift(candidate);
    queued.push(candidate.id);
    imported += 1;
  });

  state.queue = queued;
  const run = {
    id: uid('run'),
    createdAt: new Date().toISOString(),
    importedCount: imported,
    duplicateCount,
    candidateCount: sourcePool.length,
    sourceCount: 1,
    queryCount: 0,
    region: regionValue || 'USA',
    warnings: [
      'Static Vercel mode used the built-in compliant starter bank. No Instagram actions were automated.',
      'Human approval required before any Instagram action.',
    ],
  };
  state.discoveryRuns = [run, ...(state.discoveryRuns || [])].slice(0, 20);
  saveStateLocalOnly();
  renderAll();
  renderDiscoveryStatus(run);
  return { run, imported };
}

function importHandles() {
  const lines = els.bulkImport.value.split(/\n+/).map((line) => normalizeHandle(line)).filter(Boolean);
  const unique = [...new Set(lines.map((handle) => handle.toLowerCase()))].map((handle) => `@${handle.replace('@', '')}`);
  let added = 0;
  unique.forEach((handle) => {
    const exists = state.accounts.some((account) => account.handle.toLowerCase() === handle.toLowerCase());
    if (!exists) {
      state.accounts.unshift({
        id: uid('acct'),
        handle,
        tiktok: '',
        displayName: '',
        category: 'Needs research',
        region: '',
        organization: '',
        level: 'Unknown',
        website: '',
        followers: 0,
        recentPost: '',
        why: 'Imported from a public handle/URL seed. Needs manual qualification before engagement.',
        notes: '',
        fitScore: 3,
        status: 'Needs research',
        doNotContact: false,
        lastReviewed: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      added += 1;
    }
  });
  saveState();
  renderAll();
  showToast(`Imported ${added} new account${added === 1 ? '' : 's'} for manual research.`);
}

async function runDiscovery() {
  const button = document.getElementById('run-discovery');
  button.disabled = true;
  button.textContent = 'Discovering...';
  els.discoveryStatus.innerHTML = '<div class="status-line">Running compliant discovery. No Instagram login, scraping, or actions are happening.</div>';

  try {
    const response = await fetch('./api/discover', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        seedHandles: els.bulkImport.value,
        sourceUrls: els.sourceUrls.value,
        searchQueries: els.searchQueries.value,
        region: els.discoveryRegion.value,
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || `HTTP ${response.status}`);
    state = {
      ...defaultState,
      ...result.state,
      accounts: Array.isArray(result.state?.accounts) ? result.state.accounts : [],
      interactions: Array.isArray(result.state?.interactions) ? result.state.interactions : [],
      queue: Array.isArray(result.state?.queue) ? result.state.queue : [],
      discoveryRuns: Array.isArray(result.state?.discoveryRuns) ? result.state.discoveryRuns : [],
    };
    saveStateLocalOnly();
    renderAll();
    renderDiscoveryStatus(result.run);
    showToast(`Discovery imported ${result.imported.length} new account${result.imported.length === 1 ? '' : 's'}.`);
  } catch (error) {
    els.discoveryStatus.innerHTML = `<div class="status-line warning-line">Discovery failed: ${escapeHtml(error.message)}</div>`;
    showToast('Discovery failed. Check the status box for details.');
  } finally {
    button.disabled = false;
    button.textContent = 'Run Discovery';
  }
}

async function runDailyDiscovery() {
  const button = document.getElementById('discover-25');
  button.disabled = true;
  button.textContent = 'Finding accounts...';
  els.discoveryStatus.innerHTML = '<div class="status-line">Finding up to 25 public volleyball accounts. No Instagram actions are happening.</div>';

  try {
    const response = await fetch('./api/discover-daily', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        region: els.quickRegion.value,
        focus: els.quickFocus.value,
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || `HTTP ${response.status}`);
    state = {
      ...defaultState,
      ...result.state,
      accounts: Array.isArray(result.state?.accounts) ? result.state.accounts : [],
      interactions: Array.isArray(result.state?.interactions) ? result.state.interactions : [],
      queue: Array.isArray(result.state?.queue) ? result.state.queue : [],
      discoveryRuns: Array.isArray(result.state?.discoveryRuns) ? result.state.discoveryRuns : [],
    };
    saveStateLocalOnly();
    renderAll();
    renderDiscoveryStatus(result.run);
    showToast(`Ready: ${result.imported.length} account${result.imported.length === 1 ? '' : 's'} for manual Instagram review.`);
  } catch (error) {
    backendAvailable = false;
    const result = runClientDailyDiscovery(els.quickRegion.value, els.quickFocus.value);
    els.discoveryStatus.innerHTML += `<div class="status-line warning-line">Backend unavailable, so this Vercel-safe pull used the local candidate bank.</div>`;
    showToast(`Ready: ${state.queue.length} accounts for manual Instagram review.`);
  } finally {
    button.disabled = false;
    button.textContent = 'Discover 25 Accounts';
  }
}

function markAccount(id, status) {
  const account = accountById(id);
  if (!account) return;
  account.status = status;
  account.lastReviewed = new Date().toISOString();
  account.updatedAt = new Date().toISOString();
  if (status === 'Do not contact') account.doNotContact = true;
  if (status === 'Skipped' || status === 'Do not contact') {
    state.queue = state.queue.filter((queuedId) => queuedId !== id);
  }
  saveState();
  renderAll();
  showToast(`${account.handle} marked ${status}.`);
}

function addToQueue(id) {
  if (!state.queue.includes(id)) state.queue.unshift(id);
  state.queue = state.queue.slice(0, 25);
  saveState();
  renderAll();
  showToast('Added to today\'s review queue.');
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(
    () => showToast('Copied. Edit before posting manually.'),
    () => showToast('Copy failed. Select the text manually.'),
  );
}

function buildDailyBrief() {
  const queued = state.queue.map(accountById).filter(Boolean);
  const top = [...state.accounts].filter((account) => !isBlocked(account)).sort(compareForQueue).slice(0, 5);
  const lines = [
    'CourtsideView Daily Volleyball Community Brief',
    '',
    'Human approval required before any Instagram action.',
    '',
    `Community pulse: ${state.pulse || 'Add pulse notes after reviewing public posts.'}`,
    '',
    'Top 5 priority accounts:',
    ...top.map((account, index) => `${index + 1}. ${account.handle} - ${account.category} - Fit ${account.fitScore}/5 - ${account.why || 'Needs context'}`),
    '',
    `Today review queue (${queued.length} accounts):`,
    ...queued.map((account, index) => `${index + 1}. ${account.handle} - ${suggestedAction(account)}`),
    '',
    'Accounts to avoid:',
    ...state.accounts.filter(isBlocked).map((account) => `${account.handle} - ${account.status || account.category}`),
  ];
  copyText(lines.join('\n'));
}

function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `courtsideview-growth-assistant-${todayIso()}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast('Exported local growth database.');
}

function handleClick(event) {
  const reviewId = event.target.closest('[data-review]')?.dataset.review;
  const skipId = event.target.closest('[data-skip]')?.dataset.skip;
  const dncId = event.target.closest('[data-dnc]')?.dataset.dnc;
  const reviewedId = event.target.closest('[data-mark-reviewed]')?.dataset.markReviewed;
  const queueId = event.target.closest('[data-add-queue]')?.dataset.addQueue;
  const copyDraftIndex = event.target.closest('[data-copy-draft]')?.dataset.copyDraft;
  const copyHandle = event.target.closest('[data-copy-handle]')?.dataset.copyHandle;

  if (reviewId) {
    state.selectedReviewId = reviewId;
    saveState();
    setTab('review');
    renderAll();
    return;
  }

  if (skipId) markAccount(skipId, 'Skipped');
  if (dncId) markAccount(dncId, 'Do not contact');
  if (reviewedId) markAccount(reviewedId, 'Reviewed');
  if (queueId) addToQueue(queueId);

  if (copyDraftIndex !== undefined) {
    const draft = document.querySelectorAll('.draft-card textarea')[Number(copyDraftIndex)]?.value || '';
    copyText(draft);
  }

  if (copyHandle) copyText(copyHandle);
}

document.querySelectorAll('.rail-item').forEach((button) => {
  button.addEventListener('click', () => setTab(button.dataset.tab));
});

document.addEventListener('click', handleClick);

els.accountForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const account = accountFromForm(event.currentTarget);
  if (!account.handle) {
    showToast('Add a valid Instagram handle.');
    return;
  }
  const result = upsertAccount(account);
  saveState();
  event.currentTarget.reset();
  renderAll();
  showToast(`Account ${result}: ${account.handle}`);
});

els.pulse.addEventListener('input', () => {
  state.pulse = els.pulse.value;
  saveState();
});

els.accountSearch.addEventListener('input', renderAccountsTable);
els.categoryFilter.addEventListener('change', renderAccountsTable);
els.reviewSelect.addEventListener('change', () => {
  state.selectedReviewId = els.reviewSelect.value;
  saveState();
  renderAll();
});

document.getElementById('import-handles').addEventListener('click', importHandles);
document.getElementById('run-discovery').addEventListener('click', runDiscovery);
document.getElementById('discover-25').addEventListener('click', runDailyDiscovery);
document.getElementById('clear-import').addEventListener('click', () => {
  els.bulkImport.value = '';
  els.sourceUrls.value = '';
  els.searchQueries.value = '';
  els.quickFocus.value = '';
  showToast('Import box cleared.');
});
document.getElementById('build-queue').addEventListener('click', buildQueue);
document.getElementById('rebuild-queue').addEventListener('click', buildQueue);
document.getElementById('clear-queue').addEventListener('click', () => {
  state.queue = [];
  saveState();
  renderAll();
  showToast('Queue cleared.');
});
document.getElementById('refresh-drafts').addEventListener('click', () => {
  const account = accountById(state.selectedReviewId);
  if (account) {
    renderDrafts(account);
    showToast('Drafts refreshed.');
  }
});
document.getElementById('copy-daily-output').addEventListener('click', buildDailyBrief);
document.getElementById('export-json').addEventListener('click', exportJson);

els.interactionForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const accountId = String(data.get('accountId') || '');
  const account = accountById(accountId);
  if (!account) {
    showToast('Select an account first.');
    return;
  }

  const action = String(data.get('action') || 'Reviewed profile');
  const outcome = String(data.get('outcome') || 'Pending');
  const note = String(data.get('note') || '').trim();
  state.interactions.unshift({
    id: uid('log'),
    accountId,
    action,
    outcome,
    note,
    createdAt: new Date().toISOString(),
  });

  account.lastReviewed = new Date().toISOString();
  account.updatedAt = new Date().toISOString();
  if (action === 'Skipped') account.status = 'Skipped';
  else if (action === 'Added to do-not-contact') {
    account.status = 'Do not contact';
    account.doNotContact = true;
  } else if (action.includes('Commented') || action.includes('Followed') || action.includes('Liked')) {
    account.status = 'Engaged';
  } else {
    account.status = 'Reviewed';
  }

  saveState();
  event.currentTarget.reset();
  renderAll();
  showToast(`Logged manual action for ${account.handle}.`);
});

initSelects();
renderSearchLinks();
renderAll();
loadBackendState();

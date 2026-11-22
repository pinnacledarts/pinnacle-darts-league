const SUPABASE_URL = 'https://xcygwejfphziercarakq.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhjeWd3ZWpmcGh6aWVyY2FyYWtxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI4NDQwNDIsImV4cCI6MjA5ODQyMDA0Mn0.9FZ_OlIohNt0c-5cq4YI9pS1I1V2HvrggXtvZIXfr6U';
const sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
(function() {
  var style = document.createElement('style');
  style.textContent = 'main { max-width: 1200px !important; }';
  document.head.appendChild(style);
})();

(function() {
  var style = document.createElement('style');
  style.textContent =
    '#mainNav { display: flex !important; flex-direction: column !important; position: fixed !important; top: 0 !important; bottom: 0 !important; right: 0 !important; left: auto !important; width: 280px !important; max-width: 85vw; height: 100vh; background-color: #111111 !important; box-shadow: -8px 0 24px rgba(0,0,0,0.4); transform: translateX(100%); transition: transform 0.25s ease; z-index: 900 !important; overflow-y: auto; }' +
    '#mainNav.open { transform: translateX(0); }' +
    '#mainNav a, #mainNav .btn-switch, #mainNav .btn-login, #mainNav .btn-logout { border-radius: 10px; margin: 4px 10px !important; border-bottom: none !important; padding: 12px 14px !important; }' +
    '#mainNav a:hover, #mainNav .btn-switch:hover, #mainNav .btn-login:hover, #mainNav .btn-logout:hover { background-color: #1e1e1e !important; }' +
    '#mainNav .btn-username { margin: 4px 10px !important; padding: 10px 14px !important; border-bottom: none !important; }' +
    '#navBackdrop { display: none; position: fixed; inset: 0; background-color: rgba(0,0,0,0.55); z-index: 890; }' +
    '#navBackdrop.open { display: block; }' +
    '#navPanelHeader { display: flex !important; align-items: center; justify-content: space-between; padding: 16px 16px 8px; color: #8a8a8a; font-size: 12px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; }' +
    '#navCloseBtn { background: none; border: none; color: #ffffff; font-size: 1.3em; cursor: pointer; padding: 4px 8px; line-height: 1; }';
  document.head.appendChild(style);
})();
document.addEventListener('DOMContentLoaded', function() {
  var nav = document.getElementById('mainNav');
  if (!nav) { return; }
  document.body.appendChild(nav);
  var backdrop = document.createElement('div');
  backdrop.id = 'navBackdrop';
  document.body.appendChild(backdrop);
  backdrop.addEventListener('click', function() { nav.classList.remove('open'); });
  var panelHeader = document.createElement('div');
  panelHeader.id = 'navPanelHeader';
  panelHeader.innerHTML = '<span>Menu</span>';
  var closeBtn = document.createElement('button');
  closeBtn.id = 'navCloseBtn';
  closeBtn.textContent = '✕';
  closeBtn.onclick = function() { nav.classList.remove('open'); };
  panelHeader.appendChild(closeBtn);
  nav.insertBefore(panelHeader, nav.firstChild);
  var observer = new MutationObserver(function() {
    if (nav.classList.contains('open')) {
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    } else {
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
  observer.observe(nav, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') { nav.classList.remove('open'); }
  });
});
document.addEventListener('DOMContentLoaded', function() {
  var brand = document.querySelector('header .brand');
  if (!brand) { return; }
  var isAcademy;
  if (window.location.pathname.includes('admin')) {
    isAcademy = document.referrer.includes('academy.html');
  } else {
    isAcademy = window.location.pathname.includes('academy');
  }
  var target = isAcademy ? 'academy.html' : 'index.html';
  brand.style.cursor = 'pointer';
  brand.addEventListener('click', function() {
    window.location.href = target;
  });
});
document.addEventListener('DOMContentLoaded', function() {
  var nav = document.getElementById('mainNav');
  if (!nav) { return; }
  if (window.location.pathname.includes('admin')) { return; }
  var playersLink = nav.querySelector('a[href="players.html"]');
  if (playersLink && !nav.querySelector('a[href="rewards.html"]')) {
    var seriesLink = document.createElement('a');
    seriesLink.href = 'rewards.html';
    seriesLink.textContent = 'Super Series';
    playersLink.insertAdjacentElement('afterend', seriesLink);
  }
  if (playersLink && !nav.querySelector('a[href="rules.html"]')) {
    var rulesLink = document.createElement('a');
    rulesLink.href = 'rules.html';
    rulesLink.textContent = 'Rules';
    playersLink.insertAdjacentElement('afterend', rulesLink);
  }
  if (playersLink) {
    if (!nav.querySelector('a[href="shirt-builder.html"]')) {
      var shirtLink = document.createElement('a');
      shirtLink.href = 'shirt-builder.html';
      shirtLink.textContent = 'Shirt Builder';
      playersLink.insertAdjacentElement('afterend', shirtLink);
    }
    if (!nav.querySelector('a[href="merch.html"]')) {
      var merchLink = document.createElement('a');
      merchLink.href = 'merch.html';
      merchLink.textContent = 'Shop';
      var shirtLinkRef = nav.querySelector('a[href="shirt-builder.html"]');
      shirtLinkRef.insertAdjacentElement('afterend', merchLink);
    }
if (!nav.querySelector('a[href="leaderboards.html"]')) {
      var leaderboardsLink = document.createElement('a');
      leaderboardsLink.href = 'leaderboards.html';
      leaderboardsLink.textContent = 'Leaderboards';
      var merchLinkRef = nav.querySelector('a[href="merch.html"]');
      merchLinkRef.insertAdjacentElement('afterend', leaderboardsLink);
    }
    if (!nav.querySelector('a[href="drills.html"]')) {
      var drillsLink = document.createElement('a');
      drillsLink.href = 'drills.html';
      drillsLink.textContent = 'Drills';
      var leaderboardsLinkRef = nav.querySelector('a[href="leaderboards.html"]');
      leaderboardsLinkRef.insertAdjacentElement('afterend', drillsLink);
    }
  } else {
    if (!nav.querySelector('a[href="merch.html"]')) {
      var merchLinkAcademy = document.createElement('a');
      merchLinkAcademy.href = 'merch.html';
      merchLinkAcademy.textContent = 'Shop';
      var leaguesLinkRef = nav.querySelector('a[href="academy-leagues.html"]');
      if (leaguesLinkRef) {
        leaguesLinkRef.insertAdjacentElement('afterend', merchLinkAcademy);
      } else {
        nav.appendChild(merchLinkAcademy);
      }
    }
if (!nav.querySelector('a[href="academy-leaderboards.html"]')) {
      var leaderboardsLinkAcademy = document.createElement('a');
      leaderboardsLinkAcademy.href = 'academy-leaderboards.html';
      leaderboardsLinkAcademy.textContent = 'Leaderboards';
      var merchLinkAcademyRef = nav.querySelector('a[href="merch.html"]');
      if (merchLinkAcademyRef) {
        merchLinkAcademyRef.insertAdjacentElement('afterend', leaderboardsLinkAcademy);
      } else {
        nav.appendChild(leaderboardsLinkAcademy);
      }
    }
    if (!nav.querySelector('a[href="shirt-builder.html"]')) {
      var shirtLinkAcademy = document.createElement('a');
      shirtLinkAcademy.href = 'shirt-builder.html';
      shirtLinkAcademy.textContent = 'Shirt Builder';
      nav.appendChild(shirtLinkAcademy);
    }
    if (!nav.querySelector('a[href="top-up.html"]')) {
      var topUpLinkAcademy = document.createElement('a');
      topUpLinkAcademy.href = 'top-up.html';
      topUpLinkAcademy.textContent = 'Site Credit';
      nav.appendChild(topUpLinkAcademy);
    }
  }
});
document.addEventListener('DOMContentLoaded', function() {
  var linkWrap = document.createElement('p');
  linkWrap.style.cssText = 'text-align:center;margin:20px 0 40px;';
  var link = document.createElement('a');
  link.textContent = '🐛 Report a Bug';
  link.href = '#';
  link.style.cssText = 'color:#555555;font-size:0.9em;text-decoration:none;';
  link.onclick = function(e) { e.preventDefault(); openBugReportModal(); };
  linkWrap.appendChild(link);

  var main = document.querySelector('main');
  if (main) { main.appendChild(linkWrap); } else { document.body.appendChild(linkWrap); }

  var overlay = document.createElement('div');
  overlay.id = 'bugReportOverlay';
  overlay.style.cssText = 'display:none;position:fixed;inset:0;background-color:rgba(0,0,0,0.5);z-index:1000;align-items:center;justify-content:center;padding:20px;';
  overlay.innerHTML =
    '<div style="background-color:#ffffff;border-radius:8px;padding:24px;max-width:400px;width:100%;">' +
    '<h3 style="margin:0 0 16px;">Report a Bug</h3>' +
    '<div id="bugReportSuccess" style="display:none;background:#f0fff0;border:1px solid #cceecc;color:#006600;padding:10px;border-radius:4px;margin-bottom:16px;font-size:0.9em;">Thanks! Your report has been sent.</div>' +
    '<textarea id="bugReportText" rows="5" placeholder="Describe what went wrong..." style="width:100%;padding:10px;border:1px solid #dddddd;border-radius:4px;font-family:Arial, sans-serif;font-size:1em;box-sizing:border-box;"></textarea>' +
    '<div style="margin-top:16px;display:flex;gap:8px;">' +
    '<button onclick="submitBugReport()" style="background-color:#111111;color:#ffffff;border:none;padding:10px 20px;border-radius:4px;cursor:pointer;">Send</button>' +
    '<button onclick="closeBugReportModal()" style="background:none;border:1px solid #dddddd;padding:10px 20px;border-radius:4px;cursor:pointer;">Cancel</button>' +
    '</div></div>';
  document.body.appendChild(overlay);
});

function openBugReportModal() {
  document.getElementById('bugReportOverlay').style.display = 'flex';
  document.getElementById('bugReportSuccess').style.display = 'none';
  document.getElementById('bugReportText').value = '';
}

function closeBugReportModal() {
  document.getElementById('bugReportOverlay').style.display = 'none';
}

async function submitBugReport() {
  var description = document.getElementById('bugReportText').value.trim();
  if (!description) { alert('Please describe the issue before sending.'); return; }

  var reporterId = null;
  var reporterEmail = null;
  const { data: { session } } = await sbClient.auth.getSession();
  if (session) {
    reporterId = session.user.id;
    reporterEmail = session.user.email;
  }

  const { error } = await sbClient.from('bug_reports').insert([{
    reporter_id: reporterId,
    reporter_email: reporterEmail,
    page_url: window.location.href,
    description: description
  }]);

  if (error) {
    alert('Error sending report. Please try again.');
    return;
  }

  document.getElementById('bugReportSuccess').style.display = 'block';
  document.getElementById('bugReportText').value = '';
}
document.addEventListener('DOMContentLoaded', function() {
  var storageKey = 'lastTab_' + window.location.pathname + window.location.search;

  document.addEventListener('click', function(e) {
    var btn = e.target.closest('.tab');
    if (!btn) { return; }
    var onclickAttr = btn.getAttribute('onclick') || '';
    var match = onclickAttr.match(/showTab\(['"]([^'"]+)['"]/);
    if (match) { localStorage.setItem(storageKey, match[1]); }
  });

  var lastTab = localStorage.getItem(storageKey);
  if (!lastTab) { return; }

  var attempts = 0;
  function tryRestoreTab() {
    attempts++;
    var tabBtn = document.querySelector('.tab[onclick*="\'' + lastTab + '\'"]');
    var tabContent = document.getElementById('tab-' + lastTab);
    if (tabBtn && tabContent) {
      document.querySelectorAll('.tab').forEach(function(t) { t.classList.remove('active'); });
      document.querySelectorAll('.tab-content').forEach(function(t) { t.classList.remove('active'); });
      tabBtn.classList.add('active');
      tabContent.classList.add('active');
    } else if (attempts < 50) {
      setTimeout(tryRestoreTab, 100);
    }
  }
  tryRestoreTab();
});
async function checkAuth() {
  const { data: { session } } = await sbClient.auth.getSession();

  const authButtons = document.getElementById('authButtons');
  if (!authButtons) return;

  if (session) {
const { data: profile } = await sbClient
      .from('profiles')
      .select('username, is_admin, access, requested_access, access_status, credit_balance')
      .eq('id', session.user.id)
      .single();

    if (profile && profile.requested_access === 'academy' && profile.access_status !== 'approved' && !window.location.pathname.includes('membership-status.html')) {
      window.location.href = profile.access_status === 'denied' ? 'membership-status.html?status=denied' : 'membership-status.html?status=pending';
      return;
    }

var onlineOnlyPages = ['index.html', 'leagues.html', 'tournaments.html', 'players.html', 'leaderboards.html', 'drills.html', 'leagues-archive.html', 'tournaments-archive.html'];
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    if (profile && profile.access === 'academy' && !profile.is_admin && onlineOnlyPages.indexOf(currentPage) > -1) {
      window.location.href = 'academy.html';
      return;
    }

const username = profile ? profile.username : session.user.email;
    const balance = profile && profile.credit_balance != null ? parseFloat(profile.credit_balance).toFixed(2) : '0.00';
    const balanceHtml = `<a href="top-up.html" class="btn-username" style="text-decoration:none;">£${balance}</a>`;

    authButtons.innerHTML = `
      ${balanceHtml}
      <span class="btn-username">Logged in as ${username}</span>
      <button class="btn-logout" onclick="handleLogout()">Logout</button>
    `;

    if (profile && profile.is_admin) {
      const switchBtn = document.querySelector('.btn-switch');
      if (switchBtn && !document.getElementById('adminHeaderLink')) {
        const adminHeaderLink = document.createElement('a');
        adminHeaderLink.href = 'admin.html';
        adminHeaderLink.id = 'adminHeaderLink';
        adminHeaderLink.className = 'btn-switch';
        adminHeaderLink.textContent = 'Admin';
        switchBtn.insertAdjacentElement('afterend', adminHeaderLink);
      }
    }

  } else {
    authButtons.innerHTML = `
      <a href="login.html" class="btn-login">Login / Register</a>
    `;
  }
}
async function checkAcademyAccess() {
  const { data: { session } } = await sbClient.auth.getSession();
  if (!session) { return false; }

  const { data: profile } = await sbClient.from('profiles').select('access').eq('id', session.user.id).single();
  if (!profile) { return false; }

  return profile.access === 'academy' || profile.access === 'both';
}

async function getAcademyAccessStatus() {
  const { data: { session } } = await sbClient.auth.getSession();
  if (!session) { return { state: 'loggedOut' }; }

  const { data: profile } = await sbClient.from('profiles').select('access, requested_access, access_status').eq('id', session.user.id).single();
  if (!profile) { return { state: 'loggedOut' }; }

  if (profile.access === 'academy' || profile.access === 'both') {
    return { state: 'approved' };
  }

  if ((profile.requested_access === 'academy' || profile.requested_access === 'both') && profile.access_status === 'pending') {
    return { state: 'pending' };
  }

  if ((profile.requested_access === 'academy' || profile.requested_access === 'both') && profile.access_status === 'denied') {
    return { state: 'denied' };
  }

  return { state: 'noRequest' };
}
async function updateSwitchButtonVisibility() {
  const switchBtn = document.getElementById('switchBtn');
  if (!switchBtn) { return; }

  const { data: { session } } = await sbClient.auth.getSession();
  if (!session) { switchBtn.style.display = 'none'; return; }

  const { data: profile } = await sbClient.from('profiles').select('access').eq('id', session.user.id).single();
  const hasAcademyAccess = profile && (profile.access === 'academy' || profile.access === 'both');

  if (window.location.pathname.includes('academy') || window.location.pathname.includes('admin')) {
    switchBtn.style.display = '';
  } else {
    switchBtn.style.display = hasAcademyAccess ? '' : 'none';
  }
}
function saveActiveTab(name) {
  localStorage.setItem('lastTab_' + window.location.pathname + window.location.search, name);
}

function restoreActiveTab() {
  var key = 'lastTab_' + window.location.pathname + window.location.search;
  var lastTab = localStorage.getItem(key);
  if (!lastTab) { return; }
  var tabBtn = document.querySelector('.tab[onclick*="\'' + lastTab + '\'"]');
  var tabContent = document.getElementById('tab-' + lastTab);
  if (!tabBtn || !tabContent) { return; }
  document.querySelectorAll('.tab').forEach(function(t) { t.classList.remove('active'); });
  document.querySelectorAll('.tab-content').forEach(function(t) { t.classList.remove('active'); });
  tabBtn.classList.add('active');
  tabContent.classList.add('active');
}
async function handleLogout() {
  await sbClient.auth.signOut();
  window.location.href = 'index.html';
}

function isPastStartDateTime(dateStr, timeStr) {
  if (!dateStr) return true;
  var dt = new Date(dateStr + 'T' + (timeStr || '00:00'));
  return new Date() >= dt;
}

async function computeTournamentStatus(tournament) {
  var finalResult = await sbClient
    .from('tournament_matches')
    .select('status, bracket_type')
    .eq('tournament_id', tournament.id)
    .eq('stage', 'knockout')
    .eq('round', 'Final');

  var mainFinal = (finalResult.data || []).find(function(m) {
    return (m.bracket_type || 'A') === 'A';
  });

  if (mainFinal && mainFinal.status === 'completed') {
    return 'completed';
  }

  if (isPastStartDateTime(tournament.date, tournament.time)) {
    return 'live';
  }

  return 'upcoming';
}

async function computeLeagueStatus(league) {
  var regularResult = await sbClient
    .from('league_matches')
    .select('status')
    .eq('league_id', league.id)
    .eq('stage', 'regular');

  var regularMatches = regularResult.data || [];
  var regularComplete = regularMatches.length > 0 && regularMatches.every(function(m) {
    return m.status === 'completed';
  });

  var isComplete = false;

  if (league.playoffs) {
    var playoffResult = await sbClient
      .from('league_matches')
      .select('status, round')
      .eq('league_id', league.id)
      .eq('stage', 'playoff')
      .eq('round', 'Final');

    var finalMatch = (playoffResult.data || [])[0];
    isComplete = regularComplete && finalMatch && finalMatch.status === 'completed';
  } else {
    isComplete = regularComplete;
  }

  if (isComplete) {
    return 'completed';
  }

  if (isPastStartDateTime(league.start_date, null)) {
    return 'live';
  }

  return 'upcoming';
}

function getStatusBadgeHtml(status) {
  var labels = { upcoming: 'Upcoming', live: 'Live', completed: 'Completed' };
  return '<span class="badge badge-status-' + status + '">' + (labels[status] || status) + '</span>';
}
async function updatePlayerStats(playerId) {
  var leagueResult = await sbClient.from('league_matches').select('player1_id, player2_id, player1_score, player2_score, status').or('player1_id.eq.' + playerId + ',player2_id.eq.' + playerId).eq('status', 'completed');
  var tournamentResult = await sbClient.from('tournament_matches').select('player1_id, player2_id, player1_score, player2_score, status').or('player1_id.eq.' + playerId + ',player2_id.eq.' + playerId).eq('status', 'completed');

  var allMatches = (leagueResult.data || []).concat(tournamentResult.data || []);
  var matchesPlayed = allMatches.length;
  var wins = 0;

  allMatches.forEach(function(m) {
    if (m.player1_id === playerId && m.player1_score > m.player2_score) { wins++; }
    else if (m.player2_id === playerId && m.player2_score > m.player1_score) { wins++; }
  });

  await sbClient.from('profiles').update({ wins: wins, matches: matchesPlayed }).eq('id', playerId);
}
async function updatePlayerAverage(playerId) {
  var leagueResult = await sbClient.from('league_matches').select('player1_id, player2_id, player1_avg, player2_avg').or('player1_id.eq.' + playerId + ',player2_id.eq.' + playerId);
  var tournamentResult = await sbClient.from('tournament_matches').select('player1_id, player2_id, player1_avg, player2_avg').or('player1_id.eq.' + playerId + ',player2_id.eq.' + playerId);

  var avgs = [];
  (leagueResult.data || []).forEach(function(m) {
    if (m.player1_id === playerId && m.player1_avg != null) { avgs.push(parseFloat(m.player1_avg)); }
    if (m.player2_id === playerId && m.player2_avg != null) { avgs.push(parseFloat(m.player2_avg)); }
  });
  (tournamentResult.data || []).forEach(function(m) {
    if (m.player1_id === playerId && m.player1_avg != null) { avgs.push(parseFloat(m.player1_avg)); }
    if (m.player2_id === playerId && m.player2_avg != null) { avgs.push(parseFloat(m.player2_avg)); }
  });

  if (avgs.length > 0) {
    var mean = avgs.reduce(function(a, b) { return a + b; }, 0) / avgs.length;
    await sbClient.from('profiles').update({ average: mean.toFixed(2) }).eq('id', playerId);
  }
}

/**
 * Burnett Lab — Main JS
 * Theme switcher, navigation, content rendering from data.js
 * All dynamic content is escaped via esc() before DOM insertion.
 */
(function () {
  'use strict';

  // ─── Theme Switcher ──────────────────────────────────────
  const VARIANTS = ['A', 'B', 'C', 'D'];
  const DEFAULT_VARIANT = 'B';

  function getVariant() {
    const p = new URLSearchParams(location.search);
    const v = (p.get('theme') || DEFAULT_VARIANT).toUpperCase();
    return VARIANTS.includes(v) ? v : DEFAULT_VARIANT;
  }

  function applyTheme(v) {
    const link = document.getElementById('theme-css');
    if (link) link.href = 'css/variant-' + v + '.css';
    document.querySelectorAll('.theme-btn').forEach(function(b) {
      b.classList.toggle('active', b.dataset.theme === v);
    });
  }

  function initThemeSwitcher() {
    var sw = document.getElementById('theme-switcher');
    if (!sw) return;
    sw.addEventListener('click', function(e) {
      var btn = e.target.closest('.theme-btn');
      if (!btn) return;
      var v = btn.dataset.theme;
      applyTheme(v);
      var url = new URL(location);
      url.searchParams.set('theme', v);
      history.replaceState(null, '', url);
    });
  }

  // ─── Navigation ──────────────────────────────────────────
  function initNav() {
    var nav = document.querySelector('.site-nav');
    if (!nav) return;
    var ticking = false;
    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(function() { nav.classList.toggle('scrolled', scrollY > 60); ticking = false; });
        ticking = true;
      }
    }
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    var toggle = document.querySelector('.nav-toggle');
    var links = document.querySelector('.nav-links');
    if (!toggle || !links) return;
    toggle.addEventListener('click', function() {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      var spans = toggle.querySelectorAll('span');
      spans[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
      spans[1].style.opacity = open ? '0' : '1';
      spans[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
    });
    links.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.querySelectorAll('span').forEach(function(s) { s.style.transform = ''; s.style.opacity = '1'; });
      });
    });
  }

  // ─── Scroll Reveal ───────────────────────────────────────
  function initReveal() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function(el) { obs.observe(el); });
  }

  // ─── Helpers ─────────────────────────────────────────────
  // All data originates from our own data.js — not user input.
  // esc() provides defense-in-depth by HTML-encoding values.
  function esc(s) {
    var d = document.createElement('div');
    d.textContent = s || '';
    return d.innerHTML;
  }

  function renderAvatar(photo, name, cls) {
    var initials = (name || '').split(' ').map(function(w){ return w[0]; }).join('').slice(0, 2);
    var img = document.createElement('img');
    if (photo) {
      img.src = photo;
      img.alt = name || '';
      img.className = cls;
      img.loading = 'lazy';
      return img.outerHTML;
    }
    var placeholderCls = cls.indexOf('large') >= 0 ? 'avatar-large-placeholder' : 'avatar-placeholder';
    var div = document.createElement('div');
    div.className = placeholderCls;
    div.textContent = initials;
    return div.outerHTML;
  }

  // Safe element builder to avoid raw HTML string concatenation
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function(k) {
        if (k === 'text') node.textContent = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k]; // only used with pre-escaped content
        else if (k === 'style') node.style.cssText = attrs[k];
        else if (k === 'className') node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (children) {
      if (typeof children === 'string') node.innerHTML = children; // pre-escaped
      else if (Array.isArray(children)) children.forEach(function(c) { if (c) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    }
    return node;
  }

  // ─── Page: Home ──────────────────────────────────────────
  function renderHome() {
    var D = LAB_DATA;

    // Mission
    var missionEl = document.getElementById('mission-text');
    if (missionEl) missionEl.textContent = D.mission;

    // Stats
    var statsEl = document.getElementById('stats-row');
    if (statsEl) {
      var totalPubs = D.publications.length;
      var years = new Date().getFullYear() - 2004;
      var teamSize = 1 + D.team.staff.length + D.team.students.length;
      var themeCount = D.themes.length;
      var stats = [
        { num: totalPubs, label: 'Publications' },
        { num: years + '+', label: 'Years of Research' },
        { num: teamSize, label: 'Team Members' },
        { num: themeCount, label: 'Research Themes' }
      ];
      statsEl.textContent = '';
      stats.forEach(function(s) {
        var div = el('div', { className: 'stat' });
        var numDiv = el('div', { className: 'stat-number', text: String(s.num) });
        var labDiv = el('div', { className: 'stat-label', text: s.label });
        div.appendChild(numDiv);
        div.appendChild(labDiv);
        statsEl.appendChild(div);
      });
    }

    // Themes
    var themesEl = document.getElementById('themes-grid');
    if (themesEl) {
      themesEl.textContent = '';
      D.themes.forEach(function(t) {
        var card = el('div', { className: 'theme-card reveal', style: '--theme-color:' + esc(t.color) });
        card.appendChild(el('h3', { text: t.title }));
        card.appendChild(el('p', { text: t.summary }));
        themesEl.appendChild(card);
      });
    }

    // Team preview
    var teamEl = document.getElementById('team-grid');
    if (teamEl) {
      teamEl.textContent = '';
      function addTeamCard(name, creds, role, photo) {
        var card = el('div', { className: 'team-card' });
        card.innerHTML = renderAvatar(photo, name, 'avatar');
        card.appendChild(el('div', { className: 'name', text: name }));
        if (creds) card.appendChild(el('div', { className: 'credentials', text: creds }));
        card.appendChild(el('div', { className: 'role', text: role }));
        teamEl.appendChild(card);
      }
      addTeamCard(D.pi.name, D.pi.credentials, D.pi.role, D.pi.photo);
      D.team.staff.forEach(function(m) { addTeamCard(m.name, '', m.role, m.photo); });
      D.team.students.forEach(function(m) { addTeamCard(m.name, '', m.role, m.photo); });
    }

    // News preview (3 items)
    var newsEl = document.getElementById('news-preview-list');
    if (newsEl && D.news.length) {
      newsEl.textContent = '';
      D.news.slice(0, 3).forEach(function(n) {
        var item = el('div', { className: 'news-item reveal' });
        item.appendChild(el('div', { className: 'news-date', text: n.date }));
        var content = el('div');
        content.appendChild(el('div', { className: 'news-title', text: n.title }));
        content.appendChild(el('div', { className: 'news-excerpt', text: n.excerpt }));
        if (n.url) {
          var link = el('a', { className: 'news-link', href: n.url, target: '_blank', rel: 'noopener', text: 'Read more \u2192' });
          content.appendChild(link);
        }
        item.appendChild(content);
        newsEl.appendChild(item);
      });
    }
  }

  // ─── Page: People ────────────────────────────────────────
  function renderPersonCard(container, person, showEdu, showLinks) {
    var card = el('div', { className: 'person-full' });
    card.innerHTML = renderAvatar(person.photo, person.name, 'avatar-large');
    var info = el('div');
    var nameText = person.name + (person.credentials ? ', ' + person.credentials : '');
    info.appendChild(el('div', { className: 'person-name', text: nameText }));
    var roleText = person.title ? (person.title + ' \u2014 ' + (person.role || '')) : (person.role || person.formerRole || '');
    info.appendChild(el('div', { className: 'person-role', text: roleText }));
    info.appendChild(el('div', { className: 'person-bio', text: person.bio }));

    if (showEdu && person.education) {
      var timeline = el('div', { className: 'edu-timeline mt-2' });
      person.education.forEach(function(e) {
        var row = el('div', { className: 'edu-item' });
        row.appendChild(el('div', { className: 'edu-degree', text: e.degree }));
        row.appendChild(el('div', { className: 'edu-institution', text: e.institution }));
        timeline.appendChild(row);
      });
      info.appendChild(timeline);
    }

    if (showLinks) {
      var links = el('div', { className: 'person-links' });
      if (person.orcid) links.appendChild(el('a', { href: person.orcid, target: '_blank', rel: 'noopener', text: 'ORCID' }));
      if (person.googleScholar) links.appendChild(el('a', { href: person.googleScholar, target: '_blank', rel: 'noopener', text: 'Google Scholar' }));
      if (person.twitter) links.appendChild(el('a', { href: person.twitter, target: '_blank', rel: 'noopener', text: 'Twitter' }));
      if (person.email) links.appendChild(el('a', { href: 'mailto:' + person.email, text: 'Email' }));
      info.appendChild(links);
    }

    if (person.currentPosition) {
      info.appendChild(el('div', { className: 'person-role mt-1', style: 'color:var(--accent-primary)', text: 'Now: ' + person.currentPosition }));
    }

    card.appendChild(info);
    container.appendChild(card);
  }

  function renderPeople() {
    var D = LAB_DATA;

    var piEl = document.getElementById('pi-card');
    if (piEl) { piEl.textContent = ''; renderPersonCard(piEl, D.pi, true, true); }

    var staffEl = document.getElementById('staff-cards');
    if (staffEl) { staffEl.textContent = ''; D.team.staff.forEach(function(m) { renderPersonCard(staffEl, m, false, !!m.email); }); }

    var studEl = document.getElementById('student-cards');
    if (studEl) { studEl.textContent = ''; D.team.students.forEach(function(m) { renderPersonCard(studEl, m, false, false); }); }

    var alumEl = document.getElementById('alumni-cards');
    if (alumEl) { alumEl.textContent = ''; D.team.alumni.forEach(function(m) { renderPersonCard(alumEl, m, false, false); }); }

    var collabEl = document.getElementById('collab-grid');
    if (collabEl) {
      collabEl.textContent = '';
      D.collaborators.forEach(function(c) {
        var card = el('div', { className: 'collab-card' });
        card.appendChild(el('div', { className: 'collab-name', text: c.name + (c.credentials ? ', ' + c.credentials : '') }));
        card.appendChild(el('div', { className: 'collab-affiliation', text: c.affiliation }));
        card.appendChild(el('div', { className: 'collab-area', text: c.area }));
        collabEl.appendChild(card);
      });
    }
  }

  // ─── Page: Publications ──────────────────────────────────
  function renderPublications() {
    var D = LAB_DATA;
    var pubs = D.publications;
    var activeFilter = 'all';

    var themeLabels = {};
    D.themes.forEach(function(t) { themeLabels[t.id] = t.title; });

    function renderList(filter) {
      var filtered = filter === 'all' ? pubs : pubs.filter(function(p) { return p.theme === filter; });
      var countEl = document.getElementById('pub-count');
      if (countEl) countEl.textContent = 'Showing ' + filtered.length + ' of ' + pubs.length + ' publications';

      var listEl = document.getElementById('pub-list');
      if (!listEl) return;
      listEl.textContent = '';
      filtered.forEach(function(p) {
        var li = el('li', { className: 'pub-item' });
        li.appendChild(el('div', { className: 'pub-year', text: String(p.year) }));
        var content = el('div');
        content.appendChild(el('div', { className: 'pub-title', text: p.title }));
        content.appendChild(el('div', { className: 'pub-authors', text: p.authors }));
        var journalDiv = el('div', { className: 'pub-journal', text: p.journal + ' ' });
        if (p.pmid) {
          var pmLink = el('a', { href: 'https://pubmed.ncbi.nlm.nih.gov/' + encodeURIComponent(p.pmid) + '/', target: '_blank', rel: 'noopener', text: 'PubMed' });
          pmLink.className = 'pub-link-inline';
          pmLink.style.cssText = 'font-size:0.75rem;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;color:var(--accent-primary);border:1px solid var(--accent-primary);padding:0.15rem 0.5rem;border-radius:3px;margin-left:0.5rem;';
          journalDiv.appendChild(pmLink);
        }
        if (p.doi) {
          var doiLink = el('a', { href: 'https://doi.org/' + encodeURIComponent(p.doi), target: '_blank', rel: 'noopener', text: 'DOI' });
          doiLink.style.cssText = 'font-size:0.75rem;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;color:var(--accent-primary);border:1px solid var(--accent-primary);padding:0.15rem 0.5rem;border-radius:3px;margin-left:0.35rem;';
          journalDiv.appendChild(doiLink);
        }
        content.appendChild(journalDiv);
        li.appendChild(content);
        listEl.appendChild(li);
      });
    }

    // Filters
    var filtersEl = document.getElementById('pub-filters');
    if (filtersEl) {
      filtersEl.textContent = '';
      var allBtn = el('button', { className: 'pub-filter active', text: 'All' });
      allBtn.dataset.filter = 'all';
      filtersEl.appendChild(allBtn);

      var seen = {};
      pubs.forEach(function(p) {
        if (!seen[p.theme]) {
          seen[p.theme] = true;
          var btn = el('button', { className: 'pub-filter', text: themeLabels[p.theme] || p.theme });
          btn.dataset.filter = p.theme;
          filtersEl.appendChild(btn);
        }
      });

      filtersEl.addEventListener('click', function(e) {
        var btn = e.target.closest('.pub-filter');
        if (!btn) return;
        activeFilter = btn.dataset.filter;
        filtersEl.querySelectorAll('.pub-filter').forEach(function(b) { b.classList.toggle('active', b === btn); });
        renderList(activeFilter);
      });
    }

    renderList('all');

    // Grants
    var grantEl = document.getElementById('grant-list');
    if (grantEl) {
      grantEl.textContent = '';
      D.grants.forEach(function(g) {
        var item = el('div', { className: 'grant-item' });
        item.appendChild(el('div', { className: 'grant-source', text: g.source }));
        item.appendChild(el('div', { className: 'grant-title', text: g.title }));
        var statusText = (g.period ? g.period + ' \u00B7 ' : '') + g.status;
        item.appendChild(el('div', { className: 'grant-status', text: statusText }));
        grantEl.appendChild(item);
      });
    }
  }

  // ─── Page: Opportunities ─────────────────────────────────
  function renderOpportunities() {
    var D = LAB_DATA;
    var opp = D.opportunities;

    var introEl = document.getElementById('opp-intro');
    if (introEl) introEl.textContent = opp.intro;

    var cardsEl = document.getElementById('opp-cards');
    if (cardsEl) {
      cardsEl.textContent = '';
      opp.positions.forEach(function(p) {
        var card = el('div', { className: 'opp-card reveal' });
        card.appendChild(el('h3', { text: p.title }));
        card.appendChild(el('p', { text: p.description }));
        cardsEl.appendChild(card);
      });
      var applyCard = el('div', { className: 'opp-card reveal', style: 'border-color:var(--accent-primary)' });
      applyCard.appendChild(el('h3', { text: 'How to Apply' }));
      applyCard.appendChild(el('p', { text: opp.contact }));
      cardsEl.appendChild(applyCard);
    }
  }

  // ─── Page: News ──────────────────────────────────────────
  function renderNews() {
    var D = LAB_DATA;
    var listEl = document.getElementById('news-full-list');
    if (!listEl) return;
    listEl.textContent = '';
    D.news.forEach(function(n) {
      var item = el('div', { className: 'news-item reveal' });
      item.appendChild(el('div', { className: 'news-date', text: n.date }));
      var content = el('div');
      content.appendChild(el('div', { className: 'news-title', text: n.title }));
      content.appendChild(el('div', { className: 'news-excerpt', text: n.excerpt }));
      if (n.url) {
        content.appendChild(el('a', { className: 'news-link', href: n.url, target: '_blank', rel: 'noopener', text: 'Read more \u2192' }));
      }
      item.appendChild(content);
      listEl.appendChild(item);
    });
  }

  // ─── Init ────────────────────────────────────────────────
  function init() {
    applyTheme(getVariant());
    initThemeSwitcher();
    initNav();
    initMobileMenu();

    var path = location.pathname;
    if (path.indexOf('people.html') >= 0) renderPeople();
    else if (path.indexOf('publications.html') >= 0) renderPublications();
    else if (path.indexOf('opportunities.html') >= 0) renderOpportunities();
    else if (path.indexOf('news.html') >= 0) renderNews();
    else renderHome();

    requestAnimationFrame(function() { initReveal(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

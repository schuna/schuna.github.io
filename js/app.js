/**
 * Schuna Engineering & Project Hub — Apple / Bento Showcase Runtime
 * Compatible with window.SCHUNA_HUB_DATA from js/projects-data.js
 */
(function () {
  'use strict';

  var DATA = window.SCHUNA_HUB_DATA;
  if (!DATA) {
    return;
  }

  var STORAGE_TODOS_KEY = 'schuna-bento-todos-v1';

  var state = {
    category: 'all',
    searchQuery: '',
    completedTodos: loadTodos(),
    inspectedRepo: null,
    inspectorTab: 'details',
    viewportMode: 'desktop',
    commandOpen: false,
    commandQuery: '',
    commandIndex: 0,
    toastTimer: null,
  };

  function loadTodos() {
    try {
      var raw = localStorage.getItem(STORAGE_TODOS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      return {};
    }
  }

  function saveTodos() {
    try {
      localStorage.setItem(STORAGE_TODOS_KEY, JSON.stringify(state.completedTodos));
    } catch (err) {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function findRepo(nameOrId) {
    if (!nameOrId) return null;
    var key = String(nameOrId).toLowerCase();
    for (var i = 0; i < DATA.repositories.length; i++) {
      var repo = DATA.repositories[i];
      if (repo.id.toLowerCase() === key || repo.name.toLowerCase() === key) {
        return repo;
      }
    }
    return null;
  }

  function getImageForCategory(category) {
    switch (category) {
      case 'semiconductor':
        return 'images/showcase-dfe-signal.jpg';
      case 'game-engine':
        return 'images/showcase-game-world.jpg';
      case 'ai-workflow':
        return 'images/showcase-ai-orchestration.jpg';
      case 'sw-learning':
        return 'images/showcase-docker-studio.jpg';
      default:
        return 'images/showcase-editorial-atelier.jpg';
    }
  }

  function getAverageProgress() {
    if (!DATA.repositories.length) return 0;
    var sum = 0;
    for (var i = 0; i < DATA.repositories.length; i++) {
      sum += Number(DATA.repositories[i].progress || 0);
    }
    return Math.round(sum / DATA.repositories.length);
  }

  function getFlattenedTodos() {
    var weights = { high: 0, medium: 1, low: 2 };
    var list = [];
    DATA.repositories.forEach(function (repo) {
      (repo.todos || []).forEach(function (todo) {
        list.push({
          id: todo.id,
          text: todo.text,
          priority: todo.priority,
          done: todo.done,
          repoName: repo.name,
          categoryLabel: repo.categoryLabel,
        });
      });
    });
    list.sort(function (a, b) {
      var wa = weights[a.priority] != null ? weights[a.priority] : 3;
      var wb = weights[b.priority] != null ? weights[b.priority] : 3;
      return wa - wb;
    });
    return list;
  }

  function showToast(message) {
    var toastEl = document.getElementById('toast');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2200);
  }

  function copyToClipboard(text, label) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(label || '클립보드에 복사했습니다.');
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        showToast(label || '클립보드에 복사했습니다.');
      } catch (err) {
        // Ignore fallback failure
      }
      document.body.removeChild(area);
    }
  }

  function attachImageFallbacks(root) {
    var imgs = (root || document).querySelectorAll('img[data-fallback]');
    imgs.forEach(function (img) {
      img.addEventListener('error', function () {
        var fallback = document.createElement('div');
        fallback.className = 'img-fallback';
        fallback.textContent = img.getAttribute('data-fallback') || 'Schuna Showcase';
        if (img.parentNode) {
          img.parentNode.replaceChild(fallback, img);
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Render Core Sections
     -------------------------------------------------------------------------- */

  function renderMetrics() {
    var repoCountEl = document.getElementById('metric-repo-count');
    var avgProgressEl = document.getElementById('metric-avg-progress');
    var heroMetaEl = document.getElementById('hero-meta');
    var githubLinkEl = document.getElementById('hero-github-link');
    var syncNoteEl = document.getElementById('sync-inspected-note');
    var cmdCountEl = document.getElementById('command-count');

    var repoCount = DATA.repositories.length;
    var appCount = DATA.liveWebApps.length;
    var avg = getAverageProgress();

    if (repoCountEl) repoCountEl.textContent = String(repoCount);
    if (avgProgressEl) avgProgressEl.textContent = avg + '%';
    if (heroMetaEl) {
      heroMetaEl.textContent =
        'Schuna Engineering Portfolio · ' +
        repoCount +
        ' Repositories · ' +
        appCount +
        ' Live Web Apps';
    }
    if (githubLinkEl && DATA.profile && DATA.profile.githubUrl) {
      githubLinkEl.href = DATA.profile.githubUrl;
    }
    if (syncNoteEl && DATA.profile && DATA.profile.lastInspected) {
      syncNoteEl.textContent =
        DATA.profile.lastInspected + ' 동기화 기준 · 체크 상태는 브라우저에 저장됩니다.';
    }
    if (cmdCountEl) {
      cmdCountEl.textContent = repoCount + ' Repos · ' + appCount + ' Live Apps';
    }
  }

  function renderLiveApps() {
    var grid = document.getElementById('live-apps-grid');
    if (!grid) return;

    grid.innerHTML = DATA.liveWebApps
      .map(function (app) {
        return (
          '<article class="app-card">' +
          '<div>' +
          '<div class="app-card-meta">' +
          escapeHtml(app.badge) +
          ' · ' +
          escapeHtml(app.repoName) +
          '</div>' +
          '<h3 class="app-card-title">' +
          escapeHtml(app.name) +
          '</h3>' +
          '<p class="app-card-desc">' +
          escapeHtml(app.description) +
          '</p>' +
          '<div class="app-card-tech">' +
          escapeHtml(app.tech) +
          '</div>' +
          '</div>' +
          '<div class="app-card-actions">' +
          '<button type="button" class="btn-card-preview" data-open-repo="' +
          escapeHtml(app.repoName) +
          '" data-open-tab="preview">인라인 프리뷰</button>' +
          '<a href="' +
          escapeHtml(app.url) +
          '" target="_blank" rel="noopener noreferrer" class="link-card-launch">앱 열기 ↗</a>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderCategoryFilters() {
    var bar = document.getElementById('category-filter-bar');
    if (!bar) return;

    bar.innerHTML = DATA.categories
      .map(function (cat) {
        var active = state.category === cat.id;
        return (
          '<button type="button" role="tab" aria-selected="' +
          (active ? 'true' : 'false') +
          '" class="seg-btn' +
          (active ? ' is-active' : '') +
          '" data-category="' +
          escapeHtml(cat.id) +
          '">' +
          escapeHtml(cat.shortName || cat.name) +
          '</button>'
        );
      })
      .join('');
  }

  function renderRepositories() {
    var grid = document.getElementById('repo-grid');
    if (!grid) return;

    var q = state.searchQuery.trim().toLowerCase();
    var filtered = DATA.repositories.filter(function (repo) {
      if (state.category !== 'all' && repo.category !== state.category) return false;
      if (!q) return true;
      var haystack = [
        repo.name,
        repo.title,
        repo.subtitle,
        repo.summary,
        repo.language,
        repo.categoryLabel,
        (repo.techStack || []).join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="empty-state">검색 조건에 일치하는 레포지터리가 없습니다.</div>';
      return;
    }

    grid.innerHTML = filtered
      .map(function (repo) {
        return (
          '<button type="button" class="repo-card" data-open-repo="' +
          escapeHtml(repo.name) +
          '" data-open-tab="details">' +
          '<div>' +
          '<div class="repo-card-top">' +
          '<span>' +
          escapeHtml(repo.categoryLabel) +
          ' · ' +
          escapeHtml(repo.language) +
          '</span>' +
          '<span class="mono-meta">' +
          escapeHtml(repo.lastUpdated) +
          '</span>' +
          '</div>' +
          '<h3 class="repo-card-name">' +
          escapeHtml(repo.name) +
          '</h3>' +
          '<p class="repo-card-summary">' +
          escapeHtml(repo.summary) +
          '</p>' +
          '</div>' +
          '<div class="repo-card-bottom">' +
          '<div class="progress-wrap">' +
          '<div class="progress-track"><div class="progress-fill" style="width:' +
          Number(repo.progress || 0) +
          '%"></div></div>' +
          '<span class="mono-meta">' +
          Number(repo.progress || 0) +
          '%</span>' +
          '</div>' +
          '<span class="text-link-blue">' +
          (repo.liveUrl ? 'Live · 상세 보기' : '상세 보기') +
          '</span>' +
          '</div>' +
          '</button>'
        );
      })
      .join('');
  }

  function renderEcosystem() {
    var container = document.getElementById('ecosystem-tracks');
    if (!container) return;

    container.innerHTML = DATA.ecosystemFlows
      .map(function (flow, idx) {
        var nodesHtml = (flow.nodes || [])
          .map(function (node) {
            return (
              '<button type="button" class="node-btn" data-open-repo="' +
              escapeHtml(node) +
              '" data-open-tab="details">' +
              escapeHtml(node) +
              '</button>'
            );
          })
          .join('');

        return (
          '<div class="track-strip">' +
          '<div>' +
          '<div class="mono-meta">Track 0' +
          (idx + 1) +
          ' · ' +
          escapeHtml(flow.track) +
          '</div>' +
          '<h3 class="track-title">' +
          escapeHtml(flow.badge) +
          '</h3>' +
          '<p class="track-desc">' +
          escapeHtml(flow.summary) +
          '</p>' +
          '</div>' +
          '<div class="track-nodes">' +
          nodesHtml +
          '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderActionCenter() {
    var todoListEl = document.getElementById('todo-list');
    var todoCounterEl = document.getElementById('todo-counter');
    var syncListEl = document.getElementById('sync-list');

    var todos = getFlattenedTodos().slice(0, 8);
    var doneCount = 0;
    todos.forEach(function (t) {
      if (state.completedTodos[t.id] != null ? state.completedTodos[t.id] : t.done) {
        doneCount += 1;
      }
    });

    if (todoCounterEl) {
      todoCounterEl.textContent = doneCount + ' / ' + todos.length + ' 완료';
    }

    if (todoListEl) {
      todoListEl.innerHTML = todos
        .map(function (todo) {
          var checked =
            state.completedTodos[todo.id] != null ? state.completedTodos[todo.id] : todo.done;
          var priorityText =
            todo.priority === 'high' ? '높음' : todo.priority === 'medium' ? '보통' : '낮음';
          return (
            '<label class="todo-row">' +
            '<input type="checkbox" data-todo-id="' +
            escapeHtml(todo.id) +
            '"' +
            (checked ? ' checked' : '') +
            ' />' +
            '<div>' +
            '<div class="todo-meta"><span class="mono-meta">' +
            escapeHtml(todo.repoName) +
            '</span> · 우선순위 ' +
            priorityText +
            '</div>' +
            '<div class="todo-text' +
            (checked ? ' is-done' : '') +
            '">' +
            escapeHtml(todo.text) +
            '</div>' +
            '</div>' +
            '</label>'
          );
        })
        .join('');
    }

    if (syncListEl) {
      syncListEl.innerHTML = (DATA.syncDiagnostics || [])
        .map(function (sync, idx) {
          return (
            '<div class="sync-item">' +
            '<div class="sync-item-top">' +
            '<div>' +
            '<div class="sync-status">' +
            escapeHtml(sync.statusLabel) +
            '</div>' +
            '<div class="sync-title">' +
            escapeHtml(sync.repo) +
            '</div>' +
            '</div>' +
            '<button type="button" class="btn-copy-sm" data-copy-sync="' +
            idx +
            '">명령 복사</button>' +
            '</div>' +
            '<p class="sync-detail">' +
            escapeHtml(sync.detail) +
            '</p>' +
            '</div>'
          );
        })
        .join('');
    }
  }

  function renderFooterLinks() {
    var footerEl = document.getElementById('footer-links');
    if (!footerEl) return;

    var links = [
      '<a href="' +
        escapeHtml(DATA.profile.githubUrl) +
        '" target="_blank" rel="noopener noreferrer">GitHub @' +
        escapeHtml(DATA.profile.username) +
        '</a>',
    ];
    DATA.liveWebApps.forEach(function (app) {
      links.push(
        '<a href="' +
          escapeHtml(app.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(app.repoName) +
          '</a>'
      );
    });
    footerEl.innerHTML = links.join('<span aria-hidden="true">·</span>');
  }

  /* --------------------------------------------------------------------------
     Project Inspector & Live Preview Modal
     -------------------------------------------------------------------------- */

  function openInspector(repo, tab) {
    if (!repo) return;
    state.inspectedRepo = repo;
    state.inspectorTab = repo.liveUrl && tab === 'preview' ? 'preview' : 'details';
    state.viewportMode = 'desktop';

    var backdrop = document.getElementById('inspector-backdrop');
    var metaEl = document.getElementById('inspector-meta');
    var titleEl = document.getElementById('inspector-title');
    var tabsEl = document.getElementById('inspector-tabs');
    var repoLink = document.getElementById('inspector-repo-link');
    var liveLink = document.getElementById('inspector-live-link');
    var footerNote = document.getElementById('inspector-footer-note');

    if (metaEl) {
      metaEl.textContent =
        repo.categoryLabel +
        ' · ' +
        repo.language +
        ' · ' +
        repo.lastUpdated +
        ' · ' +
        (repo.visibility === 'public' ? 'Public' : 'Private');
    }
    if (titleEl) titleEl.textContent = repo.title;
    if (tabsEl) tabsEl.hidden = !repo.liveUrl;
    if (repoLink) repoLink.href = repo.repoUrl;
    if (liveLink) {
      liveLink.hidden = !repo.liveUrl;
      if (repo.liveUrl) liveLink.href = repo.liveUrl;
    }
    if (footerNote) {
      footerNote.textContent = (repo.localLaunch && repo.localLaunch.note) || repo.subtitle;
    }

    renderInspectorDetails(repo);
    syncInspectorTab();

    if (backdrop) backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function renderInspectorDetails(repo) {
    var pane = document.getElementById('inspector-details-pane');
    if (!pane) return;

    var highlightsHtml = (repo.highlights || [])
      .map(function (item, idx) {
        return (
          '<li><span class="mono-meta">0' +
          (idx + 1) +
          '.</span><span>' +
          escapeHtml(item) +
          '</span></li>'
        );
      })
      .join('');

    var todosHtml = '';
    if (repo.todos && repo.todos.length) {
      var rows = repo.todos
        .map(function (todo) {
          var checked =
            state.completedTodos[todo.id] != null ? state.completedTodos[todo.id] : todo.done;
          return (
            '<label class="todo-row">' +
            '<input type="checkbox" data-todo-id="' +
            escapeHtml(todo.id) +
            '"' +
            (checked ? ' checked' : '') +
            ' />' +
            '<span class="todo-text' +
            (checked ? ' is-done' : '') +
            '">' +
            escapeHtml(todo.text) +
            '</span>' +
            '</label>'
          );
        })
        .join('');
      todosHtml =
        '<div class="inspector-box">' +
        '<div class="inspector-subhead">다음 작업 체크리스트</div>' +
        '<div class="todo-list">' +
        rows +
        '</div>' +
        '</div>';
    }

    var cliHtml = '';
    if (repo.localLaunch && repo.localLaunch.command) {
      cliHtml =
        '<div class="inspector-box">' +
        '<div class="card-top-meta">' +
        '<span class="inspector-subhead" style="margin:0">로컬 실행 명령 (' +
        escapeHtml(repo.localLaunch.port) +
        ')</span>' +
        '<button type="button" class="btn-copy-sm" data-copy-cli="true">복사</button>' +
        '</div>' +
        '<pre class="cli-pre">' +
        escapeHtml(repo.localLaunch.command) +
        '</pre>' +
        '</div>';
    }

    pane.innerHTML =
      '<div class="inspector-grid">' +
      '<div class="inspector-col">' +
      '<p class="inspector-summary">' +
      escapeHtml(repo.summary) +
      '</p>' +
      '<div>' +
      '<div class="inspector-subhead">핵심 구현 포인트</div>' +
      '<ul class="highlights-list">' +
      highlightsHtml +
      '</ul>' +
      '</div>' +
      (repo.relationNote
        ? '<div class="inspector-box">' +
          '<div class="inspector-subhead" style="margin:0">생태계 연결 맥락</div>' +
          '<p class="bento-desc-muted">' +
          escapeHtml(repo.relationNote) +
          '</p>' +
          '</div>'
        : '') +
      '</div>' +
      '<div class="inspector-col">' +
      '<div class="inspector-cover">' +
      '<img src="' +
      escapeHtml(getImageForCategory(repo.category)) +
      '" alt="' +
      escapeHtml(repo.name) +
      ' 대표 시각화" referrerpolicy="no-referrer" class="bento-cover-img" data-fallback="' +
      escapeHtml(repo.name) +
      '" />' +
      '</div>' +
      '<div class="inspector-box">' +
      '<div class="card-top-meta"><span class="inspector-subhead" style="margin:0">구현 진척도</span><span class="mono-meta">' +
      Number(repo.progress || 0) +
      '%</span></div>' +
      '<div class="progress-track" style="width:100%"><div class="progress-fill" style="width:' +
      Number(repo.progress || 0) +
      '%"></div></div>' +
      '<div class="todo-meta">' +
      escapeHtml(repo.statusBadge) +
      '</div>' +
      '</div>' +
      '<div class="inspector-box">' +
      '<div class="inspector-subhead" style="margin:0">기술 스택</div>' +
      '<div class="bento-desc-muted">' +
      escapeHtml((repo.techStack || []).join(' · ')) +
      '</div>' +
      '</div>' +
      cliHtml +
      todosHtml +
      '</div>' +
      '</div>';

    attachImageFallbacks(pane);
  }

  function syncInspectorTab() {
    var repo = state.inspectedRepo;
    if (!repo) return;

    var detailsPane = document.getElementById('inspector-details-pane');
    var previewPane = document.getElementById('inspector-preview-pane');
    var iframe = document.getElementById('preview-iframe');
    var urlLabel = document.getElementById('preview-url-label');
    var extLink = document.getElementById('preview-external-link');

    var isPreview = state.inspectorTab === 'preview' && Boolean(repo.liveUrl);

    if (detailsPane) detailsPane.hidden = isPreview;
    if (previewPane) previewPane.hidden = !isPreview;

    document.querySelectorAll('#inspector-tabs .modal-tab').forEach(function (btn) {
      var active = btn.getAttribute('data-tab') === (isPreview ? 'preview' : 'details');
      btn.classList.toggle('is-active', active);
    });

    if (isPreview && iframe) {
      if (iframe.getAttribute('src') !== repo.liveUrl) {
        iframe.setAttribute('src', repo.liveUrl);
      }
      iframe.classList.toggle('is-mobile', state.viewportMode === 'mobile');
      if (urlLabel) urlLabel.textContent = repo.liveUrl;
      if (extLink) extLink.href = repo.liveUrl;
    }

    document.querySelectorAll('.viewport-btn').forEach(function (btn) {
      btn.classList.toggle(
        'is-active',
        btn.getAttribute('data-viewport') === state.viewportMode
      );
    });
  }

  function closeInspector() {
    var backdrop = document.getElementById('inspector-backdrop');
    var iframe = document.getElementById('preview-iframe');
    if (backdrop) backdrop.hidden = true;
    if (iframe) iframe.setAttribute('src', 'about:blank');
    state.inspectedRepo = null;
    if (!state.commandOpen) {
      document.body.style.overflow = '';
    }
  }

  /* --------------------------------------------------------------------------
     Command Palette (Cmd/Ctrl + K)
     -------------------------------------------------------------------------- */

  function getCommandEntries() {
    var q = state.commandQuery.trim().toLowerCase();
    var items = [];

    DATA.liveWebApps.forEach(function (app) {
      items.push({
        group: '라이브 웹앱',
        title: app.name,
        subtitle: app.subtitle,
        meta: '라이브 프리뷰',
        repoName: app.repoName,
        tab: 'preview',
      });
    });

    DATA.repositories.forEach(function (repo) {
      items.push({
        group: '레포지터리',
        title: repo.name,
        subtitle: repo.subtitle,
        meta: repo.categoryLabel + ' · ' + repo.progress + '%',
        repoName: repo.name,
        tab: 'details',
      });
    });

    if (!q) return items;
    return items.filter(function (item) {
      return (
        item.title.toLowerCase().indexOf(q) !== -1 ||
        item.subtitle.toLowerCase().indexOf(q) !== -1 ||
        item.meta.toLowerCase().indexOf(q) !== -1
      );
    });
  }

  function renderCommandResults() {
    var listEl = document.getElementById('command-results');
    if (!listEl) return;

    var entries = getCommandEntries();
    if (state.commandIndex >= entries.length) state.commandIndex = 0;

    if (!entries.length) {
      listEl.innerHTML =
        '<div style="padding:36px 20px;text-align:center;font-size:13px;color:var(--ink-secondary)">일치하는 프로젝트나 웹앱을 찾지 못했습니다.</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < entries.length; i++) {
      var item = entries[i];
      if (i === 0 || entries[i - 1].group !== item.group) {
        html += '<div class="command-group">' + escapeHtml(item.group) + '</div>';
      }
      html +=
        '<button type="button" class="command-item' +
        (i === state.commandIndex ? ' is-selected' : '') +
        '" data-cmd-index="' +
        i +
        '">' +
        '<div style="min-width:0">' +
        '<div class="command-item-title truncate">' +
        escapeHtml(item.title) +
        '</div>' +
        '<div class="command-item-sub truncate">' +
        escapeHtml(item.subtitle) +
        '</div>' +
        '</div>' +
        '<span class="mono-meta" style="flex-shrink:0">' +
        escapeHtml(item.meta) +
        ' ↗</span>' +
        '</button>';
    }
    listEl.innerHTML = html;
  }

  function openCommandPalette() {
    state.commandOpen = true;
    state.commandQuery = '';
    state.commandIndex = 0;

    var backdrop = document.getElementById('command-backdrop');
    var input = document.getElementById('command-input');
    if (input) input.value = '';
    renderCommandResults();
    if (backdrop) backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      if (input) input.focus();
    }, 20);
  }

  function closeCommandPalette() {
    state.commandOpen = false;
    var backdrop = document.getElementById('command-backdrop');
    if (backdrop) backdrop.hidden = true;
    if (!state.inspectedRepo) {
      document.body.style.overflow = '';
    }
  }

  function executeCommandItem(index) {
    var entries = getCommandEntries();
    var chosen = entries[index];
    if (!chosen) return;
    closeCommandPalette();
    var repo = findRepo(chosen.repoName);
    if (repo) openInspector(repo, chosen.tab);
  }

  /* --------------------------------------------------------------------------
     Global Events
     -------------------------------------------------------------------------- */

  function bindEvents() {
    document.addEventListener('click', function (e) {
      var target = e.target;

      var openBtn = target.closest('[data-open-repo]');
      if (openBtn) {
        var repo = findRepo(openBtn.getAttribute('data-open-repo'));
        var tab = openBtn.getAttribute('data-open-tab') || 'details';
        if (repo) openInspector(repo, tab);
        return;
      }

      var catBtn = target.closest('[data-category]');
      if (catBtn) {
        state.category = catBtn.getAttribute('data-category') || 'all';
        renderCategoryFilters();
        renderRepositories();
        return;
      }

      var tabBtn = target.closest('#inspector-tabs .modal-tab');
      if (tabBtn) {
        state.inspectorTab = tabBtn.getAttribute('data-tab') || 'details';
        syncInspectorTab();
        return;
      }

      var vpBtn = target.closest('.viewport-btn');
      if (vpBtn) {
        state.viewportMode = vpBtn.getAttribute('data-viewport') || 'desktop';
        syncInspectorTab();
        return;
      }

      var copySyncBtn = target.closest('[data-copy-sync]');
      if (copySyncBtn) {
        var idx = Number(copySyncBtn.getAttribute('data-copy-sync'));
        var diag = DATA.syncDiagnostics && DATA.syncDiagnostics[idx];
        if (diag && diag.fixCommand) {
          copyToClipboard(diag.fixCommand, '동기화 명령어를 복사했습니다.');
        }
        return;
      }

      var copyCliBtn = target.closest('[data-copy-cli]');
      if (copyCliBtn && state.inspectedRepo && state.inspectedRepo.localLaunch) {
        copyToClipboard(state.inspectedRepo.localLaunch.command, '로컬 실행 명령어를 복사했습니다.');
        return;
      }

      var cmdItem = target.closest('[data-cmd-index]');
      if (cmdItem) {
        executeCommandItem(Number(cmdItem.getAttribute('data-cmd-index')));
      }
    });

    document.addEventListener('change', function (e) {
      var target = e.target;
      if (target && target.matches('input[type="checkbox"][data-todo-id]')) {
        var id = target.getAttribute('data-todo-id');
        state.completedTodos[id] = target.checked;
        saveTodos();
        renderActionCenter();
        if (state.inspectedRepo) {
          renderInspectorDetails(state.inspectedRepo);
        }
      }
    });

    var searchInput = document.getElementById('repo-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.searchQuery = searchInput.value;
        renderRepositories();
      });
    }

    var openCmdBtn = document.getElementById('open-command-btn');
    if (openCmdBtn) openCmdBtn.addEventListener('click', openCommandPalette);

    var closeCmdBtn = document.getElementById('command-close-btn');
    if (closeCmdBtn) closeCmdBtn.addEventListener('click', closeCommandPalette);

    var cmdBackdrop = document.getElementById('command-backdrop');
    if (cmdBackdrop) {
      cmdBackdrop.addEventListener('click', function (e) {
        if (e.target === cmdBackdrop) closeCommandPalette();
      });
    }

    var cmdInput = document.getElementById('command-input');
    if (cmdInput) {
      cmdInput.addEventListener('input', function () {
        state.commandQuery = cmdInput.value;
        state.commandIndex = 0;
        renderCommandResults();
      });
    }

    var closeInspectorBtn = document.getElementById('inspector-close-btn');
    if (closeInspectorBtn) closeInspectorBtn.addEventListener('click', closeInspector);

    var inspectorBackdrop = document.getElementById('inspector-backdrop');
    if (inspectorBackdrop) {
      inspectorBackdrop.addEventListener('click', function (e) {
        if (e.target === inspectorBackdrop) closeInspector();
      });
    }

    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (state.commandOpen) {
          closeCommandPalette();
        } else {
          openCommandPalette();
        }
        return;
      }

      if (e.key === 'Escape') {
        if (state.commandOpen) {
          closeCommandPalette();
        } else if (state.inspectedRepo) {
          closeInspector();
        }
        return;
      }

      if (state.commandOpen) {
        var entries = getCommandEntries();
        if (!entries.length) return;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          state.commandIndex = (state.commandIndex + 1) % entries.length;
          renderCommandResults();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          state.commandIndex = (state.commandIndex - 1 + entries.length) % entries.length;
          renderCommandResults();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          executeCommandItem(state.commandIndex);
        }
      }
    });
  }

  function init() {
    attachImageFallbacks(document);
    renderMetrics();
    renderLiveApps();
    renderCategoryFilters();
    renderRepositories();
    renderEcosystem();
    renderActionCenter();
    renderFooterLinks();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

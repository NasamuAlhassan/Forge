/**
 * Forge — Smart Timetable
 * app.js — Main application logic
 */

// ── ID counter for uniqueness ─────────────────────────────────
let _idCounter = 1000;
function nextId() {
  return ++_idCounter;
}

// ── Screen Navigation ─────────────────────────────────────────
function showScreen(id) {
  const current = document.querySelector('.screen.active');
  const next = document.getElementById(id);
  if (!next || next === current) return;

  if (current) current.classList.remove('active');
  next.classList.add('active');

  updateNavActive(id);
  onScreenEnter(id);
}

function updateNavActive(screenId) {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.screen === screenId);
  });
}

function onScreenEnter(id) {
  switch (id) {
    case 'screen-home':
      renderTodayEvents();
      updateHomeDateLabel();
      break;
    case 'screen-calendar':
      renderCalendar(appState.currentWeekOffset);
      updateCalModeLabel();
      break;
    case 'screen-priorities':
      renderPriorityList();
      break;
    case 'screen-ai-result':
      renderAIVersions();
      break;
    case 'screen-day':
      initDayView(appState.selectedDay !== null ? appState.selectedDay : 3);
      break;
    default:
      break;
  }
}

// ── Home Screen ───────────────────────────────────────────────
function updateHomeDateLabel() {
  const el = document.getElementById('home-date');
  if (el) {
    el.textContent = new Date().toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric'
    });
  }
}

function renderTodayEvents() {
  const container = document.getElementById('today-events');
  if (!container) return;

  const todayDow = (new Date().getDay() + 6) % 7;
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();

  const events = appState.events
    .filter(e => e.dayOfWeek === todayDow && e.type !== 'sleep')
    .sort((a, b) => timeToMinutes(a.start) - timeToMinutes(b.start))
    .slice(0, 5);

  container.innerHTML = '';

  if (events.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:24px;color:var(--text3)">
        <div style="font-size:32px;margin-bottom:8px">📭</div>
        <div style="font-size:14px">No events today</div>
      </div>`;
    return;
  }

  events.forEach(ev => {
    const typeInfo = EVENT_TYPES[ev.type] || EVENT_TYPES.class;
    const evStartMins = timeToMinutes(ev.start);
    const isPast = evStartMins < nowMins;
    const isCurrent = evStartMins <= nowMins && timeToMinutes(ev.end) >= nowMins;

    const el = document.createElement('div');
    el.className = 'today-event-item';
    el.style.opacity = isPast && !isCurrent ? '0.55' : '1';

    el.innerHTML = `
      <div class="event-dot" style="background:${typeInfo.color}"></div>
      <div class="event-info">
        <div class="event-name">${escapeHtml(ev.title)}</div>
        <div class="event-time-small">${escapeHtml(ev.start)} – ${escapeHtml(ev.end)} · ${escapeHtml(ev.location || '')}</div>
      </div>
      <div class="event-type-badge" style="background:${typeInfo.color}22;color:${typeInfo.color}">
        ${isCurrent ? '● Now' : typeInfo.label}
      </div>
    `;

    el.addEventListener('click', () => {
      showScreen('screen-calendar');
      setTimeout(() => openEventModal(ev), 300);
    });

    container.appendChild(el);
  });
}

// ── Priorities ────────────────────────────────────────────────
function renderPriorityList() {
  const container = document.getElementById('priority-list');
  if (!container) return;
  container.innerHTML = '';

  appState.priorities
    .sort((a, b) => b.score - a.score)
    .forEach((subj, idx) => {
      const rankClass = subj.rank === 'high' ? 'rank-high' : subj.rank === 'med' ? 'rank-med' : 'rank-low';
      const item = document.createElement('div');
      item.className = 'priority-item';
      item.dataset.id = subj.id;

      // Slider fill gradient based on score
      const fillColor = subj.rank === 'high' ? '#FF375F' : subj.rank === 'med' ? '#FF9F0A' : '#34C759';

      item.innerHTML = `
        <div class="priority-item-header">
          <div class="drag-handle" draggable="true" title="Drag to reorder">⠿</div>
          <div class="priority-rank ${rankClass}">${idx + 1}</div>
          <div class="priority-name">${escapeHtml(subj.name)}</div>
          <div class="priority-score">${subj.score}</div>
        </div>
        <div class="priority-slider-wrap">
          <input type="range" min="1" max="10" value="${subj.score}"
            class="priority-slider"
            style="background: linear-gradient(to right, ${fillColor} ${subj.score * 10}%, var(--bg2) ${subj.score * 10}%)"
            aria-label="Priority score for ${escapeHtml(subj.name)}" />
        </div>
        ${subj.reason ? `<div class="priority-reason">"${escapeHtml(subj.reason)}"</div>` : ''}
      `;

      // Use addEventListener instead of inline oninput to avoid XSS risk with IDs
      const slider = item.querySelector('.priority-slider');
      if (slider) {
        slider.addEventListener('input', function () {
          updatePriorityScore(subj.id, this.value, this);
        });
      }

      container.appendChild(item);
    });

  initDragSort(container);
}

function updatePriorityScore(id, score, sliderEl) {
  const subj = appState.priorities.find(p => p.id === id);
  if (!subj) return;

  subj.score = parseInt(score);
  subj.rank = score >= 8 ? 'high' : score >= 5 ? 'med' : 'low';

  const fillColor = subj.rank === 'high' ? '#FF375F' : subj.rank === 'med' ? '#FF9F0A' : '#34C759';
  sliderEl.style.background = `linear-gradient(to right, ${fillColor} ${score * 10}%, var(--bg2) ${score * 10}%)`;

  const card = sliderEl.closest('.priority-item');
  if (card) {
    card.querySelector('.priority-score').textContent = score;
    const rankEl = card.querySelector('.priority-rank');
    rankEl.className = `priority-rank rank-${subj.rank}`;
  }
}

function addSubject() {
  const form = document.getElementById('add-subject-form');
  if (form) {
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
  }
}

function cancelAddSubject() {
  const form = document.getElementById('add-subject-form');
  if (form) form.style.display = 'none';
}

function saveNewSubject() {
  const nameEl = document.getElementById('new-subject-name');
  const reasonEl = document.getElementById('new-subject-reason');
  const name = nameEl ? nameEl.value.trim() : '';
  if (!name) { showToast('Please enter a subject name'); return; }

  const newId = nextId();
  appState.priorities.push({
    id: newId,
    name,
    score: 5,
    reason: reasonEl ? reasonEl.value.trim() : '',
    rank: 'med',
  });

  if (nameEl) nameEl.value = '';
  if (reasonEl) reasonEl.value = '';
  cancelAddSubject();
  renderPriorityList();
  showToast(`✅ ${name} added`);
}

// Drag-to-reorder (simple touch-friendly implementation)
function initDragSort(container) {
  let dragged = null;

  container.querySelectorAll('.priority-item').forEach(item => {
    item.setAttribute('draggable', 'true');

    item.addEventListener('dragstart', (e) => {
      dragged = item;
      item.style.opacity = '0.4';
    });

    item.addEventListener('dragend', () => {
      item.style.opacity = '1';
      dragged = null;
    });

    item.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (!dragged || dragged === item) return;
      const rect = item.getBoundingClientRect();
      const midY = rect.top + rect.height / 2;
      if (e.clientY < midY) {
        container.insertBefore(dragged, item);
      } else {
        container.insertBefore(dragged, item.nextSibling);
      }
    });
  });
}

// ── AI Versions ───────────────────────────────────────────────
function renderAIVersions() {
  const container = document.getElementById('ai-versions');
  if (!container) return;
  container.innerHTML = '';

  AI_VERSIONS.forEach(v => {
    const card = document.createElement('div');
    card.className = 'ai-version-card';
    if (appState.selectedAIVersion === v.id) card.classList.add('selected');

    const previewHtml = renderAIPreview(v.preview);

    card.innerHTML = `
      <div class="ai-version-header">
        <span class="ai-version-icon">${v.icon}</span>
        <span class="ai-version-name">${v.name}</span>
        <span class="ai-version-badge ${v.badgeClass}">${v.badge}</span>
      </div>
      <div class="ai-version-body">
        <div class="ai-stats-row">
          <div class="ai-stat">
            <span class="ai-stat-val">${v.studyHours}h</span>
            <span class="ai-stat-lbl">Study</span>
          </div>
          <div class="ai-stat">
            <span class="ai-stat-val">${v.sleepHours}h</span>
            <span class="ai-stat-lbl">Sleep</span>
          </div>
          <div class="ai-stat">
            <span class="ai-stat-val">${v.freeHours}h</span>
            <span class="ai-stat-lbl">Free</span>
          </div>
        </div>
        <div class="ai-rationale">${v.rationale}</div>
        <div class="ai-preview-cal">${previewHtml}</div>
      </div>
      <div class="ai-version-footer">
        <button class="btn-sm-outline" onclick="regenerateAI()">↺ Regenerate</button>
        <button class="btn-sm-blue" style="flex:1;text-align:center" onclick="selectAIVersion('${v.id}')">
          ${appState.selectedAIVersion === v.id ? '✓ Selected' : 'Select This Version'}
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}

function renderAIPreview(previewDays) {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  let html = '';
  previewDays.forEach((dayBlocks, i) => {
    let blocksHtml = dayBlocks.map(b =>
      `<div class="ai-preview-block" style="background:${b.color};height:${Math.max(b.h * 8, 4)}px"></div>`
    ).join('');
    html += `
      <div class="ai-preview-day">
        <div class="ai-preview-day-label">${days[i]}</div>
        ${blocksHtml}
      </div>
    `;
  });
  return html;
}

function selectAIVersion(id) {
  appState.selectedAIVersion = id;
  const version = AI_VERSIONS.find(v => v.id === id);
  showToast(`✅ ${version ? version.name : 'Version'} selected`);
  renderAIVersions();
  setTimeout(() => showScreen('screen-calendar'), 600);
}

function regenerateAI() {
  const loading = document.getElementById('ai-loading');
  const versions = document.getElementById('ai-versions');
  const btn = document.getElementById('regen-btn');

  if (loading) loading.style.display = 'flex';
  if (versions) versions.style.display = 'none';
  if (btn) btn.disabled = true;

  // Simulate AI generation delay
  setTimeout(() => {
    if (loading) loading.style.display = 'none';
    if (versions) versions.style.display = 'flex';
    if (btn) btn.disabled = false;
    renderAIVersions();
    showToast('⚡ New timetables generated!');
  }, 2200);
}

// ── Input Methods ─────────────────────────────────────────────
let recordTimer = null;
let recordSeconds = 0;

function toggleRecord() {
  const btn = document.getElementById('record-btn');
  const lbl = document.getElementById('record-label');

  appState.isRecording = !appState.isRecording;

  if (appState.isRecording) {
    btn.classList.add('recording');
    if (lbl) lbl.textContent = 'Recording… 0s';
    recordSeconds = 0;
    recordTimer = setInterval(() => {
      recordSeconds++;
      if (lbl) lbl.textContent = `Recording… ${recordSeconds}s`;
    }, 1000);
  } else {
    btn.classList.remove('recording');
    clearInterval(recordTimer);
    if (lbl) lbl.textContent = 'Tap to Record';

    if (recordSeconds > 1) {
      // Simulate transcription
      const transcriptEl = document.getElementById('voice-transcript');
      const textEl = document.getElementById('transcript-text');
      const samples = [
        'Add study session Monday 3pm to 5pm for Calculus',
        'Data Structures class Tuesday 9am to 10:30am Room 204',
        'Lunch break every day 1pm to 2pm',
      ];
      if (transcriptEl && textEl) {
        textEl.textContent = samples[Math.floor(Math.random() * samples.length)];
        transcriptEl.style.display = 'block';
      }
      showToast('🎙️ Voice processed successfully!');
    }
  }
}

function handleFileDrop(e) {
  e.preventDefault();
  const file = e.dataTransfer.files[0];
  if (file) showUploadPreview(file.name);
}

function handleFileSelect(e) {
  const file = e.target.files[0];
  if (file) showUploadPreview(file.name);
}

function showUploadPreview(name) {
  const zone = document.getElementById('upload-zone');
  const preview = document.getElementById('upload-preview');
  const fname = document.getElementById('upload-filename');

  if (zone) zone.style.display = 'none';
  if (preview) preview.style.display = 'flex';
  if (fname) fname.textContent = `📎 ${name}`;

  showToast('📄 File ready for AI scan');
}

function clearUpload() {
  const zone = document.getElementById('upload-zone');
  const preview = document.getElementById('upload-preview');
  const fileInput = document.getElementById('file-input');

  if (zone) zone.style.display = 'flex';
  if (preview) preview.style.display = 'none';
  if (fileInput) fileInput.value = '';
}

function toggleAllDay(toggleEl) {
  toggleEl.classList.toggle('toggled');
  const startInput = document.getElementById('ev-start');
  const endInput = document.getElementById('ev-end');
  const allDay = toggleEl.classList.contains('toggled');

  if (startInput) startInput.disabled = allDay;
  if (endInput) endInput.disabled = allDay;
}

function copyToAllWeeks() {
  showToast('📋 Event copied to all matching weeks');
}

function submitManualEvent(e) {
  e.preventDefault();

  const title = document.getElementById('ev-title').value.trim();
  const type = document.getElementById('ev-type').value;
  const dateVal = document.getElementById('ev-date').value;
  const start = document.getElementById('ev-start').value || '09:00';
  const end = document.getElementById('ev-end').value || '10:00';
  const location = document.getElementById('ev-location').value.trim();

  if (!title) return;

  // Determine day of week from date
  let dayOfWeek = 0;
  if (dateVal) {
    const d = new Date(dateVal);
    dayOfWeek = (d.getDay() + 6) % 7; // Mon=0
  }

  const newEvent = {
    id: nextId(),
    title,
    type,
    dayOfWeek,
    start,
    end,
    location,
    recurrence: 'Once',
  };

  appState.events.push(newEvent);
  e.target.reset();

  showToast(`✅ "${title}" added to calendar`);
  setTimeout(() => showScreen('screen-calendar'), 500);
}

// ── Theme ─────────────────────────────────────────────────────
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);
  appState.theme = newTheme;

  // Update all theme icons
  document.querySelectorAll('#theme-icon, #theme-icon-2').forEach(el => {
    el.textContent = newTheme === 'dark' ? '☀️' : '🌙';
  });

  const darkToggle = document.getElementById('dark-toggle');
  if (darkToggle) {
    darkToggle.classList.toggle('toggled', newTheme === 'dark');
  }
}

// ── Accent Color ──────────────────────────────────────────────
function setAccent(color, swatchEl) {
  document.documentElement.style.setProperty('--primary', color);
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
  if (swatchEl) swatchEl.classList.add('active');
  showToast('🎨 Accent color updated');
}

// ── Export ────────────────────────────────────────────────────
function exportData(format) {
  const labels = { pdf: '📄 PDF', xlsx: '📊 XLSX', docx: '📝 Word' };
  showToast(`${labels[format] || format} export prepared`);
}

// ── Toast ─────────────────────────────────────────────────────
let toastTimer = null;

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.classList.add('visible');

  toastTimer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2500);
}

// ── Init ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Set today date labels
  updateHomeDateLabel();

  // Set today's date on manual form
  const evDate = document.getElementById('ev-date');
  if (evDate) {
    evDate.value = new Date().toISOString().split('T')[0];
  }

  // Animate energy bar on load
  setTimeout(() => {
    const bar = document.querySelector('.energy-bar-fill');
    if (bar) bar.style.width = '72%';
  }, 400);

  // Touch swipe for calendar
  let touchStartX = 0;
  document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const calScreen = document.getElementById('screen-calendar');
    if (!calScreen || !calScreen.classList.contains('active')) return;
    if (Math.abs(dx) > 60) {
      if (dx < 0) calNextWeek();
      else calPrevWeek();
    }
  }, { passive: true });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    const active = document.querySelector('.screen.active');
    if (!active) return;

    if (e.key === 'Escape') {
      const modal = document.getElementById('event-modal');
      if (modal && modal.style.display !== 'none') {
        modal.style.display = 'none';
        return;
      }
    }

    if (active.id === 'screen-calendar') {
      if (e.key === 'ArrowLeft') calPrevWeek();
      if (e.key === 'ArrowRight') calNextWeek();
    }

    if (active.id === 'screen-day') {
      if (e.key === 'ArrowLeft') prevDay();
      if (e.key === 'ArrowRight') nextDay();
    }
  });

  console.log('Forge Smart Timetable — initialized ✓');
});

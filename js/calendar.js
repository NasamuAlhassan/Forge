/**
 * Forge — Smart Timetable
 * calendar.js — Calendar rendering & interactions
 */

const DAYS_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAYS_FULL  = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const HOURS_START = 6;   // 6 AM
const HOURS_END   = 24;  // midnight
const SLOT_HEIGHT = 64;  // px per hour

// ── Security helpers ─────────────────────────────────────────
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ── Helpers ──────────────────────────────────────────────────
function timeToMinutes(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function minutesToPx(mins, startHour = HOURS_START) {
  return ((mins - startHour * 60) / 60) * SLOT_HEIGHT;
}

function durationToPx(startTime, endTime) {
  let s = timeToMinutes(startTime);
  let e = timeToMinutes(endTime);
  if (e < s) e += 24 * 60; // overnight
  return ((e - s) / 60) * SLOT_HEIGHT;
}

function getWeekStart(offset = 0) {
  const now = new Date();
  const day = now.getDay(); // 0=Sun
  const diff = (day === 0 ? -6 : 1 - day); // shift to Monday
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff + offset * 7);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function formatDate(date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatFullDate(date) {
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

function isToday(date) {
  const now = new Date();
  return date.getDate() === now.getDate() &&
         date.getMonth() === now.getMonth() &&
         date.getFullYear() === now.getFullYear();
}

// ── Day Selector ─────────────────────────────────────────────
function renderDaySelector(weekStart, activeDayIndex) {
  const container = document.getElementById('day-selector');
  if (!container) return;

  container.innerHTML = '';

  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);

    const btn = document.createElement('button');
    btn.className = 'day-btn';
    if (i === activeDayIndex) btn.classList.add('active');
    if (isToday(d)) btn.classList.add('today');

    btn.setAttribute('aria-label', `${DAYS_FULL[i]}, ${formatDate(d)}`);
    btn.innerHTML = `
      <span class="day-name">${DAYS_SHORT[i]}</span>
      <span class="day-num">${d.getDate()}</span>
    `;

    const idx = i;
    btn.addEventListener('click', () => selectCalDay(idx, weekStart));
    container.appendChild(btn);
  }
}

function selectCalDay(idx, weekStart) {
  appState.selectedDay = idx;

  // Update buttons
  document.querySelectorAll('.day-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === idx);
  });

  // Scroll into view in columns
  const cols = document.querySelectorAll('.cal-col');
  if (cols[idx]) {
    cols[idx].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }

  // Update day view title if visible
  const d = new Date(weekStart);
  d.setDate(weekStart.getDate() + idx);
  updateDayViewFor(d, idx);
}

// ── Calendar Columns ─────────────────────────────────────────
function renderCalendar(offset) {
  const weekStart = getWeekStart(offset);

  // Update week label
  const end = new Date(weekStart);
  end.setDate(weekStart.getDate() + 6);
  const calWeekLabel = document.getElementById('cal-week-label');
  if (calWeekLabel) {
    calWeekLabel.textContent = `${formatDate(weekStart)} – ${formatDate(end)}`;
  }
  const weekLabel = document.getElementById('week-label');
  if (weekLabel) {
    weekLabel.textContent = `Week of ${formatDate(weekStart)}`;
  }

  // Default selected day = today or Monday
  const todayDow = (new Date().getDay() + 6) % 7; // Mon=0
  const isCurWeek = offset === 0;
  if (appState.selectedDay === null) {
    appState.selectedDay = isCurWeek ? todayDow : 0;
  }

  renderDaySelector(weekStart, appState.selectedDay);
  renderTimeLabels();
  renderColumns(weekStart);
  renderCurrentTimeLine();
}

function renderTimeLabels() {
  const container = document.getElementById('time-labels');
  if (!container) return;
  container.innerHTML = '';

  for (let h = HOURS_START; h < HOURS_END; h++) {
    const lbl = document.createElement('div');
    lbl.className = 'time-label';
    lbl.textContent = h === 0 ? '12am' : h < 12 ? `${h}am` : h === 12 ? '12pm' : `${h - 12}pm`;
    container.appendChild(lbl);
  }
}

function renderColumns(weekStart) {
  const container = document.getElementById('cal-columns');
  if (!container) return;
  container.innerHTML = '';

  const totalHours = HOURS_END - HOURS_START;

  for (let i = 0; i < 7; i++) {
    const col = document.createElement('div');
    col.className = 'cal-col';
    col.setAttribute('data-day', i);

    // Background slot lines
    const linesDiv = document.createElement('div');
    linesDiv.className = 'cal-col-lines';
    for (let h = 0; h < totalHours; h++) {
      const slot = document.createElement('div');
      slot.className = 'time-slot';
      linesDiv.appendChild(slot);
    }
    col.appendChild(linesDiv);

    // Events layer
    const eventsLayer = document.createElement('div');
    eventsLayer.className = 'cal-events-layer';

    const dayEvents = appState.events.filter(e => e.dayOfWeek === i);
    dayEvents.forEach(ev => {
      const el = renderCalEvent(ev);
      if (el) eventsLayer.appendChild(el);
    });

    col.appendChild(eventsLayer);
    container.appendChild(col);
  }

  // Scroll to show 7am initially
  const scrollTo = minutesToPx(7 * 60);
  const timeLbls = document.getElementById('time-labels');
  if (timeLbls) timeLbls.scrollTop = scrollTo;
  container.scrollTop = scrollTo;
}

function renderCalEvent(ev) {
  const typeInfo = EVENT_TYPES[ev.type] || EVENT_TYPES.class;

  let topPx = minutesToPx(timeToMinutes(ev.start));
  let heightPx = durationToPx(ev.start, ev.end);

  // Don't render sleep blocks > 4h in calendar (too big visually)
  if (ev.type === 'sleep' && heightPx > 5 * SLOT_HEIGHT) {
    heightPx = 2 * SLOT_HEIGHT;
  }

  if (heightPx < 18) heightPx = 18;

  const el = document.createElement('div');
  el.className = 'cal-event';
  el.style.cssText = `
    top: ${topPx}px;
    height: ${heightPx}px;
    background: ${typeInfo.color};
    opacity: 0.92;
  `;

  el.innerHTML = `
    <div class="cal-event-title">${typeInfo.icon} ${escapeHtml(ev.title)}</div>
    ${heightPx > 30 ? `<div class="cal-event-time">${escapeHtml(ev.start)} – ${escapeHtml(ev.end)}</div>` : ''}
  `;

  el.addEventListener('click', () => openEventModal(ev));
  return el;
}

function renderCurrentTimeLine() {
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  if (nowMins < HOURS_START * 60 || nowMins >= HOURS_END * 60) return;

  const topPx = minutesToPx(nowMins);
  const todayIdx = (now.getDay() + 6) % 7;

  const cols = document.querySelectorAll('.cal-col');
  if (!cols[todayIdx]) return;

  const evLayer = cols[todayIdx].querySelector('.cal-events-layer');
  if (!evLayer) return;

  const line = document.createElement('div');
  line.className = 'current-time-line';
  line.style.top = `${topPx}px`;
  evLayer.appendChild(line);
}

// ── Week Navigation ───────────────────────────────────────────
function calPrevWeek() {
  appState.currentWeekOffset--;
  appState.selectedDay = 0;
  renderCalendar(appState.currentWeekOffset);
  updateCalModeLabel();
}

function calNextWeek() {
  appState.currentWeekOffset++;
  appState.selectedDay = 0;
  renderCalendar(appState.currentWeekOffset);
  updateCalModeLabel();
}

// ── Mode Toggle ───────────────────────────────────────────────
function toggleCalMode() {
  appState.calMode = appState.calMode === 'baseline' ? 'ai' : 'baseline';
  updateCalModeLabel();

  const btn = document.getElementById('cal-toggle-btn');
  if (btn) {
    btn.textContent = appState.calMode === 'ai' ? 'Baseline' : 'AI View';
  }

  // Subtle visual difference for AI mode
  const cols = document.getElementById('cal-columns');
  if (cols) {
    cols.style.opacity = '0.6';
    setTimeout(() => { cols.style.opacity = '1'; cols.style.transition = 'opacity 0.4s'; }, 50);
  }

  showToast(appState.calMode === 'ai' ? '⚡ AI Smart View' : '📅 Baseline Schedule');
}

function updateCalModeLabel() {
  const lbl = document.getElementById('cal-mode-label');
  if (lbl) {
    lbl.textContent = appState.calMode === 'ai' ? 'AI Smart Version' : 'Baseline Schedule';
  }
}

// ── Event Modal ───────────────────────────────────────────────
function openEventModal(ev) {
  const typeInfo = EVENT_TYPES[ev.type] || EVENT_TYPES.class;

  document.getElementById('modal-dot').style.background = typeInfo.color;
  document.getElementById('modal-title').textContent = ev.title;
  document.getElementById('modal-time').textContent = `${ev.start} – ${ev.end}`;
  document.getElementById('modal-location').textContent = ev.location || 'Not specified';
  document.getElementById('modal-type').textContent = `${typeInfo.icon} ${typeInfo.label}`;
  document.getElementById('modal-recur').textContent = ev.recurrence || 'Once';

  document.getElementById('event-modal').style.display = 'flex';
}

function closeEventModal(evt) {
  if (evt && evt.target !== document.getElementById('event-modal')) return;
  document.getElementById('event-modal').style.display = 'none';
}

// ── Day View ──────────────────────────────────────────────────
function renderDayView(dayIdx, weekStart) {
  const d = new Date(weekStart || getWeekStart(appState.currentWeekOffset));
  d.setDate(d.getDate() + dayIdx);

  document.getElementById('day-title').textContent = formatFullDate(d);
  updateDayViewFor(d, dayIdx);
}

function updateDayViewFor(date, dayIdx) {
  const timeline = document.getElementById('timeline');
  if (!timeline) return;

  timeline.innerHTML = '';

  const dayEvents = appState.events
    .filter(e => e.dayOfWeek === dayIdx)
    .sort((a, b) => timeToMinutes(a.start) - timeToMinutes(b.start));

  // Compute stats
  let studyMins = 0, freeMins = 0;
  dayEvents.forEach(e => {
    let s = timeToMinutes(e.start), end = timeToMinutes(e.end);
    if (end < s) end += 24 * 60;
    const dur = end - s;
    if (e.type === 'study') studyMins += dur;
    if (e.type === 'personal') freeMins += dur;
  });

  const studyH = (studyMins / 60).toFixed(1).replace('.0', '');
  const freeH  = (freeMins / 60).toFixed(1).replace('.0', '');

  const svEl = document.getElementById('day-study-hours');
  const fvEl = document.getElementById('day-free-hours');
  const ecEl = document.getElementById('day-events-count');
  if (svEl) svEl.textContent = `${studyH}h`;
  if (fvEl) fvEl.textContent = `${freeH}h`;
  if (ecEl) ecEl.textContent = dayEvents.length;

  dayEvents.forEach(ev => {
    const typeInfo = EVENT_TYPES[ev.type] || EVENT_TYPES.class;
    let s = timeToMinutes(ev.start), end = timeToMinutes(ev.end);
    if (end < s) end += 24 * 60;
    const durationMins = end - s;
    const durationStr = durationMins >= 60
      ? `${Math.floor(durationMins / 60)}h ${durationMins % 60 > 0 ? (durationMins % 60) + 'm' : ''}`.trim()
      : `${durationMins}m`;

    const isAutoInserted = ['meal', 'travel', 'sleep'].includes(ev.type);

    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.innerHTML = `
      <div class="timeline-dot" style="background:${typeInfo.color}">${typeInfo.icon}</div>
      <div class="timeline-content" style="border-left-color:${typeInfo.color}">
        ${isAutoInserted ? `<div class="auto-inserted">Auto-inserted</div>` : ''}
        <div class="timeline-event-name">${escapeHtml(ev.title)}</div>
        <div class="timeline-meta">
          <span class="timeline-meta-item">🕐 ${escapeHtml(ev.start)} – ${escapeHtml(ev.end)}</span>
          <span class="timeline-meta-item">⏱ ${durationStr}</span>
          ${ev.location ? `<span class="timeline-meta-item">📍 ${escapeHtml(ev.location)}</span>` : ''}
        </div>
        <div class="timeline-duration-bar" style="background:${typeInfo.color};width:${Math.min(durationMins / 240 * 100, 100)}%"></div>
      </div>
    `;
    item.querySelector('.timeline-content').addEventListener('click', () => openEventModal(ev));
    timeline.appendChild(item);
  });

  if (dayEvents.length === 0) {
    timeline.innerHTML = `
      <div style="text-align:center;padding:48px 24px;color:var(--text3)">
        <div style="font-size:48px;margin-bottom:12px">📭</div>
        <div style="font-size:16px;font-weight:600">No events scheduled</div>
        <div style="font-size:13px;margin-top:6px">Tap + to add events</div>
      </div>
    `;
  }
}

// Day nav
let _currentDayViewIdx = 0;
let _currentDayViewWeekStart = null;

function initDayView(dayIdx) {
  _currentDayViewIdx = dayIdx;
  _currentDayViewWeekStart = getWeekStart(appState.currentWeekOffset);
  renderDayView(dayIdx, _currentDayViewWeekStart);
}

function prevDay() {
  _currentDayViewIdx--;
  if (_currentDayViewIdx < 0) {
    _currentDayViewIdx = 6;
    _currentDayViewWeekStart = getWeekStart(appState.currentWeekOffset - 1);
  }
  updateDayViewFor(_getDayDate(_currentDayViewIdx), _currentDayViewIdx);
  document.getElementById('day-title').textContent = formatFullDate(_getDayDate(_currentDayViewIdx));
}

function nextDay() {
  _currentDayViewIdx++;
  if (_currentDayViewIdx > 6) {
    _currentDayViewIdx = 0;
    _currentDayViewWeekStart = getWeekStart(appState.currentWeekOffset + 1);
  }
  updateDayViewFor(_getDayDate(_currentDayViewIdx), _currentDayViewIdx);
  document.getElementById('day-title').textContent = formatFullDate(_getDayDate(_currentDayViewIdx));
}

function _getDayDate(idx) {
  const d = new Date(_currentDayViewWeekStart || getWeekStart(appState.currentWeekOffset));
  d.setDate(d.getDate() + idx);
  return d;
}

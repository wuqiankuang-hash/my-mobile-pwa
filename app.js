const STORAGE_NOTES_KEY = "my_explore_pwa_notes_v1";
const STORAGE_THEME_KEY = "my_explore_pwa_theme_v1";

const rootEl = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");
const themeMetaEl = document.querySelector('meta[name="theme-color"]');
const datetimeEl = document.getElementById("live-datetime");
const modeBadgeEl = document.getElementById("mode-badge");
const networkBadgeEl = document.getElementById("network-badge");
const noteFormEl = document.getElementById("note-form");
const noteInputEl = document.getElementById("note-input");
const notesListEl = document.getElementById("notes-list");
const notesEmptyEl = document.getElementById("notes-empty");
const notesCountEl = document.getElementById("notes-count");
const installBtnEl = document.getElementById("install-btn");

let deferredPrompt = null;

function applyTheme(theme) {
  const isLight = theme === "light";
  rootEl.setAttribute("data-theme", isLight ? "light" : "dark");
  themeToggleBtn.textContent = isLight ? "☀️" : "🌙";
  if (themeMetaEl) {
    themeMetaEl.setAttribute("content", isLight ? "#f1f5f9" : "#0f172a");
  }
  localStorage.setItem(STORAGE_THEME_KEY, isLight ? "light" : "dark");
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME_KEY);
  applyTheme(saved === "light" ? "light" : "dark");
  themeToggleBtn.addEventListener("click", () => {
    const current = rootEl.getAttribute("data-theme");
    applyTheme(current === "light" ? "dark" : "light");
  });
}

function updateClock() {
  const now = new Date();
  const formatted = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
  datetimeEl.textContent = formatted;
}

function updateModeBadge() {
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandalone) {
    modeBadgeEl.textContent = "桌面程序模式";
    modeBadgeEl.className = "badge badge-standalone";
  } else {
    modeBadgeEl.textContent = "浏览器模式";
    modeBadgeEl.className = "badge badge-browser";
  }
}

function updateNetworkBadge() {
  if (navigator.onLine) {
    networkBadgeEl.textContent = "在线";
    networkBadgeEl.className = "badge badge-online";
  } else {
    networkBadgeEl.textContent = "离线（缓存运行）";
    networkBadgeEl.className = "badge badge-offline";
  }
}

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_NOTES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(notes));
}

function renderNotes() {
  const notes = loadNotes();
  notesListEl.innerHTML = "";
  notesCountEl.textContent = `${notes.length} 条`;
  notesEmptyEl.classList.toggle("hidden", notes.length > 0);

  notes.forEach((note) => {
    const li = document.createElement("li");
    li.className = "note-item";

    const content = document.createElement("div");
    content.className = "note-content";

    const text = document.createElement("p");
    text.className = "note-text";
    text.textContent = note.text;

    const time = document.createElement("p");
    time.className = "note-time";
    time.textContent = note.createdAt;

    content.appendChild(text);
    content.appendChild(time);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.textContent = "删除";
    delBtn.addEventListener("click", () => {
      const next = loadNotes().filter((item) => item.id !== note.id);
      saveNotes(next);
      renderNotes();
    });

    li.appendChild(content);
    li.appendChild(delBtn);
    notesListEl.appendChild(li);
  });
}

function initNotes() {
  renderNotes();
  noteFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = noteInputEl.value.trim();
    if (!value) return;

    const nowText = new Intl.DateTimeFormat("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());

    const notes = loadNotes();
    notes.unshift({
      id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
      text: value,
      createdAt: nowText,
    });
    saveNotes(notes);
    noteInputEl.value = "";
    renderNotes();
  });
}

function initInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installBtnEl.classList.remove("hidden");
  });

  installBtnEl.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtnEl.classList.add("hidden");
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installBtnEl.classList.add("hidden");
    updateModeBadge();
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

initTheme();
updateClock();
setInterval(updateClock, 1000);
updateModeBadge();
updateNetworkBadge();
window.addEventListener("online", updateNetworkBadge);
window.addEventListener("offline", updateNetworkBadge);
window
  .matchMedia("(display-mode: standalone)")
  .addEventListener("change", updateModeBadge);
initNotes();
initInstallPrompt();
registerServiceWorker();

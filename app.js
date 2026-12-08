(() => {
  "use strict";

  const STORAGE_KEY = "trading-desk-mgmt-v2";
  const PREFS_KEY = "trading-desk-prefs";
  const UNASSIGNED = "__unassigned__";
  const DEFAULT_MONITORS = 0;
  /** Site-wide display standard */
  const DEFAULT_MONITOR_MODEL = "Dell UltraSharp U3225QE";
  const MONITOR_URL =
    "https://www.dell.com/en-us/shop/monitors/apd/dell-ultrasharp-32-4k-thunderbolt-hub-monitor-u3225qe/u3225qe_monitor/-";
  const MONITOR_PACK = 1;
  const FLOOR_PAD = 40;
  /** Existing desk card proportions (portrait) */
  const DESK_W = 92;
  const DESK_H = 148;
  const FLOOR_PACK = 10;
  const GRID = 2;
  const DESK_GAP = 0;
  const CLUSTER_GAP = 0;
  const AISLE_X = 48;
  const AISLE_Y = 48;
  const GROUP_LABELS = ["A", "B", "C", "D", "E", "F", "G", "N", "Bar"];

  const STRINGS = {
    "zh-HK": {
      appTitle: "交易枱管理",
      search: "搜尋",
      searchPlaceholder: "搜尋姓名或電郵",
      addUser: "＋ 用戶",
      addDesk: "＋ 枱",
      addDeskTitle: "新增一張枱（橫向）",
      export: "匯出",
      import: "匯入",
      exportCsv: "個案 CSV",
      exportTitle: "匯出備份",
      importTitle: "匯入備份",
      exportCsvTitle: "匯出個案 CSV",
      themeTitle: "深色／淺色",
      themeDark: "深色模式",
      themeLight: "淺色模式",
      users: "用戶",
      usersHint: "未分配枱嘅用戶可拖去空枱，或喺枱詳情入面分配。",
      legend: "圖例",
      legendOpen: "有未完個案",
      legendEmpty: "空枱",
      legendOccupied: "已有人",
      floorHint: "左鍵按住 1 秒編輯；右鍵按住 2 秒轉動枱（360°）。右上角加減可放大縮細。",
      zoomReset: "重設",
      rotateModeToast: "轉動模式：{label}（移動滑鼠調角度）",
      rotateDoneToast: "已設定角度 {deg}°",

      floorAria: "交易枱平面圖",
      deskCount: "共 {desks} 張枱{groups} · {users} 位用戶",
      groupsSuffix: " · {n} 組",
      barLabel: "Pantry / Bar",
      barEmpty: "吧枱",
      groupBar: "Bar",

      noUsers: "未有用戶。按「＋ 用戶」新增。",
      noEmail: "（無電郵）",
      openCount: "未完 {n}",
      noDesk: "未分配枱",
      emptyFloor: "平面圖係空嘅。按右上「＋ 枱」開始加枱。",
      groupTitle: "組 {g}",
      emptyDesk: "空枱",
      monitors: "顯示器",
      addUserTitle: "新增用戶",
      editUserTitle: "編輯用戶",
      name: "姓名",
      email: "電郵",
      save: "儲存",
      cancel: "取消",
      deskDetails: "枱詳情",
      close: "關閉",
      deskNo: "枱號",
      decrease: "減少",
      increase: "增加",
      user: "用戶",
      unassigned: "未分配",
      selectUser: "— 選擇用戶 —",
      atDesk: "（{label}）",
      atNone: "（未分配）",
      assignMove: "分配／調動",
      editUser: "改姓名／電郵",
      longPressHint: "按住枱面 1 秒進入編輯（顯示器／用戶／個案）",
      editModeToast: "已進入編輯：{label}",
      clearDesk: "清枱",
      loadUser: "載入用戶",
      namePlaceholder: "直接輸入姓名",
      emailPlaceholder: "選填",
      computerGear: "電腦類型",
      computerNone: "未設定",
      computerPc: "PC",
      computerLaptop: "Laptop",
      avGear: "語音裝置（IP Trade）",
      mic: "咪",
      speaker: "喇叭",
      displayGear: "顯示器詳情",
      monitorModel: "螢光幕型號",
      monitorModelPh: "Dell UltraSharp U3225QE",
      monitorSpecNote: "全場標準：Dell UltraSharp U3225QE — 32 吋 4K（3840 × 2160）Thunderbolt Hub，最高 120Hz",
      monitorLink: "Dell 產品頁",
      hdmiPorts: "HDMI Port",
      monitorSummary: "顯示器 ×{n}　型號：{model}　HDMI ×{hdmi}",
      monitorSummaryEmpty: "未填型號；顯示器 ×{n}　HDMI ×{hdmi}",
      savedDesk: "已儲存枱設定",
      cancelledEdit: "已取消，未儲存",
      nameNeededForCase: "請先輸入姓名並儲存，先至可以記個案。",
      cases: "個案",
      addCase: "＋ 個案",
      caseColStatus: "狀態",
      caseColTitle: "標題",
      caseColTime: "時間",
      caseColAction: "操作",
      caseEmptyTitle: "暫無個案紀錄",
      caseEmptyHint: "有用戶之後，可喺呢度登記支援個案。",
      moveLog: "調動紀錄",
      deleteDesk: "刪除此枱",
      addCaseTitle: "新增個案",
      editCaseTitle: "編輯個案",
      caseTitleLabel: "標題",
      caseTitlePlaceholder: "簡短標題",
      whatHappened: "發生咩事",
      whatDone: "做咗咩",
      status: "狀態",
      statusOpen: "未完",
      statusDone: "已完",
      moveUser: "調動用戶",
      confirm: "確認",
      caseNeedUser: "請先分配用戶，先至可以記個案。",
      noCases: "未有個案。按「＋ 個案」快速登記。",
      happened: "發生：",
      handled: "處理：",
      edit: "改",
      markDone: "標為已完",
      markOpen: "標為未完",
      delete: "刪",
      noMoves: "未有調動紀錄。",
      nameRequired: "姓名必填",
      userUpdated: "已更新用戶",
      userAdded: "已新增用戶",
      alreadyHere: "用戶已喺呢張枱",
      swapConfirm: "{a}（{from}）會同 {b}（{to}）對調。確認？",
      swapped: "已對調：{a} ↔ {b}",
      moved: "已調動 {name} 去 {to}",
      cleared: "已清枱",
      needUserFirst: "請先分配用戶",
      titleRequired: "標題必填",
      caseUpdated: "已更新個案",
      caseAdded: "已新增個案",
      jsonDownloaded: "已下載 JSON 備份",
      importConfirm: "匯入會覆蓋而家嘅資料。繼續？",
      imported: "已匯入備份",
      importFail: "匯入失敗：檔案無效",
      csvDownloaded: "已下載個案 CSV",
      noFreeSpot: "搵唔到唔重疊嘅位置",
      deskAdded: "已新增 {label}",
      pickUser: "請選擇用戶",
      clearConfirm: "清枱？用戶會變未分配，個案會跟住用戶。",
      clearBeforeDelete: "請先清枱，先至可以刪枱",
      deleteDeskConfirm: "刪除 {label}？",
      deskDeleted: "已刪枱",
      deleteCaseConfirm: "刪除此個案？",
      caseDeleted: "已刪個案",
      markedDone: "已標為已完",
      markedOpen: "已標為未完",
      backupName: "交易枱備份",
      csvName: "交易枱個案",
      csvHeaders: ["個案時間", "狀態", "標題", "發生咩事", "做咗咩", "用戶姓名", "電郵", "枱號"],
    },
    en: {
      appTitle: "Trading Desk Manager",
      search: "Search",
      searchPlaceholder: "Search name or email",
      addUser: "+ User",
      addDesk: "+ Desk",
      addDeskTitle: "Add a desk (landscape)",
      export: "Export",
      import: "Import",
      exportCsv: "Cases CSV",
      exportTitle: "Export backup",
      importTitle: "Import backup",
      exportCsvTitle: "Export cases CSV",
      themeTitle: "Dark / light",
      themeDark: "Dark mode",
      themeLight: "Light mode",
      users: "Users",
      usersHint: "Drag unassigned users onto empty desks, or assign in desk details.",
      legend: "Legend",
      legendOpen: "Open cases",
      legendEmpty: "Empty desk",
      legendOccupied: "Occupied",
      floorHint: "Hold left 1s to edit; hold right 2s to rotate 360°. Use top-right +/- to zoom.",
      zoomReset: "Reset",
      rotateModeToast: "Rotate mode: {label} (move mouse to angle)",
      rotateDoneToast: "Angle set to {deg}°",

      floorAria: "Trading desk floor plan",
      deskCount: "{desks} desks{groups} · {users} users",
      groupsSuffix: " · {n} groups",
      barLabel: "Pantry / Bar",
      barEmpty: "Bar",
      groupBar: "Bar",

      noUsers: "No users yet. Press “+ User”.",
      noEmail: "(no email)",
      openCount: "Open {n}",
      noDesk: "No desk",
      emptyFloor: "Floor is empty. Press “+ Desk” to add one.",
      groupTitle: "Group {g}",
      emptyDesk: "Empty",
      monitors: "Monitors",
      addUserTitle: "Add user",
      editUserTitle: "Edit user",
      name: "Name",
      email: "Email",
      save: "Save",
      cancel: "Cancel",
      deskDetails: "Desk details",
      close: "Close",
      deskNo: "Desk ID",
      decrease: "Decrease",
      increase: "Increase",
      user: "User",
      unassigned: "Unassigned",
      selectUser: "— Select user —",
      atDesk: "({label})",
      atNone: "(unassigned)",
      assignMove: "Assign / move",
      editUser: "Edit name / email",
      longPressHint: "Hold a desk for 1 second to edit (monitors / user / cases)",
      editModeToast: "Editing: {label}",
      clearDesk: "Clear desk",
      loadUser: "Load user",
      namePlaceholder: "Type name here",
      emailPlaceholder: "Optional",
      computerGear: "Computer",
      computerNone: "Unset",
      computerPc: "PC",
      computerLaptop: "Laptop",
      avGear: "Voice gear (IP Trade)",
      mic: "Mic",
      speaker: "Speaker",
      displayGear: "Display details",
      monitorModel: "Monitor model",
      monitorModelPh: "Dell UltraSharp U3225QE",
      monitorSpecNote: "Site standard: Dell UltraSharp U3225QE — 32-inch 4K (3840 × 2160) Thunderbolt Hub, up to 120Hz",
      monitorLink: "Dell product page",
      hdmiPorts: "HDMI ports",
      monitorSummary: "Monitors ×{n} · Model: {model} · HDMI ×{hdmi}",
      monitorSummaryEmpty: "No model yet · Monitors ×{n} · HDMI ×{hdmi}",
      savedDesk: "Desk settings saved",
      cancelledEdit: "Cancelled — nothing saved",
      nameNeededForCase: "Enter a name and save before logging cases.",
      cases: "Cases",
      addCase: "+ Case",
      caseColStatus: "Status",
      caseColTitle: "Title",
      caseColTime: "Time",
      caseColAction: "Actions",
      caseEmptyTitle: "No cases yet",
      caseEmptyHint: "After a user is set, log support cases here.",
      moveLog: "Move log",
      deleteDesk: "Delete desk",
      addCaseTitle: "Add case",
      editCaseTitle: "Edit case",
      caseTitleLabel: "Title",
      caseTitlePlaceholder: "Short title",
      whatHappened: "What happened",
      whatDone: "What was done",
      status: "Status",
      statusOpen: "Open",
      statusDone: "Done",
      moveUser: "Move user",
      confirm: "Confirm",
      caseNeedUser: "Assign a user before logging cases.",
      noCases: "No cases yet. Press “+ Case”.",
      happened: "Issue:",
      handled: "Action:",
      edit: "Edit",
      markDone: "Mark done",
      markOpen: "Reopen",
      delete: "Del",
      noMoves: "No moves yet.",
      nameRequired: "Name is required",
      userUpdated: "User updated",
      userAdded: "User added",
      alreadyHere: "User is already at this desk",
      swapConfirm: "Swap {a} ({from}) with {b} ({to})?",
      swapped: "Swapped: {a} ↔ {b}",
      moved: "Moved {name} to {to}",
      cleared: "Desk cleared",
      needUserFirst: "Assign a user first",
      titleRequired: "Title is required",
      caseUpdated: "Case updated",
      caseAdded: "Case added",
      jsonDownloaded: "JSON backup downloaded",
      importConfirm: "Import will overwrite current data. Continue?",
      imported: "Backup imported",
      importFail: "Import failed: invalid file",
      csvDownloaded: "Cases CSV downloaded",
      noFreeSpot: "No non-overlapping spot found",
      deskAdded: "Added {label}",
      pickUser: "Please select a user",
      clearConfirm: "Clear desk? User becomes unassigned; cases stay with them.",
      clearBeforeDelete: "Clear the desk before deleting it",
      deleteDeskConfirm: "Delete {label}?",
      deskDeleted: "Desk deleted",
      deleteCaseConfirm: "Delete this case?",
      caseDeleted: "Case deleted",
      markedDone: "Marked done",
      markedOpen: "Reopened",
      backupName: "desk-backup",
      csvName: "desk-cases",
      csvHeaders: ["Time", "Status", "Title", "What happened", "What was done", "Name", "Email", "Desk"],
    },
  };

  let prefs = loadPrefs();

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      const p = raw ? JSON.parse(raw) : {};
      const zoom = Number(p.zoom);
      return {
        lang: p.lang === "en" ? "en" : "zh-HK",
        theme: p.theme === "dark" ? "dark" : "light",
        floorPack: Number(p.floorPack) || 0,
        monitorPack: Number(p.monitorPack) || 0,
        zoom: Number.isFinite(zoom) ? Math.min(2.5, Math.max(0.2, zoom)) : 1,
      };
    } catch {
      return { lang: "zh-HK", theme: "light", floorPack: 0, monitorPack: 0, zoom: 1 };
    }
  }

  function clampZoom(z) {
    return Math.round(Math.min(2.5, Math.max(0.2, z)) * 100) / 100;
  }

  function updateFloorSizer() {
    const sizer = document.getElementById("floorSizer");
    if (!sizer) return;
    const w = parseFloat(el.floor.style.minWidth) || el.floor.scrollWidth || 900;
    const h = parseFloat(el.floor.style.minHeight) || el.floor.scrollHeight || 700;
    sizer.style.width = `${Math.ceil(w * prefs.zoom)}px`;
    sizer.style.height = `${Math.ceil(h * prefs.zoom)}px`;
  }

  function applyZoom() {
    prefs.zoom = clampZoom(prefs.zoom);
    el.floor.style.transform = `scale(${prefs.zoom})`;
    el.floor.style.transformOrigin = "0 0";
    const label = document.getElementById("zoomLabel");
    if (label) label.textContent = `${Math.round(prefs.zoom * 100)}%`;
    updateFloorSizer();
    savePrefs();
  }

  function setZoom(z) {
    prefs.zoom = clampZoom(z);
    applyZoom();
  }

  /** Mark every desk with the site-standard monitor model */
  function applyStandardMonitorModelIfNeeded() {
    if (prefs.monitorPack >= MONITOR_PACK) return;
    for (const d of state.desks) {
      d.monitorModel = DEFAULT_MONITOR_MODEL;
    }
    saveState();
    prefs.monitorPack = MONITOR_PACK;
    savePrefs();
  }

  /** Full floor rebuild from plan; keep monitors / AV / user by matching id or label */
  function reflowDefaultFloorIfNeeded() {
    if (prefs.floorPack >= FLOOR_PACK) return;
    const defaults = createDefaultLayout();
    const byId = new Map(state.desks.map((d) => [d.id, d]));
    const byLabel = new Map(
      state.desks.map((d) => [String(d.label || "").toLowerCase(), d])
    );
    const next = defaults.map((d) => {
      const cur = byId.get(d.id) || byLabel.get(String(d.label || "").toLowerCase());
      if (!cur) return { ...d };
      return {
        ...d,
        monitors: clampMonitors(cur.monitors),
        monitorModel: cur.monitorModel || d.monitorModel || DEFAULT_MONITOR_MODEL,
        hdmiPorts: clampMonitors(cur.hdmiPorts ?? 0),
        mic: Boolean(cur.mic),
        speaker: Boolean(cur.speaker),
        computer: normalizeComputer(cur.computer),
        userId: cur.userId || null,
      };
    });
    const keptIds = new Set(next.map((d) => d.id));
    for (const old of state.desks) {
      if (keptIds.has(old.id)) continue;
      if (old.userId) {
        const u = getUser(old.userId);
        if (u) {
          u.moves.push({
            id: uid("mv"),
            at: nowIso(),
            fromDeskId: old.id,
            toDeskId: null,
            fromLabel: old.label,
            toLabel: UNASSIGNED,
          });
        }
      }
    }
    state.desks = next;
    saveState();
    prefs.floorPack = FLOOR_PACK;
    savePrefs();
  }

  function savePrefs() {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  }

  function t(key, vars) {
    const table = STRINGS[prefs.lang] || STRINGS["zh-HK"];
    let s = table[key] ?? STRINGS["zh-HK"][key] ?? key;
    if (vars && typeof s === "string") {
      for (const [k, v] of Object.entries(vars)) {
        s = s.split(`{${k}}`).join(String(v));
      }
    }
    return s;
  }

  function localeTag() {
    return prefs.lang === "en" ? "en-GB" : "zh-HK";
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", prefs.theme);
    const btn = document.getElementById("btnTheme");
    if (btn) {
      btn.textContent = prefs.theme === "dark" ? "☀" : "☾";
      btn.title = prefs.theme === "dark" ? t("themeLight") : t("themeDark");
    }
  }

  function applyStaticI18n() {
    document.documentElement.lang = prefs.lang === "en" ? "en" : "zh-HK";
    document.title = t("appTitle");
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) node.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (key) node.setAttribute("placeholder", t(key));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((node) => {
      const key = node.getAttribute("data-i18n-title");
      if (key) node.setAttribute("title", t(key));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      const key = node.getAttribute("data-i18n-aria");
      if (key) node.setAttribute("aria-label", t(key));
    });
    const langBtn = document.getElementById("btnLang");
    if (langBtn) langBtn.textContent = prefs.lang === "en" ? "中文" : "EN";
    const monLink = document.getElementById("monitorProductLink");
    if (monLink) monLink.href = MONITOR_URL;
    applyTheme();
  }

  function displaySeatLabel(label) {
    if (!label || label === UNASSIGNED || label === "未分配" || label === "Unassigned") {
      return t("unassigned");
    }
    return label;
  }

  function normalizeComputer(v) {
    return v === "pc" || v === "laptop" ? v : "";
  }

  function iconPc() {
    return `<svg class="gear-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="14" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 18h8M6 21h12M10 14v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="18" y="6" width="3" height="9" rx="0.5" fill="currentColor"/></svg>`;
  }

  function iconLaptop() {
    return `<svg class="gear-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 18h20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7 18l1 2h8l1-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
  }

  function computerGearTag(computer) {
    const type = normalizeComputer(computer);
    if (type === "pc") {
      return `<span class="gear-tag computer-tag on" title="${escapeHtml(t("computerPc"))}">${iconPc()}<span class="gear-tag-label">PC</span></span>`;
    }
    if (type === "laptop") {
      return `<span class="gear-tag computer-tag on" title="${escapeHtml(t("computerLaptop"))}">${iconLaptop()}<span class="gear-tag-label">Laptop</span></span>`;
    }
    return `<span class="gear-tag computer-tag" title="${escapeHtml(t("computerNone"))}">${iconPc()}</span>`;
  }

  function iconUser(occupied) {
    return `<svg class="ico ico-user${occupied ? " on" : ""}" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4" fill="currentColor"/>
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="currentColor"/>
    </svg>`;
  }

  function iconMonitor(active) {
    return `<span class="mon-ico${active ? " on" : ""}" title="">${
      active
        ? `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="5" y="6" width="14" height="8" rx="1" fill="currentColor" opacity="0.35"/><path d="M8 21h8M12 17v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
        : `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/><path d="M8 21h8M12 17v4" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.45"/></svg>`
    }</span>`;
  }

  function renderMonitorIcons(count) {
    const n = Math.max(0, Math.min(20, Number(count) || 0));
    if (n === 0) {
      return `<div class="mon-grid unset" aria-label="${escapeHtml(t("monitors"))} 0">${iconMonitor(false)}${iconMonitor(false)}</div>`;
    }
    let html = `<div class="mon-grid" aria-label="${escapeHtml(t("monitors"))} ${n}">`;
    for (let i = 0; i < n; i++) html += iconMonitor(true);
    html += `</div>`;
    return html;
  }

  /** @typedef {{ id: string, name: string, email: string, cases: Case[], moves: Move[] }} User */
  /** @typedef {{ id: string, title: string, what: string, done: string, status: 'open'|'done', createdAt: string, updatedAt: string }} Case */
  /** @typedef {{ id: string, at: string, fromDeskId: string|null, toDeskId: string|null, fromLabel: string, toLabel: string }} Move */
  /** @typedef {{ id: string, label: string, group: string, x: number, y: number, monitors: number, monitorModel?: string, hdmiPorts?: number, mic?: boolean, speaker?: boolean, computer?: 'pc'|'laptop'|'', userId: string|null, rotation?: number, kind?: 'desk'|'bar', barW?: number, barH?: number, deskW?: number, deskH?: number }} Desk */

  /** @type {{ users: User[], desks: Desk[] }} */
  let state = loadState();

  let selectedDeskId = null;
  let editingCaseId = null;
  let editingUserId = null;
  let pendingMove = null;
  let searchQuery = "";
  const EDIT_PRESS_MS = 1000;
  const ROTATE_PRESS_MS = 2000;
  const ZOOM_STEP = 0.1;

  const el = {
    floor: document.getElementById("floor"),
    userList: document.getElementById("userList"),
    deskCount: document.getElementById("deskCount"),
    searchInput: document.getElementById("searchInput"),
    toast: document.getElementById("toast"),
    importFile: document.getElementById("importFile"),
    dlgUser: document.getElementById("dlgUser"),
    formUser: document.getElementById("formUser"),
    dlgUserTitle: document.getElementById("dlgUserTitle"),
    userName: document.getElementById("userName"),
    userEmail: document.getElementById("userEmail"),
    dlgDesk: document.getElementById("dlgDesk"),
    deskTitle: document.getElementById("deskTitle"),
    deskLabel: document.getElementById("deskLabel"),
    monCount: document.getElementById("monCount"),
    assignSelect: document.getElementById("assignSelect"),
    btnLoadUser: document.getElementById("btnLoadUser"),
    btnUnassign: document.getElementById("btnUnassign"),
    btnAddCase: document.getElementById("btnAddCase"),
    btnDeskSave: document.getElementById("btnDeskSave"),
    btnDeskCancel: document.getElementById("btnDeskCancel"),
    deskUserName: document.getElementById("deskUserName"),
    deskUserEmail: document.getElementById("deskUserEmail"),
    deskMic: document.getElementById("deskMic"),
    deskSpeaker: document.getElementById("deskSpeaker"),
    deskComputerNone: document.getElementById("deskComputerNone"),
    deskComputerPc: document.getElementById("deskComputerPc"),
    deskComputerLaptop: document.getElementById("deskComputerLaptop"),
    monitorModel: document.getElementById("monitorModel"),
    hdmiCount: document.getElementById("hdmiCount"),
    monitorSummary: document.getElementById("monitorSummary"),
    caseList: document.getElementById("caseList"),
    moveList: document.getElementById("moveList"),
    dlgCase: document.getElementById("dlgCase"),
    formCase: document.getElementById("formCase"),
    dlgCaseTitle: document.getElementById("dlgCaseTitle"),
    caseTitle: document.getElementById("caseTitle"),
    caseWhat: document.getElementById("caseWhat"),
    caseDone: document.getElementById("caseDone"),
    caseStatus: document.getElementById("caseStatus"),
    dlgMove: document.getElementById("dlgMove"),
    formMove: document.getElementById("formMove"),
    moveMessage: document.getElementById("moveMessage"),
  };

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function formatTime(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString(localeTag(), {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  }

  function makeDesk(partial) {
    return {
      id: partial.id,
      label: partial.label,
      group: partial.group || "",
      kind: partial.kind || "desk",
      rotation: Number.isFinite(partial.rotation) ? partial.rotation : 0,
      x: partial.x,
      y: partial.y,
      monitors: partial.monitors !== undefined ? clampMonitors(partial.monitors) : DEFAULT_MONITORS,
      monitorModel: String(partial.monitorModel || DEFAULT_MONITOR_MODEL),
      hdmiPorts: partial.hdmiPorts !== undefined ? clampMonitors(partial.hdmiPorts) : 0,
      mic: Boolean(partial.mic),
      speaker: Boolean(partial.speaker),
      computer: normalizeComputer(partial.computer),
      userId: partial.userId || null,
      barW: partial.barW,
      barH: partial.barH,
      deskW: Number.isFinite(partial.deskW) ? partial.deskW : undefined,
      deskH: Number.isFinite(partial.deskH) ? partial.deskH : undefined,
    };
  }

  function pushGrid(desks, { group, labels, ox, oy, cols, rows, cellW, cellH, rotation }) {
    const w = cellW || DESK_W;
    const h = cellH || DESK_H;
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const label = labels[i++];
        if (!label) continue;
        desks.push(
          makeDesk({
            id: `desk_${label}`,
            label,
            group,
            rotation: Number.isFinite(rotation) ? rotation : 0,
            x: ox + c * w,
            y: oy + r * h,
          })
        );
      }
    }
  }

  /**
   * Schematic from floor plan — all desks landscape (90°).
   *
   *                 [==== Pantry / Bar ====]
   *  [C1 C2 C3]  [F4 F5 F6 F7]  [D6 D5 D4]  [F1 G1]
   *              [E4 E3 E2 E1]  [D3 D2 D1]  [F2 G2]
   *                                         [F3 G3]
   *              [B4 B3]        [A1 A2 A3]
   *              [B1 B2]        [A4 A5 A6]
   */
  function createDefaultLayout() {
    /** @type {Desk[]} */
    const desks = [];
    // Landscape footprint: width = DESK_H, height = DESK_W
    const cellW = DESK_H + CLUSTER_GAP;
    const cellH = DESK_W + CLUSTER_GAP;
    const ROT = 90;

    const feW = 4 * cellW;
    const dW = 3 * cellW;
    const blockH = 2 * cellH;

    const feOx = FLOOR_PAD + 3 * cellW + AISLE_X;
    const feOy = FLOOR_PAD + Math.round(cellH * 1.1);
    const dOx = feOx + feW + AISLE_X;
    const dOy = feOy;
    const fgOx = dOx + dW + AISLE_X;
    const fgOy = feOy;
    const bOx = feOx;
    const bOy = feOy + blockH + AISLE_Y;
    const aOx = dOx;
    const aOy = bOy;

    desks.push(
      makeDesk({
        id: "desk_bar",
        label: "Bar",
        group: "Bar",
        kind: "bar",
        x: feOx,
        y: FLOOR_PAD,
        barW: feW + AISLE_X + dW,
        barH: Math.round(cellH * 0.85),
      })
    );

    const land = { cellW, cellH, rotation: ROT };

    pushGrid(desks, {
      group: "F",
      labels: ["F4", "F5", "F6", "F7"],
      ox: feOx,
      oy: feOy,
      cols: 4,
      rows: 1,
      ...land,
    });
    pushGrid(desks, {
      group: "E",
      labels: ["E4", "E3", "E2", "E1"],
      ox: feOx,
      oy: feOy + cellH,
      cols: 4,
      rows: 1,
      ...land,
    });

    pushGrid(desks, {
      group: "D",
      labels: ["D6", "D5", "D4", "D3", "D2", "D1"],
      ox: dOx,
      oy: dOy,
      cols: 3,
      rows: 2,
      ...land,
    });

    pushGrid(desks, {
      group: "F",
      labels: ["F1", "F2", "F3"],
      ox: fgOx,
      oy: fgOy,
      cols: 1,
      rows: 3,
      ...land,
    });
    pushGrid(desks, {
      group: "G",
      labels: ["G1", "G2", "G3"],
      ox: fgOx + cellW,
      oy: fgOy,
      cols: 1,
      rows: 3,
      ...land,
    });

    pushGrid(desks, {
      group: "B",
      labels: ["B4", "B3", "B1", "B2"],
      ox: bOx,
      oy: bOy,
      cols: 2,
      rows: 2,
      ...land,
    });

    pushGrid(desks, {
      group: "A",
      labels: ["A1", "A2", "A3", "A4", "A5", "A6"],
      ox: aOx,
      oy: aOy,
      cols: 3,
      rows: 2,
      ...land,
    });

    pushGrid(desks, {
      group: "C",
      labels: ["C1", "C2", "C3"],
      ox: FLOOR_PAD,
      oy: bOy,
      cols: 1,
      rows: 3,
      ...land,
    });

    return desks;
  }

  function emptyState() {
    return { users: [], desks: createDefaultLayout() };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyState();
      const data = JSON.parse(raw);
      if (!data || !Array.isArray(data.users) || !Array.isArray(data.desks)) return emptyState();
      const normalized = normalizeState(data);
      if (!normalized.desks.length) normalized.desks = createDefaultLayout();
      return normalized;
    } catch {
      return emptyState();
    }
  }

  function normalizeState(data) {
    const users = data.users.map((u) => ({
      id: String(u.id),
      name: String(u.name || "").trim() || "—",
      email: String(u.email || "").trim(),
      cases: Array.isArray(u.cases)
        ? u.cases.map((c) => ({
            id: String(c.id),
            title: String(c.title || ""),
            what: String(c.what || ""),
            done: String(c.done || ""),
            status: c.status === "done" ? "done" : "open",
            createdAt: c.createdAt || nowIso(),
            updatedAt: c.updatedAt || c.createdAt || nowIso(),
          }))
        : [],
      moves: Array.isArray(u.moves)
        ? u.moves.map((m) => ({
            id: String(m.id),
            at: m.at || nowIso(),
            fromDeskId: m.fromDeskId ?? null,
            toDeskId: m.toDeskId ?? null,
            fromLabel: String(m.fromLabel || "—"),
            toLabel: String(m.toLabel || "—"),
          }))
        : [],
    }));

    const userIds = new Set(users.map((u) => u.id));
    const desks = data.desks.map((d) => {
      const label = String(d.label || "枱");
      const kind = d.kind === "bar" ? "bar" : "desk";
      let group = String(d.group || "");
      if (kind === "bar") group = "Bar";
      else if (!GROUP_LABELS.includes(group)) group = inferGroup(label);
      return {
        id: String(d.id),
        label: kind === "bar" ? "Bar" : label,
        group,
        kind,
        rotation: Number.isFinite(d.rotation) ? Number(d.rotation) : 0,
        barW: Number.isFinite(d.barW) ? Number(d.barW) : undefined,
        barH: Number.isFinite(d.barH) ? Number(d.barH) : undefined,
        x: Number.isFinite(d.x) ? d.x : FLOOR_PAD,
        y: Number.isFinite(d.y) ? d.y : FLOOR_PAD,
        monitors: clampMonitors(d.monitors),
        monitorModel: String(d.monitorModel || DEFAULT_MONITOR_MODEL),
        hdmiPorts: clampMonitors(d.hdmiPorts ?? 0),
        mic: Boolean(d.mic),
        speaker: Boolean(d.speaker),
        computer: normalizeComputer(d.computer),
        userId: d.userId && userIds.has(d.userId) ? d.userId : null,
        deskW: Number.isFinite(d.deskW) ? Number(d.deskW) : undefined,
        deskH: Number.isFinite(d.deskH) ? Number(d.deskH) : undefined,
      };
    });

    return { users, desks };
  }

  function inferGroup(label) {
    const m = String(label).match(/^[A-GNa-gn甲乙丙丁戊]/);
    if (!m) return "";
    const g = m[0].toUpperCase();
    const map = { 甲: "A", 乙: "B", 丙: "C", 丁: "D", 戊: "E" };
    return map[g] || g;
  }

  function isLandscapeOrientation(rot) {
    const d = normDeg(rot || 0);
    return (d >= 45 && d < 135) || (d >= 225 && d < 315);
  }

  /** CSS / collision residual after landscape layout absorbs 90°/270° */
  function visualRotation(rot) {
    const d = normDeg(rot || 0);
    if (d >= 45 && d < 135) return d - 90;
    if (d >= 225 && d < 315) return d - 270;
    return d > 180 ? d - 360 : d;
  }

  function deskSize(desk) {
    if (desk && desk.kind === "bar") {
      const w = Number.isFinite(desk.barW) ? desk.barW : DESK_W * 4;
      const h = Number.isFinite(desk.barH) ? desk.barH : Math.round(DESK_H * 0.72);
      return { w, h };
    }
    if (Number.isFinite(desk?.deskW) && Number.isFinite(desk?.deskH)) {
      return { w: desk.deskW, h: desk.deskH };
    }
    if (isLandscapeOrientation(desk?.rotation)) {
      return { w: DESK_H, h: DESK_W };
    }
    return { w: DESK_W, h: DESK_H };
  }

  function clampMonitors(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return DEFAULT_MONITORS;
    return Math.max(0, Math.min(20, Math.round(v)));
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      el.toast.hidden = true;
    }, 2200);
  }

  function getUser(id) {
    return state.users.find((u) => u.id === id) || null;
  }

  function getDesk(id) {
    return state.desks.find((d) => d.id === id) || null;
  }

  function deskOfUser(userId) {
    return state.desks.find((d) => d.userId === userId) || null;
  }

  function openCaseCount(user) {
    return user ? user.cases.filter((c) => c.status === "open").length : 0;
  }

  function matchesSearch(user) {
    if (!searchQuery) return true;
    if (!user) return false;
    const q = searchQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(q) ||
      (user.email && user.email.toLowerCase().includes(q))
    );
  }

  function nextDeskLabel() {
    const used = new Set(state.desks.map((d) => String(d.label)));
    for (let i = 1; i <= 300; i++) {
      const label = `N${i}`;
      if (!used.has(label)) return label;
    }
    return `N${Date.now()}`;
  }

  function newDeskTemplate(partial = {}) {
    return {
      kind: "desk",
      rotation: 90,
      ...partial,
    };
  }

  function aabbForDeskAt(desk, x, y) {
    const { w, h } = deskSize(desk);
    const rot = (visualRotation(desk && desk.rotation) * Math.PI) / 180;
    if (!rot) {
      return { left: x, top: y, right: x + w, bottom: y + h };
    }
    const cx = x + w / 2;
    const cy = y + h / 2;
    const cos = Math.cos(rot);
    const sin = Math.sin(rot);
    const pts = [
      [-w / 2, -h / 2],
      [w / 2, -h / 2],
      [w / 2, h / 2],
      [-w / 2, h / 2],
    ].map(([dx, dy]) => [cx + dx * cos - dy * sin, cy + dx * sin + dy * cos]);
    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;
    for (const [px, py] of pts) {
      left = Math.min(left, px);
      top = Math.min(top, py);
      right = Math.max(right, px);
      bottom = Math.max(bottom, py);
    }
    return { left, top, right, bottom };
  }

  function deskAabb(desk) {
    return aabbForDeskAt(desk, desk.x, desk.y);
  }

  /** No overlap; edge-touching OK */
  function rectsOverlap(a, b, gap = DESK_GAP) {
    return !(
      a.right + gap <= b.left ||
      b.right + gap <= a.left ||
      a.bottom + gap <= b.top ||
      b.bottom + gap <= a.top
    );
  }

  function toObb(desk, x, y) {
    const { w, h } = deskSize(desk || { kind: "desk" });
    return {
      cx: x + w / 2,
      cy: y + h / 2,
      hw: w / 2,
      hh: h / 2,
      rot: (visualRotation(desk && desk.rotation) * Math.PI) / 180,
    };
  }

  /** Oriented box overlap; edge-touching counts as free */
  function obbsOverlap(A, B) {
    const axX = Math.cos(A.rot);
    const axY = Math.sin(A.rot);
    const ayX = -Math.sin(A.rot);
    const ayY = Math.cos(A.rot);
    const bxX = Math.cos(B.rot);
    const bxY = Math.sin(B.rot);
    const byX = -Math.sin(B.rot);
    const byY = Math.cos(B.rot);
    const dx = B.cx - A.cx;
    const dy = B.cy - A.cy;
    const axes = [
      [axX, axY],
      [ayX, ayY],
      [bxX, bxY],
      [byX, byY],
    ];
    for (const [ux, uy] of axes) {
      const dist = Math.abs(dx * ux + dy * uy);
      const ra = A.hw * Math.abs(axX * ux + axY * uy) + A.hh * Math.abs(ayX * ux + ayY * uy);
      const rb = B.hw * Math.abs(bxX * ux + bxY * uy) + B.hh * Math.abs(byX * ux + byY * uy);
      if (dist >= ra + rb - 0.5) return false;
    }
    return true;
  }

  function wouldOverlap(deskId, x, y, draft) {
    const moving = deskId ? getDesk(deskId) : draft || newDeskTemplate();
    const A = toObb(moving || newDeskTemplate(), x, y);
    for (const other of state.desks) {
      if (other.id === deskId) continue;
      const B = toObb(other, other.x, other.y);
      if (obbsOverlap(A, B)) return true;
    }
    return false;
  }

  function resolveDeskPosition(deskId, x, y, lastValid) {
    let nx = snap(Math.max(0, x));
    let ny = snap(Math.max(0, y));
    if (!wouldOverlap(deskId, nx, ny)) return { x: nx, y: ny, blocked: false };

    const tryX = snap(Math.max(0, x));
    if (!wouldOverlap(deskId, tryX, lastValid.y)) {
      return { x: tryX, y: lastValid.y, blocked: true };
    }
    const tryY = snap(Math.max(0, y));
    if (!wouldOverlap(deskId, lastValid.x, tryY)) {
      return { x: lastValid.x, y: tryY, blocked: true };
    }
    return { x: lastValid.x, y: lastValid.y, blocked: true };
  }

  function findFreeSpot(draft) {
    const probe = draft || newDeskTemplate();
    const { w, h } = deskSize(probe);
    const step = Math.max(GRID * 4, 8);
    let maxX = 1200;
    let maxY = 900;
    for (const d of state.desks) {
      const b = deskAabb(d);
      maxX = Math.max(maxX, b.right + w + 120);
      maxY = Math.max(maxY, b.bottom + h + 120);
    }
    for (let y = FLOOR_PAD; y <= maxY; y += step) {
      for (let x = FLOOR_PAD; x <= maxX; x += step) {
        if (!wouldOverlap(null, x, y, probe)) return { x: snap(x), y: snap(y) };
      }
    }
    let x = FLOOR_PAD;
    let y = FLOOR_PAD + state.desks.length * (h + 12);
    while (wouldOverlap(null, x, y, probe)) {
      y += h + 12;
    }
    return { x: snap(x), y: snap(y) };
  }

  function addNewDesk() {
    const label = nextDeskLabel();
    const template = newDeskTemplate({ label, group: "N" });
    const spot = findFreeSpot(template);
    const desk = makeDesk({
      id: uid("desk"),
      label,
      group: "N",
      rotation: 90,
      x: spot.x,
      y: spot.y,
    });
    if (wouldOverlap(null, desk.x, desk.y, desk)) {
      // Force place below everything if scan failed
      let maxBottom = FLOOR_PAD;
      for (const d of state.desks) {
        maxBottom = Math.max(maxBottom, deskAabb(d).bottom);
      }
      desk.x = FLOOR_PAD;
      desk.y = snap(maxBottom + 16);
    }
    state.desks.push(desk);
    saveState();
    render();
    toast(t("deskAdded", { label: desk.label }));
    openDeskDialog(desk.id);
    // Scroll new desk into view
    requestAnimationFrame(() => {
      const node = el.floor.querySelector(`[data-desk-id="${desk.id}"]`);
      if (node) node.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
    });
    return desk;
  }

  function snap(v) {
    return Math.round(v / GRID) * GRID;
  }

  function groupBounds(group) {
    const desks = state.desks.filter((d) => d.group === group);
    if (!desks.length) return null;
    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;
    for (const d of desks) {
      const b = deskAabb(d);
      left = Math.min(left, b.left);
      top = Math.min(top, b.top);
      right = Math.max(right, b.right);
      bottom = Math.max(bottom, b.bottom);
    }
    return { left, top, right, bottom };
  }

  /* ---------- render ---------- */

  function render() {
    renderUsers();
    renderFloor();
    const groups = new Set(state.desks.map((d) => d.group).filter(Boolean));
    const gText = groups.size ? t("groupsSuffix", { n: groups.size }) : "";
    el.deskCount.textContent = t("deskCount", {
      desks: state.desks.length,
      groups: gText,
      users: state.users.length,
    });
    // Do not refill open desk dialog here — that would wipe in-progress edits
    // (monitors / speaker / name). Case/move lists refresh via explicit fillDeskDialog.
  }

  function renderUsers() {
    const sorted = [...state.users].sort((a, b) => a.name.localeCompare(b.name, localeTag()));
    el.userList.innerHTML = "";
    if (!sorted.length) {
      el.userList.innerHTML = `<li class="hint">${escapeHtml(t("noUsers"))}</li>`;
      return;
    }
    for (const user of sorted) {
      const desk = deskOfUser(user.id);
      const openN = openCaseCount(user);
      const match = matchesSearch(user);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `user-item${openN ? " has-open" : ""}${desk ? "" : " unassigned"}${match ? "" : " dim"}`;
      btn.draggable = true;
      btn.dataset.userId = user.id;
      btn.innerHTML = `
        <span class="name">${escapeHtml(user.name)}${openN ? ` · ${escapeHtml(t("openCount", { n: openN }))}` : ""}</span>
        <span class="email">${escapeHtml(user.email || t("noEmail"))}</span>
        <span class="desk-tag">${desk ? escapeHtml(desk.label) : escapeHtml(t("noDesk"))}</span>
      `;
      btn.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/user-id", user.id);
        e.dataTransfer.effectAllowed = "move";
      });
      btn.addEventListener("click", () => {
        if (desk) openDeskDialog(desk.id);
        else openUserDialog(user.id);
      });
      el.userList.appendChild(btn);
    }
  }

  function renderFloor() {
    el.floor.innerHTML = "";
    ensureFloorSize();

    if (!state.desks.length) {
      const empty = document.createElement("div");
      empty.className = "hint";
      empty.style.padding = "24px";
      empty.textContent = t("emptyFloor");
      el.floor.appendChild(empty);
      return;
    }

    for (const desk of state.desks) {
      const user = desk.userId ? getUser(desk.userId) : null;
      const openN = openCaseCount(user);
      const match = !searchQuery || (user && matchesSearch(user));
      const isBar = desk.kind === "bar";
      const landscape = !isBar && isLandscapeOrientation(desk.rotation);
      const { w, h } = deskSize(desk);
      const visRot = visualRotation(desk.rotation);
      const node = document.createElement("article");
      node.className = `desk${user ? "" : " empty"}${openN ? " has-open" : ""}${match ? "" : " dim"}${isBar ? " bar" : ""}${landscape ? " landscape" : ""}${visRot ? " angled" : ""}`;
      node.style.left = `${desk.x}px`;
      node.style.top = `${desk.y}px`;
      node.style.width = `${w}px`;
      node.style.height = `${h}px`;
      node.style.minHeight = `${h}px`;
      if (visRot) {
        node.style.transform = `rotate(${visRot}deg)`;
        node.style.transformOrigin = "center center";
      }
      node.dataset.deskId = desk.id;
      node.tabIndex = 0;
      node.setAttribute("role", "button");
      const emptyLabel = isBar ? t("barEmpty") : t("emptyDesk");
      const displayLabel = isBar ? t("barLabel") : desk.label;
      node.setAttribute(
        "aria-label",
        `${displayLabel}${user ? ` ${user.name}` : ` ${emptyLabel}`} · ${t("monitors")} ${desk.monitors}`
      );

      const gearBits = `
        <div class="desk-gear">
          ${computerGearTag(desk.computer)}
          <span class="gear-tag${desk.mic ? " on" : ""}" title="${escapeHtml(t("mic"))}">🎤</span>
          <span class="gear-tag${desk.speaker ? " on" : ""}" title="${escapeHtml(t("speaker"))}">🔊</span>
          ${desk.hdmiPorts ? `<span class="gear-tag on" title="HDMI">H×${desk.hdmiPorts}</span>` : ""}
        </div>`;

      if (isBar) {
        node.innerHTML = `
          <div class="bar-mark">${escapeHtml(t("barLabel"))}</div>
          <div class="desk-person bar-person">
            ${iconUser(!!user)}
            <div class="desk-person-text">
              <div class="desk-name">${user ? escapeHtml(user.name) : ""}</div>
            </div>
          </div>
          ${gearBits}
          ${openN ? `<span class="open-badge">${escapeHtml(t("openCount", { n: openN }))}</span>` : ""}
        `;
      } else if (landscape) {
        node.innerHTML = `
          <div class="desk-landscape">
            <div class="desk-land-main">
              <div class="desk-top">
                <span class="desk-label">${escapeHtml(desk.label)}</span>
                ${openN ? `<span class="open-badge">${escapeHtml(t("openCount", { n: openN }))}</span>` : ""}
              </div>
              <div class="desk-person">
                ${iconUser(!!user)}
                <div class="desk-person-text">
                  <div class="desk-name">${user ? escapeHtml(user.name) : escapeHtml(emptyLabel)}</div>
                  <div class="desk-email">${user && user.email ? escapeHtml(user.email) : ""}</div>
                </div>
              </div>
            </div>
            <div class="desk-land-side">
              ${gearBits}
              <div class="desk-monitors">
                ${renderMonitorIcons(desk.monitors)}
                <span class="mon-count">${desk.monitors > 0 ? desk.monitors : "—"}</span>
              </div>
              ${desk.monitorModel ? `<div class="desk-model">${escapeHtml(desk.monitorModel)}</div>` : ""}
            </div>
          </div>
        `;
      } else {
        node.innerHTML = `
          <div class="desk-top">
            <span class="desk-label">${escapeHtml(desk.label)}</span>
            ${openN ? `<span class="open-badge">${escapeHtml(t("openCount", { n: openN }))}</span>` : ""}
          </div>
          <div class="desk-person">
            ${iconUser(!!user)}
            <div class="desk-person-text">
              <div class="desk-name">${user ? escapeHtml(user.name) : escapeHtml(emptyLabel)}</div>
              <div class="desk-email">${user && user.email ? escapeHtml(user.email) : ""}</div>
            </div>
          </div>
          ${gearBits}
          <div class="desk-monitors">
            ${renderMonitorIcons(desk.monitors)}
            <span class="mon-count">${desk.monitors > 0 ? desk.monitors : "—"}</span>
          </div>
          ${desk.monitorModel ? `<div class="desk-model">${escapeHtml(desk.monitorModel)}</div>` : ""}
        `;
      }

      setupDeskDrag(node, desk);
      setupDeskDrop(node, desk);

      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDeskDialog(desk.id);
        }
      });

      el.floor.appendChild(node);
    }
  }

  function ensureFloorSize() {
    let maxX = 900;
    let maxY = 700;
    for (const d of state.desks) {
      const b = deskAabb(d);
      maxX = Math.max(maxX, b.right + 80);
      maxY = Math.max(maxY, b.bottom + 80);
    }
    el.floor.style.minWidth = `${maxX}px`;
    el.floor.style.minHeight = `${maxY}px`;
    el.floor.style.width = `${maxX}px`;
    el.floor.style.height = `${maxY}px`;
    updateFloorSizer();
  }

  function normDeg(d) {
    return ((Math.round(d) % 360) + 360) % 360;
  }

  function pointerAngleToDesk(node, clientX, clientY) {
    const r = node.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    // 0° = upright (CSS default); clockwise positive to match CSS rotate
    const rad = Math.atan2(clientX - cx, cy - clientY);
    return (rad * 180) / Math.PI;
  }

  function applyDeskRotation(node, desk, deg) {
    desk.rotation = normDeg(deg);
    const landscape = desk.kind !== "bar" && isLandscapeOrientation(desk.rotation);
    const { w, h } = deskSize(desk);
    const visRot = visualRotation(desk.rotation);
    node.style.width = `${w}px`;
    node.style.height = `${h}px`;
    node.style.minHeight = `${h}px`;
    node.classList.toggle("landscape", landscape);
    node.classList.toggle("angled", Math.abs(visRot) > 0.5);
    if (Math.abs(visRot) > 0.5) {
      node.style.transform = `rotate(${visRot}deg)`;
      node.style.transformOrigin = "center center";
    } else {
      node.style.transform = "";
    }
  }

  function setupDeskDrag(node, desk) {
    let startX = 0;
    let startY = 0;
    let origX = 0;
    let origY = 0;
    let lastValid = { x: desk.x, y: desk.y };
    let dragging = false;
    let moved = false;
    let longPressTimer = null;
    let longPressOpened = false;
    let rotating = false;
    let rotateArmed = false;
    let rotateStartAngle = 0;
    let rotateStartRot = 0;

    const clearLongPress = () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
      }
      node.classList.remove("long-pressing", "rotate-arming");
      node.style.removeProperty("--lp-ms");
    };

    const onPointerDown = (e) => {
      if (e.target.closest("button, input, select, a")) return;
      // Left: move / edit; Right: rotate
      if (e.button === 2) {
        e.preventDefault();
        rotateArmed = true;
        rotating = false;
        moved = false;
        startX = e.clientX;
        startY = e.clientY;
        rotateStartRot = desk.rotation || 0;
        node.style.setProperty("--lp-ms", `${ROTATE_PRESS_MS}ms`);
        node.classList.add("long-pressing", "rotate-arming");
        node.setPointerCapture(e.pointerId);
        clearTimeout(longPressTimer);
        longPressTimer = setTimeout(() => {
          longPressTimer = null;
          if (!rotateArmed || moved) return;
          rotating = true;
          clearLongPress();
          node.classList.add("rotating");
          rotateStartAngle = pointerAngleToDesk(node, e.clientX, e.clientY);
          rotateStartRot = desk.rotation || 0;
          const label = desk.kind === "bar" ? t("barLabel") : desk.label;
          toast(t("rotateModeToast", { label }));
        }, ROTATE_PRESS_MS);
        return;
      }

      if (e.button !== undefined && e.button !== 0) return;
      dragging = true;
      moved = false;
      longPressOpened = false;
      node.dataset.didDrag = "0";
      startX = e.clientX;
      startY = e.clientY;
      origX = desk.x;
      origY = desk.y;
      lastValid = { x: desk.x, y: desk.y };
      node.classList.remove("blocked");
      node.style.setProperty("--lp-ms", `${EDIT_PRESS_MS}ms`);
      node.classList.add("long-pressing");
      node.setPointerCapture(e.pointerId);

      clearTimeout(longPressTimer);
      longPressTimer = setTimeout(() => {
        longPressTimer = null;
        if (!dragging || moved) return;
        longPressOpened = true;
        dragging = false;
        clearLongPress();
        node.classList.remove("dragging", "blocked");
        try {
          node.releasePointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
        const label = desk.kind === "bar" ? t("barLabel") : desk.label;
        toast(t("editModeToast", { label }));
        openDeskDialog(desk.id);
      }, EDIT_PRESS_MS);
    };

    const onPointerMove = (e) => {
      if (rotateArmed || rotating) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!rotating && !moved && Math.abs(dx) + Math.abs(dy) > 6) {
          moved = true;
          clearLongPress();
        }
        if (rotating) {
          const ang = pointerAngleToDesk(node, e.clientX, e.clientY);
          applyDeskRotation(node, desk, rotateStartRot + (ang - rotateStartAngle));
        }
        return;
      }

      if (!dragging || longPressOpened) return;
      const dx = (e.clientX - startX) / prefs.zoom;
      const dy = (e.clientY - startY) / prefs.zoom;
      if (!moved && Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 6) {
        moved = true;
        node.dataset.didDrag = "1";
        clearLongPress();
        node.classList.add("dragging");
      }
      if (!moved) return;
      const resolved = resolveDeskPosition(desk.id, origX + dx, origY + dy, lastValid);
      desk.x = resolved.x;
      desk.y = resolved.y;
      if (!resolved.blocked) lastValid = { x: desk.x, y: desk.y };
      node.classList.toggle("blocked", resolved.blocked);
      node.style.left = `${desk.x}px`;
      node.style.top = `${desk.y}px`;
      ensureFloorSize();
    };

    const onPointerUp = (e) => {
      if (rotateArmed || rotating) {
        const wasRotating = rotating;
        rotateArmed = false;
        rotating = false;
        clearLongPress();
        node.classList.remove("rotating");
        try {
          node.releasePointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
        if (wasRotating) {
          saveState();
          toast(t("rotateDoneToast", { deg: desk.rotation || 0 }));
          render();
        }
        return;
      }

      if (longPressOpened) {
        longPressOpened = false;
        return;
      }
      if (!dragging) return;
      dragging = false;
      clearLongPress();
      node.classList.remove("dragging", "blocked");
      try {
        node.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      if (moved) {
        saveState();
        render();
      }
    };

    node.addEventListener("pointerdown", onPointerDown);
    node.addEventListener("pointermove", onPointerMove);
    node.addEventListener("pointerup", onPointerUp);
    node.addEventListener("pointercancel", onPointerUp);
    node.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  function setupDeskDrop(node, desk) {
    node.addEventListener("dragover", (e) => {
      if (!e.dataTransfer.types.includes("text/user-id")) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      node.classList.add("drop-target");
    });
    node.addEventListener("dragleave", () => node.classList.remove("drop-target"));
    node.addEventListener("drop", (e) => {
      e.preventDefault();
      node.classList.remove("drop-target");
      const userId = e.dataTransfer.getData("text/user-id");
      if (!userId) return;
      requestAssign(desk.id, userId);
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- desk dialog ---------- */

  /** Linked user while editing (may change via Load / Clear before Save) */
  let draftUserId = null;

  function openDeskDialog(deskId) {
    selectedDeskId = deskId;
    fillDeskDialog(deskId);
    if (!el.dlgDesk.open) el.dlgDesk.showModal();
  }

  function updateMonitorSummary() {
    const n = clampMonitors(el.monCount.value);
    const hdmi = clampMonitors(el.hdmiCount.value);
    const model = el.monitorModel.value.trim();
    el.monitorSummary.textContent = model
      ? t("monitorSummary", { n, model, hdmi })
      : t("monitorSummaryEmpty", { n, hdmi });
  }

  function fillDeskDialog(deskId) {
    const desk = getDesk(deskId);
    if (!desk) {
      el.dlgDesk.close();
      return;
    }
    const user = desk.userId ? getUser(desk.userId) : null;
    draftUserId = user ? user.id : null;
    el.deskTitle.textContent = desk.kind === "bar" ? t("barLabel") : desk.label;
    el.deskLabel.value = desk.label;
    el.monCount.value = String(desk.monitors || 0);
    el.hdmiCount.value = String(desk.hdmiPorts || 0);
    el.monitorModel.value = desk.monitorModel || DEFAULT_MONITOR_MODEL;
    el.deskMic.checked = Boolean(desk.mic);
    el.deskSpeaker.checked = Boolean(desk.speaker);
    const computer = normalizeComputer(desk.computer);
    if (el.deskComputerPc) el.deskComputerPc.checked = computer === "pc";
    if (el.deskComputerLaptop) el.deskComputerLaptop.checked = computer === "laptop";
    if (el.deskComputerNone) el.deskComputerNone.checked = !computer;
    el.deskUserName.value = user ? user.name : "";
    el.deskUserEmail.value = user ? user.email : "";

    const options = [];
    options.push(`<option value="">${escapeHtml(t("selectUser"))}</option>`);
    for (const u of [...state.users].sort((a, b) => a.name.localeCompare(b.name, localeTag()))) {
      const at = deskOfUser(u.id);
      const tag = at ? t("atDesk", { label: at.label }) : t("atNone");
      const selected = user && u.id === user.id ? " selected" : "";
      options.push(`<option value="${u.id}"${selected}>${escapeHtml(u.name)} ${escapeHtml(tag)}</option>`);
    }
    el.assignSelect.innerHTML = options.join("");

    updateMonitorSummary();
    renderCases(user);
    renderMoves(user);
  }

  function saveDeskForm() {
    const desk = getDesk(selectedDeskId);
    if (!desk) return false;

    desk.label = el.deskLabel.value.trim() || desk.label;
    desk.monitors = clampMonitors(el.monCount.value);
    desk.hdmiPorts = clampMonitors(el.hdmiCount.value);
    desk.monitorModel = el.monitorModel.value.trim() || DEFAULT_MONITOR_MODEL;
    desk.mic = Boolean(el.deskMic.checked);
    desk.speaker = Boolean(el.deskSpeaker.checked);
    const computerRadio = document.querySelector('input[name="deskComputer"]:checked');
    desk.computer = normalizeComputer(computerRadio && computerRadio.value);

    const name = el.deskUserName.value.trim();
    const email = el.deskUserEmail.value.trim();

    if (!name) {
      if (desk.userId) {
        const prev = getUser(desk.userId);
        if (prev) {
          prev.moves.push({
            id: uid("mv"),
            at: nowIso(),
            fromDeskId: desk.id,
            toDeskId: null,
            fromLabel: desk.label,
            toLabel: UNASSIGNED,
          });
        }
        desk.userId = null;
      }
      draftUserId = null;
    } else {
      let user = draftUserId ? getUser(draftUserId) : null;
      if (!user && desk.userId) user = getUser(desk.userId);
      if (!user) {
        user = state.users.find((u) => u.name === name) || null;
      }
      if (!user) {
        user = { id: uid("user"), name, email, cases: [], moves: [] };
        state.users.push(user);
      } else {
        user.name = name;
        user.email = email;
      }

      const fromDesk = deskOfUser(user.id);
      if (fromDesk && fromDesk.id !== desk.id) {
        fromDesk.userId = null;
      }
      if (desk.userId && desk.userId !== user.id) {
        const displaced = getUser(desk.userId);
        if (displaced) {
          displaced.moves.push({
            id: uid("mv"),
            at: nowIso(),
            fromDeskId: desk.id,
            toDeskId: null,
            fromLabel: desk.label,
            toLabel: UNASSIGNED,
          });
        }
      }
      if (desk.userId !== user.id) {
        user.moves.push({
          id: uid("mv"),
          at: nowIso(),
          fromDeskId: fromDesk && fromDesk.id !== desk.id ? fromDesk.id : null,
          toDeskId: desk.id,
          fromLabel: fromDesk && fromDesk.id !== desk.id ? fromDesk.label : UNASSIGNED,
          toLabel: desk.label,
        });
      }
      desk.userId = user.id;
      draftUserId = user.id;
    }

    saveState();
    render();
    fillDeskDialog(desk.id);
    toast(t("savedDesk"));
    return true;
  }

  function refreshDeskSidePanels() {
    if (!selectedDeskId || !el.dlgDesk.open) return;
    const desk = getDesk(selectedDeskId);
    if (!desk) return;
    let user = desk.userId ? getUser(desk.userId) : null;
    if (!user && draftUserId) user = getUser(draftUserId);
    renderCases(user);
    renderMoves(user);
  }

  function cancelDeskForm() {
    const wasOpen = el.dlgDesk.open;
    selectedDeskId = null;
    draftUserId = null;
    if (wasOpen) {
      el.dlgDesk.close();
      toast(t("cancelledEdit"));
    }
  }

  function renderCases(user) {
    el.caseList.innerHTML = "";
    if (!user) {
      el.caseList.innerHTML = `
        <li class="case-empty">
          <div class="case-empty-title">${escapeHtml(t("caseEmptyTitle"))}</div>
          <div class="case-empty-hint">${escapeHtml(t("nameNeededForCase"))}</div>
        </li>`;
      return;
    }
    const cases = [...user.cases].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    if (!cases.length) {
      el.caseList.innerHTML = `
        <li class="case-empty">
          <div class="case-empty-title">${escapeHtml(t("caseEmptyTitle"))}</div>
          <div class="case-empty-hint">${escapeHtml(t("caseEmptyHint"))}</div>
        </li>`;
      return;
    }
    for (const c of cases) {
      const li = document.createElement("li");
      li.className = `case-item row ${c.status}`;
      li.innerHTML = `
        <span class="badge ${c.status}">${escapeHtml(c.status === "open" ? t("statusOpen") : t("statusDone"))}</span>
        <div class="case-main">
          <div class="case-title">${escapeHtml(c.title)}</div>
          <div class="case-body">${c.what ? `<div><strong>${escapeHtml(t("happened"))}</strong>${escapeHtml(c.what)}</div>` : ""}
          ${c.done ? `<div><strong>${escapeHtml(t("handled"))}</strong>${escapeHtml(c.done)}</div>` : ""}</div>
        </div>
        <span class="case-time">${formatTime(c.createdAt)}</span>
        <div class="case-actions">
          <button type="button" class="btn" data-act="edit">${escapeHtml(t("edit"))}</button>
          <button type="button" class="btn" data-act="toggle">${escapeHtml(c.status === "open" ? t("markDone") : t("markOpen"))}</button>
          <button type="button" class="btn btn-danger" data-act="del">${escapeHtml(t("delete"))}</button>
        </div>
      `;
      li.querySelector('[data-act="edit"]').addEventListener("click", () => openCaseDialog(c.id));
      li.querySelector('[data-act="toggle"]').addEventListener("click", () => {
        c.status = c.status === "open" ? "done" : "open";
        c.updatedAt = nowIso();
        saveState();
        render();
        refreshDeskSidePanels();
        toast(c.status === "done" ? t("markedDone") : t("markedOpen"));
      });
      li.querySelector('[data-act="del"]').addEventListener("click", () => {
        if (!confirm(t("deleteCaseConfirm"))) return;
        user.cases = user.cases.filter((x) => x.id !== c.id);
        saveState();
        render();
        refreshDeskSidePanels();
        toast(t("caseDeleted"));
      });
      el.caseList.appendChild(li);
    }
  }

  function renderMoves(user) {
    el.moveList.innerHTML = "";
    if (!user) {
      el.moveList.innerHTML = `<li class="hint">—</li>`;
      return;
    }
    const moves = [...user.moves].sort((a, b) => (a.at < b.at ? 1 : -1));
    if (!moves.length) {
      el.moveList.innerHTML = `<li class="hint">${escapeHtml(t("noMoves"))}</li>`;
      return;
    }
    for (const m of moves) {
      const li = document.createElement("li");
      li.className = "move-item";
      li.textContent = `${formatTime(m.at)}　${displaySeatLabel(m.fromLabel)} → ${displaySeatLabel(m.toLabel)}`;
      el.moveList.appendChild(li);
    }
  }

  /* ---------- users ---------- */

  function openUserDialog(userId) {
    editingUserId = userId || null;
    if (userId) {
      const u = getUser(userId);
      el.dlgUserTitle.textContent = t("editUserTitle");
      el.userName.value = u?.name || "";
      el.userEmail.value = u?.email || "";
    } else {
      el.dlgUserTitle.textContent = t("addUserTitle");
      el.userName.value = "";
      el.userEmail.value = "";
    }
    el.dlgUser.showModal();
    el.userName.focus();
  }

  function saveUserFromForm() {
    const name = el.userName.value.trim();
    const email = el.userEmail.value.trim();
    if (!name) {
      toast(t("nameRequired"));
      return false;
    }
    if (editingUserId) {
      const u = getUser(editingUserId);
      if (u) {
        u.name = name;
        u.email = email;
      }
      toast(t("userUpdated"));
    } else {
      state.users.push({
        id: uid("user"),
        name,
        email,
        cases: [],
        moves: [],
      });
      toast(t("userAdded"));
    }
    saveState();
    render();
    return true;
  }

  /* ---------- assign / move ---------- */

  function requestAssign(toDeskId, userId) {
    const toDesk = getDesk(toDeskId);
    const user = getUser(userId);
    if (!toDesk || !user) return;

    if (toDesk.userId === userId) {
      toast(t("alreadyHere"));
      return;
    }

    const fromDesk = deskOfUser(userId);
    const occupant = toDesk.userId ? getUser(toDesk.userId) : null;

    if (!occupant) {
      applyMove(user, fromDesk, toDesk, null);
      return;
    }

    pendingMove = { userId, toDeskId, mode: "swap" };
    const fromLabel = fromDesk ? fromDesk.label : t("unassigned");
    el.moveMessage.textContent = t("swapConfirm", {
      a: user.name,
      b: occupant.name,
      from: fromLabel,
      to: toDesk.label,
    });
    el.dlgMove.showModal();
  }

  function applyMove(user, fromDesk, toDesk, swapWithUser) {
    const fromLabel = fromDesk ? fromDesk.label : UNASSIGNED;
    const toLabel = toDesk.label;

    if (swapWithUser && fromDesk) {
      const otherFrom = toDesk;
      fromDesk.userId = swapWithUser.id;
      toDesk.userId = user.id;

      user.moves.push({
        id: uid("mv"),
        at: nowIso(),
        fromDeskId: fromDesk.id,
        toDeskId: toDesk.id,
        fromLabel,
        toLabel,
      });
      swapWithUser.moves.push({
        id: uid("mv"),
        at: nowIso(),
        fromDeskId: otherFrom.id,
        toDeskId: fromDesk.id,
        fromLabel: toLabel,
        toLabel: fromLabel,
      });
      toast(t("swapped", { a: user.name, b: swapWithUser.name }));
    } else if (swapWithUser && !fromDesk) {
      toDesk.userId = user.id;
      user.moves.push({
        id: uid("mv"),
        at: nowIso(),
        fromDeskId: null,
        toDeskId: toDesk.id,
        fromLabel: UNASSIGNED,
        toLabel,
      });
      swapWithUser.moves.push({
        id: uid("mv"),
        at: nowIso(),
        fromDeskId: toDesk.id,
        toDeskId: null,
        fromLabel: toLabel,
        toLabel: UNASSIGNED,
      });
      toast(t("moved", { name: user.name, to: toLabel }));
    } else {
      if (fromDesk) fromDesk.userId = null;
      toDesk.userId = user.id;
      user.moves.push({
        id: uid("mv"),
        at: nowIso(),
        fromDeskId: fromDesk ? fromDesk.id : null,
        toDeskId: toDesk.id,
        fromLabel,
        toLabel,
      });
      toast(t("moved", { name: user.name, to: toLabel }));
    }

    saveState();
    render();
  }

  function unassignDesk(deskId) {
    const desk = getDesk(deskId);
    if (!desk || !desk.userId) return;
    const user = getUser(desk.userId);
    if (user) {
      user.moves.push({
        id: uid("mv"),
        at: nowIso(),
        fromDeskId: desk.id,
        toDeskId: null,
        fromLabel: desk.label,
        toLabel: UNASSIGNED,
      });
    }
    desk.userId = null;
    saveState();
    render();
    toast(t("cleared"));
  }

  /* ---------- cases ---------- */

  function openCaseDialog(caseId) {
    const desk = getDesk(selectedDeskId);
    let user = desk?.userId ? getUser(desk.userId) : null;
    if (!user) {
      if (el.deskUserName.value.trim()) {
        saveDeskForm();
        user = getDesk(selectedDeskId)?.userId ? getUser(getDesk(selectedDeskId).userId) : null;
      }
    }
    if (!user) {
      toast(t("nameNeededForCase"));
      return;
    }
    editingCaseId = caseId || null;
    if (caseId) {
      const c = user.cases.find((x) => x.id === caseId);
      el.dlgCaseTitle.textContent = t("editCaseTitle");
      el.caseTitle.value = c?.title || "";
      el.caseWhat.value = c?.what || "";
      el.caseDone.value = c?.done || "";
      el.caseStatus.value = c?.status || "open";
    } else {
      el.dlgCaseTitle.textContent = t("addCaseTitle");
      el.caseTitle.value = "";
      el.caseWhat.value = "";
      el.caseDone.value = "";
      el.caseStatus.value = "open";
    }
    el.dlgCase.showModal();
    el.caseTitle.focus();
  }

  function saveCaseFromForm() {
    const desk = getDesk(selectedDeskId);
    const user = desk?.userId ? getUser(desk.userId) : null;
    if (!user) return false;
    const title = el.caseTitle.value.trim();
    if (!title) {
      toast(t("titleRequired"));
      return false;
    }
    const what = el.caseWhat.value.trim();
    const done = el.caseDone.value.trim();
    const status = el.caseStatus.value === "done" ? "done" : "open";
    if (editingCaseId) {
      const c = user.cases.find((x) => x.id === editingCaseId);
      if (c) {
        c.title = title;
        c.what = what;
        c.done = done;
        c.status = status;
        c.updatedAt = nowIso();
      }
      toast(t("caseUpdated"));
    } else {
      user.cases.push({
        id: uid("case"),
        title,
        what,
        done,
        status,
        createdAt: nowIso(),
        updatedAt: nowIso(),
      });
      toast(t("caseAdded"));
    }
    saveState();
    render();
    refreshDeskSidePanels();
    return true;
  }

  /* ---------- import / export ---------- */

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    downloadBlob(blob, `${t("backupName")}_${dateStamp()}.json`);
    toast(t("jsonDownloaded"));
  }

  function importJson(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || !Array.isArray(data.users) || !Array.isArray(data.desks)) {
          throw new Error("bad format");
        }
        if (!confirm(t("importConfirm"))) return;
        state = normalizeState(data);
        selectedDeskId = null;
        saveState();
        render();
        toast(t("imported"));
      } catch (err) {
        toast(t("importFail"));
        console.error(err);
      }
    };
    reader.readAsText(file, "utf-8");
  }

  function exportCsv() {
    const rows = [t("csvHeaders")];
    for (const user of state.users) {
      const desk = deskOfUser(user.id);
      for (const c of user.cases) {
        rows.push([
          formatTime(c.createdAt),
          c.status === "open" ? t("statusOpen") : t("statusDone"),
          c.title,
          c.what,
          c.done,
          user.name,
          user.email,
          desk ? desk.label : t("unassigned"),
        ]);
      }
    }
    const csv = rows.map((r) => r.map(csvEscape).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    downloadBlob(blob, `${t("csvName")}_${dateStamp()}.csv`);
    toast(t("csvDownloaded"));
  }

  function csvEscape(v) {
    const s = String(v ?? "");
    if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  }

  function dateStamp() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`;
  }

  function downloadBlob(blob, filename) {
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  /* ---------- events ---------- */

  document.getElementById("btnAddUser").addEventListener("click", () => openUserDialog(null));
  document.getElementById("btnAddDesk").addEventListener("click", () => addNewDesk());
  const btnAddDeskFloor = document.getElementById("btnAddDeskFloor");
  if (btnAddDeskFloor) btnAddDeskFloor.addEventListener("click", () => addNewDesk());

  document.getElementById("btnExportJson").addEventListener("click", exportJson);
  document.getElementById("btnExportCsv").addEventListener("click", exportCsv);
  document.getElementById("btnImportJson").addEventListener("click", () => el.importFile.click());
  el.importFile.addEventListener("change", () => {
    const file = el.importFile.files?.[0];
    if (file) importJson(file);
    el.importFile.value = "";
  });

  document.getElementById("btnLang").addEventListener("click", () => {
    prefs.lang = prefs.lang === "en" ? "zh-HK" : "en";
    savePrefs();
    applyStaticI18n();
    render();
  });

  document.getElementById("btnTheme").addEventListener("click", () => {
    prefs.theme = prefs.theme === "dark" ? "light" : "dark";
    savePrefs();
    applyTheme();
  });

  document.getElementById("btnZoomIn").addEventListener("click", () => setZoom(prefs.zoom + ZOOM_STEP));
  document.getElementById("btnZoomOut").addEventListener("click", () => setZoom(prefs.zoom - ZOOM_STEP));
  document.getElementById("btnZoomReset").addEventListener("click", () => setZoom(1));

  const floorViewport = document.getElementById("floorViewport");
  floorViewport.addEventListener("contextmenu", (e) => e.preventDefault());

  el.searchInput.addEventListener("input", () => {
    searchQuery = el.searchInput.value.trim();
    render();
  });

  document.getElementById("btnUserCancel").addEventListener("click", () => el.dlgUser.close());
  el.formUser.addEventListener("submit", (e) => {
    e.preventDefault();
    if (saveUserFromForm()) el.dlgUser.close();
  });

  document.getElementById("btnCloseDesk").addEventListener("click", () => cancelDeskForm());
  el.dlgDesk.addEventListener("close", () => {
    selectedDeskId = null;
    draftUserId = null;
  });

  el.btnDeskSave.addEventListener("click", () => saveDeskForm());
  el.btnDeskCancel.addEventListener("click", () => cancelDeskForm());

  document.getElementById("monMinus").addEventListener("click", () => {
    el.monCount.value = String(clampMonitors(Number(el.monCount.value) - 1));
    updateMonitorSummary();
  });
  document.getElementById("monPlus").addEventListener("click", () => {
    el.monCount.value = String(clampMonitors(Number(el.monCount.value) + 1));
    updateMonitorSummary();
  });
  el.monCount.addEventListener("input", updateMonitorSummary);
  el.monitorModel.addEventListener("input", updateMonitorSummary);

  document.getElementById("hdmiMinus").addEventListener("click", () => {
    el.hdmiCount.value = String(clampMonitors(Number(el.hdmiCount.value) - 1));
    updateMonitorSummary();
  });
  document.getElementById("hdmiPlus").addEventListener("click", () => {
    el.hdmiCount.value = String(clampMonitors(Number(el.hdmiCount.value) + 1));
    updateMonitorSummary();
  });
  el.hdmiCount.addEventListener("input", updateMonitorSummary);

  el.btnLoadUser.addEventListener("click", () => {
    const userId = el.assignSelect.value;
    if (!userId) {
      toast(t("pickUser"));
      return;
    }
    const u = getUser(userId);
    if (!u) return;
    draftUserId = u.id;
    el.deskUserName.value = u.name;
    el.deskUserEmail.value = u.email || "";
  });

  el.btnUnassign.addEventListener("click", () => {
    draftUserId = null;
    el.deskUserName.value = "";
    el.deskUserEmail.value = "";
    el.assignSelect.value = "";
  });

  el.btnAddCase.addEventListener("click", () => openCaseDialog(null));

  document.getElementById("btnCaseCancel").addEventListener("click", () => el.dlgCase.close());
  el.formCase.addEventListener("submit", (e) => {
    e.preventDefault();
    if (saveCaseFromForm()) el.dlgCase.close();
  });

  document.getElementById("btnMoveCancel").addEventListener("click", () => {
    pendingMove = null;
    el.dlgMove.close();
  });
  el.formMove.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!pendingMove) {
      el.dlgMove.close();
      return;
    }
    const { userId, toDeskId } = pendingMove;
    const user = getUser(userId);
    const toDesk = getDesk(toDeskId);
    const fromDesk = deskOfUser(userId);
    const occupant = toDesk?.userId ? getUser(toDesk.userId) : null;
    if (user && toDesk && occupant) {
      applyMove(user, fromDesk, toDesk, occupant);
    }
    pendingMove = null;
    el.dlgMove.close();
  });

  document.getElementById("btnDeleteDesk").addEventListener("click", () => {
    const desk = getDesk(selectedDeskId);
    if (!desk) return;
    if (desk.userId) {
      toast(t("clearBeforeDelete"));
      return;
    }
    if (!confirm(t("deleteDeskConfirm", { label: desk.label }))) return;
    state.desks = state.desks.filter((d) => d.id !== desk.id);
    selectedDeskId = null;
    el.dlgDesk.close();
    saveState();
    render();
    toast(t("deskDeleted"));
  });

  reflowDefaultFloorIfNeeded();
  applyStandardMonitorModelIfNeeded();
  applyStaticI18n();
  applyZoom();
  render();
})();

'use strict';

const el = id => document.getElementById(id);
const STORAGE_PREFIX = 'text-diff.';
const LANG_KEY = STORAGE_PREFIX + 'language';
const STRICT_KEY = STORAGE_PREFIX + 'strict';
const PERSIST_KEY = STORAGE_PREFIX + 'persist';
const DRAFT_OLD_KEY = STORAGE_PREFIX + 'draft.old';
const DRAFT_NEW_KEY = STORAGE_PREFIX + 'draft.new';

// Stage A: rich zh-TW + en copy centralized here; other languages fall back cleanly.
const APP_COPY = {
  'zh-TW': {
    appTitle: '字句抓漏',
    pageTitle: '字句抓漏',
    back: '← 修改文字',
    privacy: '全程本機運算，文字不會離開這台裝置',
    oldLabel: '舊版文字',
    newLabel: '新版文字',
    oldPlaceholder: '貼上原本的合約、報價或稿件內容…',
    newPlaceholder: '貼上修改後的新版本內容…',
    importBtn: '匯入',
    pasteBtn: '貼上',
    clearBtn: '清空',
    undoBtn: '復原',
    chars: n => `${n.toLocaleString('zh-TW')} 字`,
    loadSample: '載入示範合約試試',
    swapBtn: '對調新舊版',
    compareBtn: '開始對照',
    summaryTitle: n => `關鍵數字異動（${n} 處）`,
    summaryTitleZero: '關鍵數字異動（無異動）',
    copySummary: '複製摘要',
    copied: '已複製摘要',
    summaryEmpty: '這兩版文字中的金額、日期、數字與百分比沒有異動。',
    kind: { money: '金額', date: '日期', percent: '比例', number: '數字' },
    deletedTag: '（已刪除）',
    addedTag: '（新增）',
    statsChanged: n => `共 ${n} 處段落變動`,
    statsIdentical: '兩版文字完全一致',
    identicalBanner: '✓ 核對完成：兩版文字沒有發現任何差異。',
    modeMerged: '疊看',
    modeSplit: '並排',
    onlyChanges: '只看變動',
    prevChange: '▲ 上一處',
    nextChange: '下一處 ▼',
    foldText: n => `展開未變動段落（${n} 段）`,
    splitOldHead: '舊版',
    splitNewHead: '新版',
    splitEmpty: '（此段無內容）',
    needBoth: '請先在舊版與新版欄位貼上或匯入文字。',
    pasteFailed: '無法自動讀取剪貼簿，請直接長按欄位或按 Ctrl+V／⌘V 貼上。',
    imported: name => `已載入本機檔案：${name}`,
    swapped: '已對調舊版與新版文字。',
    prefHeading: '偏好設定',
    prefStrictTitle: '嚴格比對空白與換行',
    prefStrictDesc: '關閉時會自動忽略 PDF 複製常見的斷行與多餘空白；開啟後逐行逐字比對。',
    prefPersistTitle: '記住上次輸入（僅存本機）',
    prefPersistDesc: '預設關閉以保護公用電腦隱私。開啟後重新整理會保留剛貼上的文字；關閉時會立即清除本機暫存。',
    moreApps: '查看 TaiOne 的其他應用程式 ↗',
    moreAppsAria: '查看 TaiOne 的其他應用程式（另開新分頁）',
    copyHeader: '【字句抓漏｜關鍵異動摘要】',
    copyFooter: (k, c) => `共發現 ${k} 處關鍵數字異動、${c} 處段落變動。`
  },
  en: {
    appTitle: 'Text Diff',
    pageTitle: 'Text Diff',
    back: '← Edit text',
    privacy: '100% local in your browser — nothing is uploaded',
    oldLabel: 'Original text',
    newLabel: 'Revised text',
    oldPlaceholder: 'Paste the original contract, quote, or draft…',
    newPlaceholder: 'Paste the revised version…',
    importBtn: 'Import',
    pasteBtn: 'Paste',
    clearBtn: 'Clear',
    undoBtn: 'Undo',
    chars: n => `${n.toLocaleString('en-US')} chars`,
    loadSample: 'Try sample contract',
    swapBtn: 'Swap versions',
    compareBtn: 'Compare',
    summaryTitle: n => `Key number changes (${n})`,
    summaryTitleZero: 'Key number changes (none)',
    copySummary: 'Copy summary',
    copied: 'Summary copied',
    summaryEmpty: 'No changes found in amounts, dates, percentages, or numbers.',
    kind: { money: 'Amount', date: 'Date', percent: 'Rate', number: 'Number' },
    deletedTag: '(removed)',
    addedTag: '(added)',
    statsChanged: n => `${n} changed section${n === 1 ? '' : 's'}`,
    statsIdentical: 'Texts are identical',
    identicalBanner: '✓ No differences found between the two versions.',
    modeMerged: 'Unified',
    modeSplit: 'Side by side',
    onlyChanges: 'Changes only',
    prevChange: '▲ Prev',
    nextChange: 'Next ▼',
    foldText: n => `Show ${n} unchanged section${n === 1 ? '' : 's'}`,
    splitOldHead: 'Original',
    splitNewHead: 'Revised',
    splitEmpty: '(none)',
    needBoth: 'Enter or import text in both boxes first.',
    pasteFailed: 'Clipboard access blocked. Use Ctrl+V / ⌘V or long-press to paste.',
    imported: name => `Loaded local file: ${name}`,
    swapped: 'Swapped original and revised text.',
    prefHeading: 'Preferences',
    prefStrictTitle: 'Strict whitespace & line breaks',
    prefStrictDesc: 'Off ignores extra spaces and PDF line wraps; on compares every line break and space.',
    prefPersistTitle: 'Remember last input locally',
    prefPersistDesc: 'Off by default to protect privacy on shared computers. Turning off clears saved drafts immediately.',
    moreApps: 'More apps by TaiOne ↗',
    moreAppsAria: 'More apps by TaiOne (opens in a new tab)',
    copyHeader: '[Text Diff | Key Changes]',
    copyFooter: (k, c) => `Found ${k} key numeric change(s) across ${c} changed section(s).`
  }
};

const SAMPLE_OLD = `委任設計服務合約書（節錄）

第一條 專案內容
乙方承攬甲方品牌官網視覺改版設計，包含首頁與 5 頁內頁版型。

第二條 交付期限
乙方應於 2026年6月30日 前完成全部設計稿交付。

第三條 報酬與付款方式
本專案總價為新臺幣 50,000 元整（未稅）。
簽約後 5 個工作日內甲方支付 30% 訂金；其餘尾款於驗收完成後 15 日內匯入乙方指定帳戶。

第四條 著作權歸屬
本專案成果之著作財產權，於甲方付清全額款項後移轉予甲方。`;

const SAMPLE_NEW = `委任設計服務合約書（節錄）

第一條 專案內容
乙方承攬甲方品牌官網視覺改版設計，包含首頁與 5 頁內頁版型。

第二條 交付期限
乙方應於 2026年7月15日 前完成全部設計稿交付，若逾期每日加計 0.5% 違約金。

第三條 報酬與付款方式
本專案總價為新臺幣 55,000 元整（含稅）。
簽約後 5 個工作日內甲方支付 20% 訂金；其餘尾款於驗收完成後 45 日內匯入乙方指定帳戶。

第四條 著作權歸屬
本專案成果之著作財產權，於雙方簽約完成後移轉予甲方。`;

const language = el('language');
const dialog = document.querySelector('dialog');
const oldInput = el('oldInput');
const newInput = el('newInput');
const inputView = el('inputView');
const resultView = el('resultView');
const inputActionBar = el('inputActionBar');
const resultActionBar = el('resultActionBar');
const backBtn = el('backBtn');

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}

const state = {
  view: 'input', // 'input' | 'result'
  mode: window.innerWidth >= 860 ? 'split' : 'merged',
  onlyChanges: false,
  strict: false,
  persist: false,
  lastCleared: { old: '', new: '' },
  diffResult: null,
  changeBlockIndices: [],
  activeChangePos: -1
};

try {
  state.strict = localStorage.getItem(STRICT_KEY) === '1';
  state.persist = localStorage.getItem(PERSIST_KEY) === '1';
  if (state.persist) {
    oldInput.value = localStorage.getItem(DRAFT_OLD_KEY) || '';
    newInput.value = localStorage.getItem(DRAFT_NEW_KEY) || '';
  }
} catch {}

el('prefStrict').checked = state.strict;
el('prefPersist').checked = state.persist;
el('version').textContent = RELEASE;

// Used by site.js canApplyUpdate() to protect unsaved work
function hasUnsavedWork() {
  return Boolean(oldInput.value.trim() || newInput.value.trim());
}

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function ui() {
  const code = currentLang();
  return code === 'zh-TW' || code === 'zh-CN' ? APP_COPY['zh-TW'] : APP_COPY.en;
}

language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function translate() {
  const code = currentLang();
  const t = messages[code];
  const u = ui();
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = u.pageTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];

  el('appTitle').textContent = u.appTitle;
  backBtn.textContent = u.back;
  el('privacyBanner').textContent = u.privacy;
  el('oldLabel').textContent = u.oldLabel;
  el('newLabel').textContent = u.newLabel;
  oldInput.placeholder = u.oldPlaceholder;
  newInput.placeholder = u.newPlaceholder;
  el('importOld').textContent = u.importBtn;
  el('importNew').textContent = u.importBtn;
  el('pasteOld').textContent = u.pasteBtn;
  el('pasteNew').textContent = u.pasteBtn;
  el('clearOld').textContent = u.clearBtn;
  el('clearNew').textContent = u.clearBtn;
  el('undoOld').textContent = u.undoBtn;
  el('undoNew').textContent = u.undoBtn;
  el('loadSample').textContent = u.loadSample;
  el('swapBtn').textContent = u.swapBtn;
  el('compareBtn').textContent = u.compareBtn;
  el('modeMerged').textContent = u.modeMerged;
  el('modeSplit').textContent = u.modeSplit;
  el('onlyChangesLabel').textContent = u.onlyChanges;
  el('prevChange').textContent = u.prevChange;
  el('nextChange').textContent = u.nextChange;
  el('copySummary').textContent = u.copySummary;
  el('prefHeading').textContent = u.prefHeading;
  el('prefStrictTitle').textContent = u.prefStrictTitle;
  el('prefStrictDesc').textContent = u.prefStrictDesc;
  el('prefPersistTitle').textContent = u.prefPersistTitle;
  el('prefPersistDesc').textContent = u.prefPersistDesc;

  const moreLink = el('moreAppsLink');
  if (moreLink) {
    moreLink.textContent = u.moreApps;
    moreLink.setAttribute('aria-label', u.moreAppsAria);
  }

  updateCounts();
  if (state.view === 'result' && state.diffResult) renderResult();
}

function saveDraftIfEnabled() {
  if (!state.persist) return;
  try {
    localStorage.setItem(DRAFT_OLD_KEY, oldInput.value);
    localStorage.setItem(DRAFT_NEW_KEY, newInput.value);
  } catch {}
}

function clearSavedDraft() {
  try {
    localStorage.removeItem(DRAFT_OLD_KEY);
    localStorage.removeItem(DRAFT_NEW_KEY);
  } catch {}
}

function updateCounts() {
  const u = ui();
  el('oldCount').textContent = u.chars(oldInput.value.length);
  el('newCount').textContent = u.chars(newInput.value.length);
  const hasAny = Boolean(oldInput.value || newInput.value);
  el('swapBtn').hidden = !hasAny;
}

function setStatus(msg) {
  el('inputStatus').textContent = msg || '';
}

function switchView(nextView) {
  state.view = nextView;
  const isResult = nextView === 'result';
  inputView.hidden = isResult;
  resultView.hidden = !isResult;
  inputActionBar.hidden = isResult;
  resultActionBar.hidden = !isResult;
  backBtn.hidden = !isResult;
  el('appTitle').hidden = isResult;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function runCompare() {
  const u = ui();
  const a = oldInput.value;
  const b = newInput.value;
  if (!a.trim() && !b.trim()) {
    setStatus(u.needBoth);
    oldInput.focus();
    return;
  }
  setStatus('');
  state.diffResult = TextDiffEngine.compareTexts(a, b, { strict: state.strict });
  state.changeBlockIndices = [];
  state.diffResult.blocks.forEach((blk, idx) => {
    if (blk.kind !== 'same') state.changeBlockIndices.push(idx);
  });
  state.activeChangePos = state.changeBlockIndices.length ? 0 : -1;
  switchView('result');
  renderResult();
}

function appendSegments(container, segments, filterType) {
  for (const seg of segments) {
    if (filterType && seg.type !== 'same' && seg.type !== filterType) continue;
    if (seg.type === 'same') {
      container.appendChild(document.createTextNode(seg.text));
    } else if (seg.type === 'del') {
      const del = document.createElement('del');
      del.className = 'diff-del';
      del.textContent = seg.text;
      container.appendChild(del);
    } else if (seg.type === 'ins') {
      const ins = document.createElement('ins');
      ins.className = 'diff-ins';
      ins.textContent = seg.text;
      container.appendChild(ins);
    }
  }
}

function renderSummary() {
  const u = ui();
  const { keyChanges } = state.diffResult;
  const list = el('summaryList');
  const empty = el('summaryEmpty');
  const copyBtn = el('copySummary');

  list.textContent = '';
  if (!keyChanges.length) {
    el('summaryTitle').textContent = u.summaryTitleZero;
    empty.textContent = u.summaryEmpty;
    empty.hidden = false;
    copyBtn.hidden = true;
    return;
  }

  el('summaryTitle').textContent = u.summaryTitle(keyChanges.length);
  empty.hidden = true;
  copyBtn.hidden = false;

  for (const item of keyChanges) {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'summary-item-btn';
    btn.onclick = () => jumpToBlock(item.blockIndex);

    const tag = document.createElement('span');
    tag.className = 'kind-tag';
    tag.textContent = u.kind[item.kind] || item.kind;
    btn.appendChild(tag);

    if (item.oldVal && item.newVal) {
      const ov = document.createElement('span');
      ov.className = 'val-old';
      ov.textContent = item.oldVal;
      const arrow = document.createElement('span');
      arrow.className = 'val-arrow';
      arrow.textContent = '→';
      const nv = document.createElement('span');
      nv.className = 'val-new';
      nv.textContent = item.newVal;
      btn.append(ov, arrow, nv);
    } else if (item.oldVal) {
      const ov = document.createElement('span');
      ov.className = 'val-old';
      ov.textContent = item.oldVal;
      const arrow = document.createElement('span');
      arrow.className = 'val-arrow';
      arrow.textContent = '→ ' + u.deletedTag;
      btn.append(ov, arrow);
    } else if (item.newVal) {
      const arrow = document.createElement('span');
      arrow.className = 'val-arrow';
      arrow.textContent = u.addedTag + ' ';
      const nv = document.createElement('span');
      nv.className = 'val-new';
      nv.textContent = item.newVal;
      btn.append(arrow, nv);
    }

    li.appendChild(btn);
    list.appendChild(li);
  }
}

function buildBlockElement(blk, idx) {
  const u = ui();
  const div = document.createElement('div');
  div.className = `diff-block is-${blk.kind}`;
  div.dataset.blockIndex = String(idx);

  if (state.mode === 'split') {
    div.classList.add('split-row');
    const left = document.createElement('div');
    left.className = 'split-col';
    const right = document.createElement('div');
    right.className = 'split-col';

    if (blk.kind === 'ins') {
      const empty = document.createElement('span');
      empty.className = 'split-empty';
      empty.textContent = u.splitEmpty;
      left.appendChild(empty);
      appendSegments(right, blk.segments, 'ins');
    } else if (blk.kind === 'del') {
      appendSegments(left, blk.segments, 'del');
      const empty = document.createElement('span');
      empty.className = 'split-empty';
      empty.textContent = u.splitEmpty;
      right.appendChild(empty);
    } else {
      appendSegments(left, blk.segments, 'del');
      appendSegments(right, blk.segments, 'ins');
    }
    div.append(left, right);
  } else {
    appendSegments(div, blk.segments, null);
  }
  return div;
}

function renderResult() {
  const u = ui();
  const { blocks, changeCount, identical } = state.diffResult;
  renderSummary();

  el('diffStats').textContent = identical ? u.statsIdentical : u.statsChanged(changeCount);
  el('modeMerged').setAttribute('aria-pressed', String(state.mode === 'merged'));
  el('modeSplit').setAttribute('aria-pressed', String(state.mode === 'split'));
  el('onlyChanges').checked = state.onlyChanges;

  const board = el('diffBoard');
  board.textContent = '';

  if (identical) {
    const banner = document.createElement('div');
    banner.className = 'identical-banner';
    banner.textContent = u.identicalBanner;
    board.appendChild(banner);
    updateNavIndicator();
    return;
  }

  if (state.mode === 'split') {
    const head = document.createElement('div');
    head.className = 'split-header';
    const hOld = document.createElement('span');
    hOld.textContent = u.splitOldHead;
    const hNew = document.createElement('span');
    hNew.textContent = u.splitNewHead;
    head.append(hOld, hNew);
    board.appendChild(head);
  }

  let i = 0;
  while (i < blocks.length) {
    if (state.onlyChanges && blocks[i].kind === 'same') {
      const start = i;
      while (i < blocks.length && blocks[i].kind === 'same') i++;
      const hiddenBlocks = blocks.slice(start, i);
      const foldBtn = document.createElement('button');
      foldBtn.type = 'button';
      foldBtn.className = 'fold-btn';
      foldBtn.textContent = u.foldText(hiddenBlocks.length);
      foldBtn.onclick = () => {
        const frag = document.createDocumentFragment();
        hiddenBlocks.forEach((b, offset) => frag.appendChild(buildBlockElement(b, start + offset)));
        foldBtn.replaceWith(frag);
      };
      board.appendChild(foldBtn);
      continue;
    }
    board.appendChild(buildBlockElement(blocks[i], i));
    i++;
  }

  highlightActiveChange(false);
  updateNavIndicator();
}

function updateNavIndicator() {
  const total = state.changeBlockIndices.length;
  const pos = total > 0 && state.activeChangePos >= 0 ? state.activeChangePos + 1 : 0;
  el('changeIndicator').textContent = `${pos} / ${total}`;
  el('prevChange').disabled = total <= 1;
  el('nextChange').disabled = total <= 1;
}

function highlightActiveChange(shouldScroll) {
  for (const node of document.querySelectorAll('.diff-block.is-active')) {
    node.classList.remove('is-active');
  }
  if (state.activeChangePos < 0 || state.activeChangePos >= state.changeBlockIndices.length) return;
  const targetIdx = state.changeBlockIndices[state.activeChangePos];
  const node = document.querySelector(`.diff-block[data-block-index="${targetIdx}"]`);
  if (!node) return;
  node.classList.add('is-active');
  if (shouldScroll) {
    node.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function jumpToBlock(blockIndex) {
  const pos = state.changeBlockIndices.indexOf(blockIndex);
  if (pos !== -1) {
    state.activeChangePos = pos;
    updateNavIndicator();
  }
  highlightActiveChange(true);
}

function buildSummaryText() {
  const u = ui();
  const { keyChanges, changeCount } = state.diffResult;
  const lines = [u.copyHeader];
  keyChanges.forEach((item, idx) => {
    const label = u.kind[item.kind] || item.kind;
    if (item.oldVal && item.newVal) {
      lines.push(`${idx + 1}. [${label}] ${item.oldVal} → ${item.newVal}`);
    } else if (item.oldVal) {
      lines.push(`${idx + 1}. [${label}] ${item.oldVal} → ${u.deletedTag}`);
    } else if (item.newVal) {
      lines.push(`${idx + 1}. [${label}] ${u.addedTag} ${item.newVal}`);
    }
  });
  lines.push(u.copyFooter(keyChanges.length, changeCount));
  return lines.join('\n');
}

// Wire input events
for (const [which, inputEl, undoEl] of [
  ['old', oldInput, el('undoOld')],
  ['new', newInput, el('undoNew')]
]) {
  inputEl.addEventListener('input', () => {
    if (inputEl.value) undoEl.hidden = true;
    updateCounts();
    saveDraftIfEnabled();
    setStatus('');
  });
}

function bindClear(which, inputEl, clearBtn, undoBtn) {
  clearBtn.onclick = () => {
    if (!inputEl.value) return;
    state.lastCleared[which] = inputEl.value;
    inputEl.value = '';
    undoBtn.hidden = false;
    updateCounts();
    saveDraftIfEnabled();
    inputEl.focus();
  };
  undoBtn.onclick = () => {
    if (!state.lastCleared[which]) return;
    inputEl.value = state.lastCleared[which];
    state.lastCleared[which] = '';
    undoBtn.hidden = true;
    updateCounts();
    saveDraftIfEnabled();
  };
}

bindClear('old', oldInput, el('clearOld'), el('undoOld'));
bindClear('new', newInput, el('clearNew'), el('undoNew'));

function bindPaste(pasteBtn, inputEl) {
  pasteBtn.onclick = async () => {
    try {
      if (!navigator.clipboard?.readText) throw Error('No clipboard API');
      const text = await navigator.clipboard.readText();
      inputEl.value = text;
      updateCounts();
      saveDraftIfEnabled();
      setStatus('');
    } catch {
      setStatus(ui().pasteFailed);
      inputEl.focus();
    }
  };
}

bindPaste(el('pasteOld'), oldInput);
bindPaste(el('pasteNew'), newInput);

function bindImport(btn, fileInput, textEl) {
  btn.onclick = () => fileInput.click();
  fileInput.onchange = () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      textEl.value = String(reader.result || '');
      updateCounts();
      saveDraftIfEnabled();
      setStatus(ui().imported(file.name));
      fileInput.value = '';
    };
    reader.readAsText(file, 'UTF-8');
  };
}

bindImport(el('importOld'), el('fileOld'), oldInput);
bindImport(el('importNew'), el('fileNew'), newInput);

el('loadSample').onclick = () => {
  oldInput.value = SAMPLE_OLD;
  newInput.value = SAMPLE_NEW;
  el('undoOld').hidden = true;
  el('undoNew').hidden = true;
  updateCounts();
  saveDraftIfEnabled();
  setStatus('');
};

el('swapBtn').onclick = () => {
  const tmp = oldInput.value;
  oldInput.value = newInput.value;
  newInput.value = tmp;
  updateCounts();
  saveDraftIfEnabled();
  setStatus(ui().swapped);
};

el('compareBtn').onclick = runCompare;
backBtn.onclick = () => switchView('input');

el('modeMerged').onclick = () => {
  if (state.mode === 'merged') return;
  state.mode = 'merged';
  if (state.diffResult) renderResult();
};

el('modeSplit').onclick = () => {
  if (state.mode === 'split') return;
  state.mode = 'split';
  if (state.diffResult) renderResult();
};

el('onlyChanges').onchange = event => {
  state.onlyChanges = event.target.checked;
  if (state.diffResult) renderResult();
};

el('prevChange').onclick = () => {
  const total = state.changeBlockIndices.length;
  if (!total) return;
  state.activeChangePos = (state.activeChangePos - 1 + total) % total;
  updateNavIndicator();
  highlightActiveChange(true);
};

el('nextChange').onclick = () => {
  const total = state.changeBlockIndices.length;
  if (!total) return;
  state.activeChangePos = (state.activeChangePos + 1) % total;
  updateNavIndicator();
  highlightActiveChange(true);
};

el('copySummary').onclick = async () => {
  const btn = el('copySummary');
  const u = ui();
  const text = buildSummaryText();
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = u.copied;
    setTimeout(() => { btn.textContent = ui().copySummary; }, 1600);
  } catch {
    // Fallback copy via temporary textarea
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      btn.textContent = u.copied;
      setTimeout(() => { btn.textContent = ui().copySummary; }, 1600);
    } finally {
      ta.remove();
    }
  }
};

// Preferences inside Help dialog
el('prefStrict').onchange = event => {
  state.strict = event.target.checked;
  try { localStorage.setItem(STRICT_KEY, state.strict ? '1' : '0'); } catch {}
  if (state.view === 'result') runCompare();
};

el('prefPersist').onchange = event => {
  state.persist = event.target.checked;
  try { localStorage.setItem(PERSIST_KEY, state.persist ? '1' : '0'); } catch {}
  if (state.persist) saveDraftIfEnabled();
  else clearSavedDraft();
};

// Keyboard shortcut: Ctrl+Enter / Cmd+Enter to compare from input view
document.addEventListener('keydown', event => {
  if (state.view !== 'input' || dialog.open) return;
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault();
    runCompare();
  }
});

// Language & Help dialog
language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(LANG_KEY, choice);
    else localStorage.removeItem(LANG_KEY);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();
translate();

'use strict';

(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TextDiffEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {

  // Tokenize mixed Chinese/English/number text so numbers, amounts, dates,
  // and English words stay intact instead of splitting mid-number or mid-date.
  const TOKEN_RE = /(\d{2,4}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*[日號]|\d{1,2}\s*月\s*\d{1,2}\s*[日號]|\d+(?:,\d{3})*(?:\.\d+)?\s*[%％]|\d{2,4}[\/\-]\d{1,2}(?:[\/\-]\d{1,2})?|\d+(?:,\d{3})*(?:\.\d+)?|[A-Za-z]+(?:['’-][A-Za-z]+)*|\r?\n|[ \t]+|[\u4e00-\u9fff\u3400-\u4dbf]|.)/g;

  function tokenize(text) {
    if (!text) return [];
    return text.match(TOKEN_RE) || [];
  }

  // Normalize text in relaxed mode (default): collapse PDF copy-paste line breaks
  // inside paragraphs while keeping blank lines and clause headings as boundaries.
  const CLAUSE_HEAD_RE = /^(?:第[一二三四五六七八九十百千萬零〇\d]+[條款項節章]|[一二三四五六七八九十]+[、.]|\(\s*[一二三四五六七八九十\d]+\s*\)|（\s*[一二三四五六七八九十\d]+\s*）|\d+[、.)）]|[•·\-—]\s)/;

  function splitParagraphs(text, strict) {
    const clean = String(text || '').replace(/\r\n?/g, '\n');
    if (strict) {
      return clean === '' ? [] : clean.split('\n');
    }
    const rawLines = clean.split('\n');
    const paras = [];
    let buf = [];
    const flush = () => {
      if (!buf.length) return;
      const joined = buf.reduce((acc, line) => {
        if (!acc) return line;
        const prevChar = acc[acc.length - 1];
        const nextChar = line[0];
        const needSpace = /[A-Za-z0-9]$/.test(prevChar) && /^[A-Za-z0-9]/.test(nextChar);
        return acc + (needSpace ? ' ' : '') + line;
      }, '').replace(/[ \t\u3000]+/g, ' ').trim();
      if (joined) paras.push(joined);
      buf = [];
    };

    for (const raw of rawLines) {
      const trimmed = raw.replace(/[ \t\u3000]+/g, ' ').trim();
      if (!trimmed) {
        flush();
        continue;
      }
      if (buf.length && CLAUSE_HEAD_RE.test(trimmed)) {
        flush();
      }
      buf.push(trimmed);
    }
    flush();
    return paras;
  }

  // Generic LCS diff returning [{ type: 'same'|'del'|'ins', items: [...] }]
  // Uses common prefix/suffix trimming to stay fast on long contracts.
  function diffSequence(a, b) {
    let start = 0;
    let endA = a.length;
    let endB = b.length;
    while (start < endA && start < endB && a[start] === b[start]) start++;
    while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
      endA--;
      endB--;
    }

    const prefix = a.slice(0, start);
    const suffix = a.slice(endA);
    const midA = a.slice(start, endA);
    const midB = b.slice(start, endB);

    const ops = [];
    if (prefix.length) ops.push({ type: 'same', items: prefix });

    if (midA.length === 0 && midB.length > 0) {
      ops.push({ type: 'ins', items: midB });
    } else if (midB.length === 0 && midA.length > 0) {
      ops.push({ type: 'del', items: midA });
    } else if (midA.length > 0 && midB.length > 0) {
      const m = midA.length;
      const n = midB.length;
      // Guard against huge quadratic tables
      if (m * n > 900000) {
        ops.push({ type: 'del', items: midA });
        ops.push({ type: 'ins', items: midB });
      } else {
        const stride = n + 1;
        const dp = new Uint32Array((m + 1) * stride);
        for (let i = m - 1; i >= 0; i--) {
          const row = i * stride;
          const nextRow = (i + 1) * stride;
          for (let j = n - 1; j >= 0; j--) {
            if (midA[i] === midB[j]) {
              dp[row + j] = dp[nextRow + j + 1] + 1;
            } else {
              const down = dp[nextRow + j];
              const right = dp[row + j + 1];
              dp[row + j] = down >= right ? down : right;
            }
          }
        }
        let i = 0;
        let j = 0;
        const pushOp = (type, item) => {
          const last = ops[ops.length - 1];
          if (last && last.type === type) last.items.push(item);
          else ops.push({ type, items: [item] });
        };
        while (i < m && j < n) {
          if (midA[i] === midB[j]) {
            pushOp('same', midA[i]);
            i++;
            j++;
          } else if (dp[(i + 1) * stride + j] >= dp[i * stride + j + 1]) {
            pushOp('del', midA[i]);
            i++;
          } else {
            pushOp('ins', midB[j]);
            j++;
          }
        }
        while (i < m) pushOp('del', midA[i++]);
        while (j < n) pushOp('ins', midB[j++]);
      }
    }

    if (suffix.length) {
      const last = ops[ops.length - 1];
      if (last && last.type === 'same') last.items.push(...suffix);
      else ops.push({ type: 'same', items: suffix });
    }
    return ops;
  }

  function diffTokens(oldStr, newStr) {
    const a = tokenize(oldStr);
    const b = tokenize(newStr);
    const ops = diffSequence(a, b);
    return ops.map(op => ({ type: op.type, text: op.items.join('') }));
  }

  function splitSentences(text) {
    if (!text) return [];
    return text.match(/[^。！？；;]+[。！？；;]?/g) || [text];
  }

  function diffParagraphText(oldPara, newPara) {
    if (oldPara === newPara) return [{ type: 'same', text: oldPara }];
    const sA = splitSentences(oldPara);
    const sB = splitSentences(newPara);
    if (sA.length <= 1 && sB.length <= 1) {
      return diffTokens(oldPara, newPara);
    }
    const sentOps = diffSequence(sA, sB);
    const merged = [];
    const pushSeg = (type, text) => {
      if (!text) return;
      const last = merged[merged.length - 1];
      if (last && last.type === type) last.text += text;
      else merged.push({ type, text });
    };

    for (let i = 0; i < sentOps.length; i++) {
      const cur = sentOps[i];
      if (cur.type === 'same') {
        pushSeg('same', cur.items.join(''));
      } else if (cur.type === 'del' && sentOps[i + 1] && sentOps[i + 1].type === 'ins') {
        const delText = cur.items.join('');
        const insText = sentOps[i + 1].items.join('');
        for (const seg of diffTokens(delText, insText)) pushSeg(seg.type, seg.text);
        i++;
      } else {
        pushSeg(cur.type, cur.items.join(''));
      }
    }
    return merged;
  }

  // Extract key numeric/financial/date/percentage items from a text snippet.
  const EXTRACTORS = [
    {
      kind: 'money',
      re: /(?:(?:新臺幣|新台幣|台幣|人民幣|美金|美元|港幣|日圓|日幣|歐元|NT\$|NTD|USD|US\$|RMB|CNY|HK\$|JPY|\$)\s*\d+(?:,\d{3})*(?:\.\d+)?(?:\s*[萬億千百]?元整?|\s*[萬億])?|\d+(?:,\d{3})*(?:\.\d+)?\s*(?:[萬億千百]?元整?|萬|億)|[零壹貳參肆伍陸柒捌玖拾佰仟萬億]+元整?)/g
    },
    {
      kind: 'date',
      re: /(?:\d{2,4}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*[日號]|\d{2,4}[\/\-]\d{1,2}[\/\-]\d{1,2}|\d{1,2}\s*月\s*\d{1,2}\s*[日號]|\d{1,2}\/\d{1,2}(?!\d)|\d+(?:\.\d+)?\s*(?:個?工作日|個?營業日|個?工作天|天內?|日內?|個月|週|周|年內?))/g
    },
    {
      kind: 'percent',
      re: /(?:\d+(?:\.\d+)?\s*[%％]|百分之[零一二三四五六七八九十百點\d.]+|[一二三四五六七八九\d](?:\.\d)?\s*折)/g
    },
    {
      kind: 'number',
      re: /\d+(?:,\d{3})*(?:\.\d+)?/g
    }
  ];

  function extractKeyValues(text) {
    if (!text) return [];
    const occupied = [];
    const found = [];

    const overlaps = (start, end) => occupied.some(r => start < r.end && end > r.start);

    for (const { kind, re } of EXTRACTORS) {
      re.lastIndex = 0;
      let match;
      while ((match = re.exec(text)) !== null) {
        const start = match.index;
        const end = start + match[0].length;
        if (overlaps(start, end)) continue;
        occupied.push({ start, end });
        found.push({
          kind,
          raw: match[0].replace(/\s+/g, ' ').trim(),
          norm: match[0].replace(/[\s,，]/g, ''),
          index: start
        });
      }
    }
    found.sort((a, b) => a.index - b.index);
    return found;
  }

  function extractKeyChangesFromSegments(segments, blockIndex) {
    const items = [];
    // Group adjacent del/ins segments into local change windows, using short surrounding
    // context so units like "元" or "日" right next to a changed number are preserved.
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (seg.type === 'same') continue;

      let delChunk = '';
      let insChunk = '';
      const prevSame = i > 0 && segments[i - 1].type === 'same' ? segments[i - 1].text.slice(-8) : '';
      let j = i;
      while (j < segments.length && segments[j].type !== 'same') {
        if (segments[j].type === 'del') delChunk += segments[j].text;
        else if (segments[j].type === 'ins') insChunk += segments[j].text;
        j++;
      }
      const nextSame = j < segments.length && segments[j].type === 'same' ? segments[j].text.slice(0, 8) : '';
      i = j - 1;

      const oldContext = (delChunk ? prevSame + delChunk + nextSame : '');
      const newContext = (insChunk ? prevSame + insChunk + nextSame : '');
      const oldVals = delChunk ? extractKeyValues(oldContext).filter(v =>
        v.index + v.raw.length > prevSame.length && v.index < prevSame.length + delChunk.length
      ) : [];
      const newVals = insChunk ? extractKeyValues(newContext).filter(v =>
        v.index + v.raw.length > prevSame.length && v.index < prevSame.length + insChunk.length
      ) : [];

      // Pair by same kind first, then remaining unmatched values
      const usedNew = new Set();
      for (const ov of oldVals) {
        const matchIdx = newVals.findIndex((nv, idx) => !usedNew.has(idx) && nv.kind === ov.kind);
        if (matchIdx !== -1) {
          usedNew.add(matchIdx);
          const nv = newVals[matchIdx];
          if (ov.norm !== nv.norm) {
            items.push({
              kind: ov.kind,
              oldVal: ov.raw,
              newVal: nv.raw,
              blockIndex
            });
          }
        } else {
          items.push({
            kind: ov.kind,
            oldVal: ov.raw,
            newVal: null,
            blockIndex
          });
        }
      }
      for (let k = 0; k < newVals.length; k++) {
        if (usedNew.has(k)) continue;
        const nv = newVals[k];
        items.push({
          kind: nv.kind,
          oldVal: null,
          newVal: nv.raw,
          blockIndex
        });
      }
    }
    return items;
  }

  function compareTexts(oldText, newText, options = {}) {
    const strict = Boolean(options.strict);
    const oldParas = splitParagraphs(oldText, strict);
    const newParas = splitParagraphs(newText, strict);
    const paraOps = diffSequence(oldParas, newParas);

    const blocks = [];
    const keyChanges = [];
    let changeCount = 0;

    for (let i = 0; i < paraOps.length; i++) {
      const op = paraOps[i];
      if (op.type === 'same') {
        for (const text of op.items) {
          blocks.push({
            kind: 'same',
            oldText: text,
            newText: text,
            segments: [{ type: 'same', text }]
          });
        }
      } else if (op.type === 'del' && paraOps[i + 1] && paraOps[i + 1].type === 'ins') {
        const dels = op.items;
        const ins = paraOps[i + 1].items;
        const pairCount = Math.min(dels.length, ins.length);
        for (let k = 0; k < pairCount; k++) {
          const segments = diffParagraphText(dels[k], ins[k]);
          const blockIndex = blocks.length;
          blocks.push({
            kind: 'changed',
            oldText: dels[k],
            newText: ins[k],
            segments
          });
          changeCount++;
          keyChanges.push(...extractKeyChangesFromSegments(segments, blockIndex));
        }
        for (let k = pairCount; k < dels.length; k++) {
          const segments = [{ type: 'del', text: dels[k] }];
          const blockIndex = blocks.length;
          blocks.push({ kind: 'del', oldText: dels[k], newText: '', segments });
          changeCount++;
          keyChanges.push(...extractKeyChangesFromSegments(segments, blockIndex));
        }
        for (let k = pairCount; k < ins.length; k++) {
          const segments = [{ type: 'ins', text: ins[k] }];
          const blockIndex = blocks.length;
          blocks.push({ kind: 'ins', oldText: '', newText: ins[k], segments });
          changeCount++;
          keyChanges.push(...extractKeyChangesFromSegments(segments, blockIndex));
        }
        i++;
      } else if (op.type === 'del') {
        for (const text of op.items) {
          const segments = [{ type: 'del', text }];
          const blockIndex = blocks.length;
          blocks.push({ kind: 'del', oldText: text, newText: '', segments });
          changeCount++;
          keyChanges.push(...extractKeyChangesFromSegments(segments, blockIndex));
        }
      } else if (op.type === 'ins') {
        for (const text of op.items) {
          const segments = [{ type: 'ins', text }];
          const blockIndex = blocks.length;
          blocks.push({ kind: 'ins', oldText: '', newText: text, segments });
          changeCount++;
          keyChanges.push(...extractKeyChangesFromSegments(segments, blockIndex));
        }
      }
    }

    return {
      blocks,
      keyChanges,
      changeCount,
      identical: changeCount === 0
    };
  }

  return {
    tokenize,
    splitParagraphs,
    diffTokens,
    extractKeyValues,
    compareTexts
  };
});

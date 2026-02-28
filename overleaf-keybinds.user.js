// ==UserScript==
// @name         Overleaf CM6 Keybinds
// @namespace    https://overleaf.com/
// @version      0.3.1
// @description  Custom keybind expansions and placeholder navigation for Overleaf CM6.
// @match        https://www.overleaf.com/*
// @match        https://overleaf.com/*
// @run-at       document-end
// @inject-into  page
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// ==/UserScript==

(function () {
  'use strict';

  const STORAGE_KEY = 'overleafKeybindsConfig';
  const DEFAULT_PLACEHOLDER = '§';
  const HAS_GM_GET = typeof GM_getValue === 'function';
  const HAS_GM_SET = typeof GM_setValue === 'function';
  const HAS_GM_MENU = typeof GM_registerMenuCommand === 'function';
  const HAS_GM_STYLE = typeof GM_addStyle === 'function';

  const DEFAULT_KEYBINDS = [
    { trigger: '__', expansion: `_{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}`, useLeader: false },
    { trigger: '()', expansion: `(${DEFAULT_PLACEHOLDER})${DEFAULT_PLACEHOLDER}`, useLeader: false },
    { trigger: '[]', expansion: `[${DEFAULT_PLACEHOLDER}]${DEFAULT_PLACEHOLDER}`, useLeader: false },
    { trigger: '{}', expansion: `{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}`, useLeader: false },
    { trigger: '^^', expansion: `^{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}`, useLeader: false },
    { trigger: '$$', expansion: `$${DEFAULT_PLACEHOLDER}$${DEFAULT_PLACEHOLDER}`, useLeader: false },
    { trigger: '==', expansion: '&= ', useLeader: false },
    { trigger: '~~', expansion: '&\\approx ', useLeader: false },
    { trigger: '=~', expansion: '\\approx', useLeader: false },
    { trigger: '::', expansion: '\\dots', useLeader: false },
    {
      trigger: '((',
      expansion: `\\left( ${DEFAULT_PLACEHOLDER} \\right)${DEFAULT_PLACEHOLDER}`,
      useLeader: false,
    },
    {
      trigger: '||',
      expansion: `\\left| ${DEFAULT_PLACEHOLDER} \\right|${DEFAULT_PLACEHOLDER}`,
      useLeader: false,
    },

    {
      trigger: '[[',
      expansion: `\\left[ ${DEFAULT_PLACEHOLDER} \\right]${DEFAULT_PLACEHOLDER}`,
      useLeader: false,
    },
    {
      trigger: '{{',
      expansion: `\\left\\{ ${DEFAULT_PLACEHOLDER} \\right\\}${DEFAULT_PLACEHOLDER}`,
      useLeader: false,
    },
    { trigger: '^', expansion: `\\hat{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}` },
    { trigger: '_', expansion: `\\bar{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}` },
    { trigger: '6', expansion: '\\partial' },
    { trigger: '8', expansion: '\\infty' },
    {
      trigger: '/',
      expansion: `\\frac{${DEFAULT_PLACEHOLDER}}{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}`,
    },
    { trigger: '@', expansion: '\\circ' },
    { trigger: '0', expansion: '^\\circ' },
    { trigger: '=', expansion: '\\equiv' },
    { trigger: '\\', expansion: '\\setminus' },
    { trigger: '.', expansion: '\\cdot' },
    { trigger: '*', expansion: '\\times' },
    { trigger: '&', expansion: '\\wedge' },
    { trigger: '-', expansion: '\\bigcap' },
    { trigger: '+', expansion: '\\bigcup' },
    { trigger: '(', expansion: '\\subset' },
    { trigger: ')', expansion: '\\supset' },
    { trigger: '<', expansion: '\\le' },
    { trigger: '>', expansion: '\\ge' },
    { trigger: ',', expansion: '\\nonumber' },
    { trigger: '~', expansion: `\\tilde{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}` },
    { trigger: ';', expansion: `\\dot{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}` },
    { trigger: ':', expansion: `\\ddot{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}` },
    { trigger: '2', expansion: `\\sqrt{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}` },
    { trigger: '|', expansion: '\\Big|' },
    { trigger: 'a', expansion: '\\alpha' },
    { trigger: 'b', expansion: '\\beta' },
    { trigger: 'c', expansion: '\\chi' },
    { trigger: 'd', expansion: '\\delta' },
    { trigger: 'e', expansion: '\\varepsilon' },
    { trigger: 'f', expansion: '\\phi' },
    { trigger: 'g', expansion: '\\gamma' },
    { trigger: 'h', expansion: '\\eta' },
    { trigger: 'i', expansion: '\\iota' },
    { trigger: 'k', expansion: '\\kappa' },
    { trigger: 'l', expansion: '\\lambda' },
    { trigger: 'm', expansion: '\\mu' },
    { trigger: 'n', expansion: '\\nu' },
    { trigger: 'o', expansion: '\\omicron' },
    { trigger: 'p', expansion: '\\pi' },
    { trigger: 'q', expansion: '\\theta' },
    { trigger: 'r', expansion: '\\rho' },
    { trigger: 's', expansion: '\\sigma' },
    { trigger: 't', expansion: '\\tau' },
    { trigger: 'u', expansion: '\\upsilon' },
    { trigger: 'v', expansion: '\\varsigma' },
    { trigger: 'w', expansion: '\\omega' },
    { trigger: 'x', expansion: '\\xi' },
    { trigger: 'y', expansion: '\\psi' },
    { trigger: 'z', expansion: '\\zeta' },
    { trigger: 'A', expansion: '\\Alpha' },
    { trigger: 'B', expansion: '\\Beta' },
    { trigger: 'C', expansion: '\\Chi' },
    { trigger: 'D', expansion: '\\Delta' },
    { trigger: 'E', expansion: '\\Varepsilon' },
    { trigger: 'F', expansion: '\\Phi' },
    { trigger: 'G', expansion: '\\Gamma' },
    { trigger: 'H', expansion: '\\Eta' },
    { trigger: 'I', expansion: '\\Iota' },
    { trigger: 'K', expansion: '\\Kappa' },
    { trigger: 'L', expansion: '\\Lambda' },
    { trigger: 'M', expansion: '\\Mu' },
    { trigger: 'N', expansion: '\\Nu' },
    { trigger: 'O', expansion: '\\Omicron' },
    { trigger: 'P', expansion: '\\Pi' },
    { trigger: 'Q', expansion: '\\Theta' },
    { trigger: 'R', expansion: '\\Rho' },
    { trigger: 'S', expansion: '\\Sigma' },
    { trigger: 'T', expansion: '\\Tau' },
    { trigger: 'U', expansion: '\\Upsilon' },
    { trigger: 'V', expansion: '\\Varsigma' },
    { trigger: 'W', expansion: '\\Omega' },
    { trigger: 'X', expansion: '\\Xi' },
    { trigger: 'Y', expansion: '\\Psi' },
    { trigger: 'Z', expansion: '\\Zeta' },
    {
      trigger: 'M',
      expansion: `\\sum_{${DEFAULT_PLACEHOLDER}}^{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}`,
    },
    {
      trigger: 'I',
      expansion: `\\int_{${DEFAULT_PLACEHOLDER}}^{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}`,
    },
    { trigger: 'sum', expansion: `\\sum_{${DEFAULT_PLACEHOLDER}}^{${DEFAULT_PLACEHOLDER}}` },
    { trigger: 'int', expansion: `\\int_{${DEFAULT_PLACEHOLDER}}^{${DEFAULT_PLACEHOLDER}}` },
    { trigger: 'bf', expansion: `\\mathbf{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}` },
    { trigger: 'it', expansion: `\\textit{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}` },
    { trigger: 'rm', expansion: `\\mathrm{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}` },
    { trigger: 'C', expansion: `\\mathcal{${DEFAULT_PLACEHOLDER}}${DEFAULT_PLACEHOLDER}` },
  ];

  const DEFAULT_CONFIG = {
    leadingChar: "`",
    placeholder: DEFAULT_PLACEHOLDER,
    enableShiftTab: true,
    deletePlaceholderOnJump: false,
    cyclePlaceholderJump: false,
    keybinds: DEFAULT_KEYBINDS,
  };

  const state = {
    config: null,
    computed: null,
    attachedViews: new WeakSet(),
    attachedViewsList: [],
    domToView: new WeakMap(),
    wrapperToView: new WeakMap(),
    dispatchWrapped: new WeakSet(),
    dispatchProtoWrapped: new WeakSet(),
    updateProtoWrapped: new WeakSet(),
    bannerShown: false,
    suppressExpansion: false,
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getDefaultConfig() {
    return deepClone(DEFAULT_CONFIG);
  }

  function readStoredConfig() {
    let raw = null;
    if (HAS_GM_GET) {
      try {
        raw = GM_getValue(STORAGE_KEY);
      } catch (err) {
        raw = null;
      }
    }

    if (raw == null) {
      try {
        raw = localStorage.getItem(STORAGE_KEY);
      } catch (err) {
        raw = null;
      }
    }

    if (typeof raw === 'string') {
      try {
        raw = JSON.parse(raw);
      } catch (err) {
        raw = null;
      }
    }

    if (raw && typeof raw === 'object') {
      return raw;
    }

    return null;
  }

  function writeStoredConfig(config) {
    const data = JSON.stringify(config);
    if (HAS_GM_SET) {
      try {
        GM_setValue(STORAGE_KEY, data);
      } catch (err) {
        // ignore
      }
    }
    try {
      localStorage.setItem(STORAGE_KEY, data);
    } catch (err) {
      // ignore
    }
  }

  function normalizeKeybinds(keybinds) {
    if (!Array.isArray(keybinds)) {
      return [];
    }

    const map = new Map();
    for (const item of keybinds) {
      const trigger = String(item && item.trigger != null ? item.trigger : '').trim();
      if (!trigger) {
        continue;
      }
      const expansion = String(item && item.expansion != null ? item.expansion : '');
      const useLeader =
        item && typeof item.useLeader === 'boolean' ? item.useLeader : true;
      const key = `${useLeader ? '1' : '0'}|${trigger}`;
      if (map.has(key)) {
        map.delete(key);
      }
      map.set(key, { trigger, expansion, useLeader });
    }

    return Array.from(map.values());
  }

  function computeKeybinds(leadingChar, keybinds) {
    const patternMap = new Map();
    let maxPatternLen = 0;

    for (const { trigger, expansion, useLeader } of keybinds) {
      const prefix = useLeader ? leadingChar : '';
      const pattern = `${prefix}${trigger}`;
      if (!pattern) {
        continue;
      }
      patternMap.set(pattern, expansion);
      if (pattern.length > maxPatternLen) {
        maxPatternLen = pattern.length;
      }
    }

    const patternsSorted = Array.from(patternMap.keys()).sort((a, b) => b.length - a.length);

    return {
      patternMap,
      patternsSorted,
      maxPatternLen,
    };
  }

  function toNonEmptyString(value, fallback) {
    const str = String(value != null ? value : '').trim();
    return str.length > 0 ? str : fallback;
  }

  function normalizeConfig(raw) {
    const defaults = getDefaultConfig();
    const config = {
      leadingChar: toNonEmptyString(raw && raw.leadingChar, defaults.leadingChar),
      placeholder: toNonEmptyString(raw && raw.placeholder, defaults.placeholder),
      enableShiftTab:
        raw && typeof raw.enableShiftTab === 'boolean' ? raw.enableShiftTab : defaults.enableShiftTab,
      deletePlaceholderOnJump:
        raw && typeof raw.deletePlaceholderOnJump === 'boolean'
          ? raw.deletePlaceholderOnJump
          : defaults.deletePlaceholderOnJump,
      cyclePlaceholderJump:
        raw && typeof raw.cyclePlaceholderJump === 'boolean'
          ? raw.cyclePlaceholderJump
          : defaults.cyclePlaceholderJump,
      keybinds: normalizeKeybinds(raw && raw.keybinds ? raw.keybinds : defaults.keybinds),
    };

    const computed = computeKeybinds(config.leadingChar, config.keybinds);

    return { config, computed };
  }

  function setConfig(raw, save) {
    const normalized = normalizeConfig(raw);
    state.config = normalized.config;
    state.computed = normalized.computed;
    if (save) {
      writeStoredConfig(state.config);
    }
  }

  function loadConfig() {
    const stored = readStoredConfig();
    if (stored) {
      setConfig(stored, false);
    } else {
      setConfig(getDefaultConfig(), true);
    }
  }

  function showBanner(message) {
    if (state.bannerShown) {
      return;
    }
    state.bannerShown = true;

    const banner = document.createElement('div');
    banner.textContent = message;
    banner.id = 'olkb-banner';
    document.body.appendChild(banner);

    setTimeout(() => {
      banner.remove();
    }, 8000);
  }

  function findEditorViewFromElement(element) {
    if (!element || element.nodeType !== 1) {
      return null;
    }

    const editorEl = element.classList.contains('cm-editor')
      ? element
      : element.querySelector && element.querySelector('.cm-editor');

    if (!editorEl) {
      return null;
    }

    if (editorEl.cmView) {
      return editorEl.cmView;
    }

    const contentEl = editorEl.querySelector('.cm-content');
    if (contentEl && contentEl.cmView) {
      return contentEl.cmView;
    }

    const walker = document.createTreeWalker(editorEl, NodeFilter.SHOW_ELEMENT);
    let node = walker.currentNode;
    while (node) {
      if (node.cmView) {
        return node.cmView;
      }
      node = walker.nextNode();
    }

    let parent = editorEl.parentElement;
    while (parent) {
      if (parent.cmView) {
        return parent.cmView;
      }
      parent = parent.parentElement;
    }

    return null;
  }

  function findViewFromTarget(target) {
    if (!target || !(target instanceof Element)) {
      return null;
    }

    if (target.cmView) {
      return target.cmView;
    }

    const editorEl = target.closest('.cm-editor');
    if (editorEl) {
      if (editorEl.cmView) {
        return editorEl.cmView;
      }
      const contentEl = editorEl.querySelector('.cm-content');
      if (contentEl && contentEl.cmView) {
        return contentEl.cmView;
      }
      const walker = document.createTreeWalker(editorEl, NodeFilter.SHOW_ELEMENT);
      let node = walker.currentNode;
      while (node) {
        if (node.cmView) {
          return node.cmView;
        }
        node = walker.nextNode();
      }
    }

    let parent = target.parentElement;
    while (parent) {
      if (parent.cmView) {
        return parent.cmView;
      }
      parent = parent.parentElement;
    }

    return null;
  }

  function isEditorView(obj) {
    if (!obj || typeof obj !== 'object') {
      return false;
    }
    if (!obj.state || !obj.state.doc || !obj.state.selection) {
      return false;
    }
    if (!obj.dom || typeof obj.dispatch !== 'function') {
      return false;
    }
    return true;
  }

  function resolveEditorView(candidate) {
    if (!candidate || typeof candidate !== 'object') {
      return null;
    }

    if (state.wrapperToView.has(candidate)) {
      return state.wrapperToView.get(candidate);
    }

    if (isEditorView(candidate)) {
      state.wrapperToView.set(candidate, candidate);
      return candidate;
    }

    const direct =
      candidate.cmView ||
      candidate.view ||
      candidate.editorView ||
      candidate.editor ||
      candidate._view ||
      candidate._editorView;
    if (isEditorView(direct)) {
      state.wrapperToView.set(candidate, direct);
      return direct;
    }

    const visited = new WeakSet();
    const queue = [];
    queue.push(candidate);
    visited.add(candidate);

    let steps = 0;
    while (queue.length && steps < 200) {
      const current = queue.shift();
      steps += 1;

      if (isEditorView(current)) {
        state.wrapperToView.set(candidate, current);
        return current;
      }

      let keys;
      try {
        keys = Object.keys(current);
      } catch (err) {
        continue;
      }

      for (const key of keys) {
        if (key === 'parent' || key === 'owner' || key === 'dom' || key === 'contentDOM') {
          continue;
        }
        const value = current[key];
        if (!value || typeof value !== 'object') {
          continue;
        }
        if (visited.has(value)) {
          continue;
        }
        visited.add(value);
        queue.push(value);
      }
    }

    state.wrapperToView.set(candidate, null);
    return null;
  }

  function findFocusedView() {
    const active = document.activeElement;
    if (active) {
      const view = findViewFromTarget(active);
      if (view) {
        return view;
      }
    }

    const selection = document.getSelection ? document.getSelection() : null;
    if (selection && selection.anchorNode) {
      const node = selection.anchorNode;
      const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
      if (element) {
        const view = findViewFromTarget(element);
        if (view) {
          return view;
        }
      }
    }

    for (const view of state.attachedViewsList) {
      try {
        if (view && view.hasFocus) {
          return view;
        }
      } catch (err) {
        // ignore
      }
      if (view && view.dom && active && view.dom.contains(active)) {
        return view;
      }
    }

    return null;
  }

  function resolveViewForTarget(target, fallback) {
    const base = findViewFromTarget(target) || fallback || findFocusedView() || null;
    const resolved = resolveEditorView(base);
    if (!resolved) {
      return null;
    }

    if (target && target instanceof Element) {
      const current = state.domToView.get(target);
      if (current !== resolved) {
        state.domToView.set(target, resolved);
      }
    }

    if (!state.attachedViews.has(resolved)) {
      state.attachedViews.add(resolved);
      state.attachedViewsList.push(resolved);
      wrapDispatch(resolved);
      wrapPrototypes(resolved);
    }

    return resolved;
  }

  function attachToView(view) {
    if (!view || state.attachedViews.has(view)) {
      return;
    }

    state.attachedViews.add(view);
    state.attachedViewsList.push(view);

    wrapDispatch(view);
    wrapPrototypes(view);

    const targets = new Set();
    if (view.dom) {
      targets.add(view.dom);
    }
    if (view.contentDOM) {
      targets.add(view.contentDOM);
    }

    for (const target of targets) {
      state.domToView.set(target, view);
      target.addEventListener('input', handleInput, false);
      target.addEventListener('keydown', handleKeydown, true);
      target.addEventListener('keyup', handleKeyup, false);
    }
  }

  function wrapDispatch(view) {
    if (!view || state.dispatchWrapped.has(view)) {
      return;
    }

    const original = view.dispatch && view.dispatch.bind(view);
    if (typeof original !== 'function') {
      return;
    }

    state.dispatchWrapped.add(view);
    view.dispatch = (tr) => {
      const result = original(tr);
      if (!state.suppressExpansion) {
        defer(() => runExpansion(view));
      }
      return result;
    };
  }

  function wrapPrototypes(view) {
    if (!view) {
      return;
    }

    const proto = Object.getPrototypeOf(view);
    if (!proto) {
      return;
    }

    if (!state.dispatchProtoWrapped.has(proto) && typeof proto.dispatch === 'function') {
      const originalDispatch = proto.dispatch;
      state.dispatchProtoWrapped.add(proto);
      proto.dispatch = function (tr) {
        const result = originalDispatch.call(this, tr);
        if (!state.suppressExpansion) {
          defer(() => runExpansion(this));
        }
        return result;
      };
    }

    if (!state.updateProtoWrapped.has(proto) && typeof proto.update === 'function') {
      const originalUpdate = proto.update;
      state.updateProtoWrapped.add(proto);
      proto.update = function (update) {
        const result = originalUpdate.call(this, update);
        if (!state.suppressExpansion) {
          const targetView = getSafeViewForExpansion(this) || getSafeViewForExpansion(findFocusedView());
          defer(() => runExpansion(targetView));
        }
        return result;
      };
    }
  }

  function scanForEditors(root) {
    const nodes = root.querySelectorAll ? root.querySelectorAll('.cm-editor') : [];
    for (const node of nodes) {
      const view = findEditorViewFromElement(node);
      if (view) {
        attachToView(view);
      } else {
        showBanner('Overleaf Keybinds: CM6 view not detected yet.');
      }
    }
  }

  function observeEditors() {
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!node || node.nodeType !== 1) {
            continue;
          }

          const view = findEditorViewFromElement(node);
          if (view) {
            attachToView(view);
            continue;
          }

          if (node.querySelector) {
            const editor = node.querySelector('.cm-editor');
            if (editor) {
              const nestedView = findEditorViewFromElement(editor);
              if (nestedView) {
                attachToView(nestedView);
              } else {
                showBanner('Overleaf Keybinds: CM6 view not detected yet.');
              }
            }
          }
        }
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }

  function defer(fn) {
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => fn());
      return;
    }
    if (typeof queueMicrotask === 'function') {
      queueMicrotask(fn);
      return;
    }
    Promise.resolve().then(fn);
  }

  function shouldHandleInput(event) {
    if (event.isComposing) {
      return false;
    }

    if (event.inputType && !event.inputType.startsWith('insert')) {
      return false;
    }

    return true;
  }

  function handleInput(event) {
    const view = resolveViewForTarget(
      event.currentTarget,
      state.domToView.get(event.currentTarget)
    );
    if (!view || !state.config || !state.computed) {
      return;
    }

    if (!shouldHandleInput(event)) {
      return;
    }

    defer(() => runExpansion(view));
  }

  function handleKeyup(event) {
    const view = resolveViewForTarget(
      event.currentTarget,
      state.domToView.get(event.currentTarget)
    );
    if (!view || !state.config || !state.computed) {
      return;
    }

    if (event.isComposing) {
      return;
    }

    if (event.key === 'Tab' || event.key === 'Shift' || event.key === 'Control' || event.key === 'Alt') {
      return;
    }

    defer(() => runExpansion(view));
  }

  function handleDocumentKeyup(event) {
    if (!state.config || !state.computed) {
      return;
    }

    if (event.isComposing) {
      return;
    }

    if (event.key === 'Tab' || event.key === 'Shift' || event.key === 'Control' || event.key === 'Alt') {
      return;
    }

    const view = resolveViewForTarget(event.target, findFocusedView());
    if (!view) {
      return;
    }

    defer(() => runExpansion(view));
  }

  function getSafeViewForExpansion(view) {
    if (!view) {
      return null;
    }
    if (!view.state || !view.state.doc || !view.state.selection) {
      return null;
    }
    return view;
  }

  function runExpansion(view) {
    const safeView = getSafeViewForExpansion(view);
    if (!safeView || !state.config || !state.computed) {
      return;
    }

    let selection;
    let doc;
    try {
      selection = safeView.state.selection.main;
      doc = safeView.state.doc;
    } catch (err) {
      return;
    }

    const maxPatternLen = state.computed.maxPatternLen;
    if (maxPatternLen === 0) {
      return;
    }

    const cursor = selection.head;
    const lookback = maxPatternLen;
    const from = Math.max(0, cursor - lookback);
    const text = doc.sliceString(from, cursor);

    if (!selection.empty) {
      return;
    }

    let matchedPattern = null;
    for (const pattern of state.computed.patternsSorted) {
      if (text.endsWith(pattern)) {
        matchedPattern = pattern;
        break;
      }
    }

    if (!matchedPattern) {
      return;
    }

    const expansion = state.computed.patternMap.get(matchedPattern);
    if (typeof expansion !== 'string') {
      return;
    }

    const replaceFrom = cursor - matchedPattern.length;
    const placeholder = state.config.placeholder;
    const placeholderIndex =
      placeholder && placeholder.length > 0 ? expansion.indexOf(placeholder) : -1;

    let insertText = expansion;
    let selectionSpec;
    if (placeholderIndex >= 0) {
      const anchor = replaceFrom + placeholderIndex;
      if (state.config.deletePlaceholderOnJump) {
        insertText =
          expansion.slice(0, placeholderIndex) +
          expansion.slice(placeholderIndex + placeholder.length);
        selectionSpec = { anchor, head: anchor };
      } else {
        selectionSpec = { anchor, head: anchor + placeholder.length };
      }
    } else {
      const end = replaceFrom + expansion.length;
      selectionSpec = { anchor: end, head: end };
    }

    dispatchExpansion(safeView, {
      changes: { from: replaceFrom, to: cursor, insert: insertText },
      selection: selectionSpec,
      scrollIntoView: true,
    });
  }

  function dispatchExpansion(view, transaction) {
    state.suppressExpansion = true;
    try {
      view.dispatch(transaction);
    } finally {
      state.suppressExpansion = false;
    }
  }

  function handleKeydown(event) {
    const view = resolveViewForTarget(
      event.currentTarget,
      state.domToView.get(event.currentTarget)
    );
    if (!view || !state.config) {
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    if (event.shiftKey && !state.config.enableShiftTab) {
      return;
    }

    const placeholder = state.config.placeholder;
    if (!placeholder || placeholder.length === 0) {
      return;
    }

    const selection = view.state.selection.main;
    const docText = view.state.doc.toString();
    const indices = [];
    let searchFrom = 0;
    while (true) {
      const found = docText.indexOf(placeholder, searchFrom);
      if (found === -1) {
        break;
      }
      indices.push(found);
      searchFrom = found + placeholder.length;
    }
    if (indices.length === 0) {
      return;
    }

    const cursor = selection.head;
    let currentIndex = null;
    for (const idx of indices) {
      if (cursor >= idx && cursor <= idx + placeholder.length) {
        currentIndex = idx;
        break;
      }
    }

    let index = -1;
    if (event.shiftKey) {
      let start = selection.from - 1;
      if (selection.empty && currentIndex != null) {
        start = currentIndex - 1;
      }
      for (let i = indices.length - 1; i >= 0; i -= 1) {
        if (indices[i] <= start) {
          index = indices[i];
          break;
        }
      }
      if (index === -1 && state.config.cyclePlaceholderJump) {
        index = indices[indices.length - 1];
      }
    } else {
      let start = selection.to;
      if (selection.empty && currentIndex != null) {
        start = currentIndex + placeholder.length;
      }
      for (let i = 0; i < indices.length; i += 1) {
        if (indices[i] >= start) {
          index = indices[i];
          break;
        }
      }
      if (index === -1 && state.config.cyclePlaceholderJump) {
        index = indices[0];
      }
    }

    if (index === -1) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    if (state.config.deletePlaceholderOnJump) {
      view.dispatch({
        changes: { from: index, to: index + placeholder.length, insert: '' },
        selection: { anchor: index, head: index },
        scrollIntoView: true,
      });
    } else {
      view.dispatch({
        selection: { anchor: index, head: index + placeholder.length },
        scrollIntoView: true,
      });
    }
  }

  function createRow(trigger, expansion, useLeader) {
    const row = document.createElement('div');
    row.className = 'olkb-row';

    const triggerInput = document.createElement('input');
    triggerInput.type = 'text';
    triggerInput.value = trigger || '';
    triggerInput.placeholder = 'trigger';
    triggerInput.className = 'olkb-trigger';

    const expansionInput = document.createElement('input');
    expansionInput.type = 'text';
    expansionInput.value = expansion || '';
    expansionInput.placeholder = 'expansion';
    expansionInput.className = 'olkb-expansion';

    const leaderInput = document.createElement('input');
    leaderInput.type = 'checkbox';
    leaderInput.checked = useLeader !== false;
    leaderInput.className = 'olkb-leader';

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'olkb-remove';
    removeBtn.addEventListener('click', () => row.remove());

    row.appendChild(triggerInput);
    row.appendChild(expansionInput);
    row.appendChild(leaderInput);
    row.appendChild(removeBtn);

    return row;
  }

  function buildModal() {
    const overlay = document.createElement('div');
    overlay.id = 'olkb-overlay';
    overlay.innerHTML = `
      <div id="olkb-modal" role="dialog" aria-modal="true" aria-label="Overleaf Keybinds">
        <div class="olkb-header">
          <h2>Overleaf Keybinds</h2>
          <button type="button" id="olkb-close">×</button>
        </div>
        <div class="olkb-body">
          <label>
            Leading character
            <input type="text" id="olkb-leading" />
          </label>
          <label>
            Placeholder token
            <input type="text" id="olkb-placeholder" />
            <div class="olkb-hint">Tip: try ${DEFAULT_PLACEHOLDER} or \\placeholder{} (define it to empty).</div>
          </label>
          <label class="olkb-checkbox">
            <input type="checkbox" id="olkb-shifttab" />
            Enable Shift+Tab to jump backward
          </label>
          <label class="olkb-checkbox">
            <input type="checkbox" id="olkb-delete-on-jump" />
            Delete placeholder when jumped to
          </label>
          <label class="olkb-checkbox">
            <input type="checkbox" id="olkb-cycle-jump" />
            Cycle Tab jumps when at last placeholder
          </label>

          <div class="olkb-table">
            <div class="olkb-row olkb-row-head">
              <span>Trigger</span>
              <span>Expansion</span>
              <span>Leader</span>
              <span></span>
            </div>
            <div id="olkb-rows"></div>
            <button type="button" id="olkb-add">Add Row</button>
          </div>
        </div>
        <div class="olkb-footer">
          <button type="button" id="olkb-save">Save</button>
          <button type="button" id="olkb-cancel">Cancel</button>
          <button type="button" id="olkb-reset">Reset to Defaults</button>
          <button type="button" id="olkb-export">Export JSON</button>
          <button type="button" id="olkb-import">Import JSON</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const closeBtn = overlay.querySelector('#olkb-close');
    const cancelBtn = overlay.querySelector('#olkb-cancel');
    const addBtn = overlay.querySelector('#olkb-add');
    const saveBtn = overlay.querySelector('#olkb-save');
    const resetBtn = overlay.querySelector('#olkb-reset');
    const exportBtn = overlay.querySelector('#olkb-export');
    const importBtn = overlay.querySelector('#olkb-import');
    const rowsContainer = overlay.querySelector('#olkb-rows');

    function clearRows() {
      rowsContainer.innerHTML = '';
    }

    function populateRows(keybinds) {
      clearRows();
      keybinds.forEach((kb) =>
        rowsContainer.appendChild(createRow(kb.trigger, kb.expansion, kb.useLeader))
      );
    }

    function readConfigFromUI() {
      const leadingChar = overlay.querySelector('#olkb-leading').value;
      const placeholder = overlay.querySelector('#olkb-placeholder').value;
      const enableShiftTab = overlay.querySelector('#olkb-shifttab').checked;
      const deletePlaceholderOnJump = overlay.querySelector('#olkb-delete-on-jump').checked;
      const cyclePlaceholderJump = overlay.querySelector('#olkb-cycle-jump').checked;

      const keybinds = [];
      rowsContainer.querySelectorAll('.olkb-row').forEach((row) => {
        const trigger = row.querySelector('.olkb-trigger')?.value ?? '';
        const expansion = row.querySelector('.olkb-expansion')?.value ?? '';
        const useLeader = row.querySelector('.olkb-leader')?.checked ?? true;
        keybinds.push({ trigger, expansion, useLeader });
      });

      return { leadingChar, placeholder, enableShiftTab, deletePlaceholderOnJump, cyclePlaceholderJump, keybinds };
    }

    function applyConfigToUI(config) {
      overlay.querySelector('#olkb-leading').value = config.leadingChar;
      overlay.querySelector('#olkb-placeholder').value = config.placeholder;
      overlay.querySelector('#olkb-shifttab').checked = config.enableShiftTab;
      overlay.querySelector('#olkb-delete-on-jump').checked = Boolean(config.deletePlaceholderOnJump);
      overlay.querySelector('#olkb-cycle-jump').checked = Boolean(config.cyclePlaceholderJump);
      populateRows(config.keybinds);
    }

    function open() {
      applyConfigToUI(state.config || getDefaultConfig());
      overlay.classList.add('open');
    }

    function close() {
      overlay.classList.remove('open');
    }

    closeBtn.addEventListener('click', close);
    cancelBtn.addEventListener('click', close);
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) {
        close();
      }
    });

    addBtn.addEventListener('click', () => {
      rowsContainer.appendChild(createRow('', ''));
    });

    saveBtn.addEventListener('click', () => {
      const raw = readConfigFromUI();
      setConfig(raw, true);
      close();
    });

    resetBtn.addEventListener('click', () => {
      const defaults = getDefaultConfig();
      setConfig(defaults, true);
      applyConfigToUI(state.config);
    });

    exportBtn.addEventListener('click', () => {
      const raw = readConfigFromUI();
      const data = JSON.stringify(raw, null, 2);
      window.prompt('Copy your keybind config JSON:', data);
    });

    importBtn.addEventListener('click', () => {
      const data = window.prompt('Paste keybind config JSON:');
      if (!data) {
        return;
      }
      try {
        const parsed = JSON.parse(data);
        setConfig(parsed, true);
        applyConfigToUI(state.config);
      } catch (err) {
        window.alert('Invalid JSON.');
      }
    });

    return { open, close };
  }

  function installStyles() {
    const css = `
      #olkb-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.35);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 999999;
        font-family: "Segoe UI", Tahoma, sans-serif;
      }
      #olkb-overlay.open {
        display: flex;
      }
      #olkb-modal {
        background: #ffffff;
        color: #1c1c1c;
        width: min(860px, 92vw);
        max-height: 80vh;
        overflow: auto;
        border-radius: 12px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        padding: 18px 20px 20px;
      }
      .olkb-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .olkb-header h2 {
        font-size: 18px;
        margin: 0;
      }
      #olkb-close {
        border: none;
        background: transparent;
        font-size: 22px;
        cursor: pointer;
      }
      .olkb-body label {
        display: flex;
        flex-direction: column;
        font-size: 13px;
        margin-bottom: 12px;
        gap: 6px;
      }
      .olkb-body input[type="text"] {
        padding: 8px 10px;
        border: 1px solid #d6d6d6;
        border-radius: 6px;
        font-size: 13px;
      }
      .olkb-hint {
        color: #666;
        font-size: 12px;
      }
      .olkb-checkbox {
        flex-direction: row;
        align-items: center;
        gap: 8px;
      }
      .olkb-table {
        margin-top: 10px;
        border-top: 1px solid #eee;
        padding-top: 12px;
      }
      .olkb-row {
        display: grid;
        grid-template-columns: 1fr 2fr 90px auto;
        gap: 10px;
        align-items: center;
        margin-bottom: 8px;
      }
      .olkb-leader {
        justify-self: center;
      }
      .olkb-row-head {
        font-weight: 600;
        color: #444;
      }
      .olkb-remove {
        background: #f1f1f1;
        border: none;
        border-radius: 6px;
        padding: 6px 10px;
        cursor: pointer;
      }
      #olkb-add {
        background: #1b5cff;
        color: #fff;
        border: none;
        border-radius: 6px;
        padding: 7px 12px;
        cursor: pointer;
      }
      .olkb-footer {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: flex-end;
        margin-top: 16px;
      }
      .olkb-footer button {
        border: none;
        border-radius: 6px;
        padding: 8px 12px;
        cursor: pointer;
        background: #1b5cff;
        color: #fff;
      }
      .olkb-footer button#olkb-cancel,
      .olkb-footer button#olkb-reset,
      .olkb-footer button#olkb-export,
      .olkb-footer button#olkb-import {
        background: #e6e6e6;
        color: #111;
      }
      #olkb-banner {
        position: fixed;
        right: 18px;
        bottom: 18px;
        background: #1c1c1c;
        color: #fff;
        padding: 10px 14px;
        border-radius: 8px;
        font-size: 12px;
        z-index: 999999;
        opacity: 0.9;
      }
    `;

    if (HAS_GM_STYLE) {
      GM_addStyle(css);
      return;
    }

    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
  }

  function initUI() {
    installStyles();
    const modal = buildModal();

    if (HAS_GM_MENU) {
      GM_registerMenuCommand('Overleaf Keybinds...', () => modal.open());
    }

    document.addEventListener(
      'keydown',
      (event) => {
        if (event.code === 'KeyK' && event.ctrlKey && event.altKey) {
          event.preventDefault();
          modal.open();
        }
      },
      true
    );

    return modal;
  }

  function init() {
    loadConfig();
    const modal = initUI();

    const api = {
      getConfig: () => deepClone(state.config),
      openUI: () => modal.open(),
    };

    window.OverleafKeybinds = api;

    if (document.body) {
      document.addEventListener('keyup', handleDocumentKeyup, true);
      observeEditors();
      scanForEditors(document);
    } else {
      window.addEventListener('DOMContentLoaded', () => {
        document.addEventListener('keyup', handleDocumentKeyup, true);
        observeEditors();
        scanForEditors(document);
      });
    }
  }

  init();
})();

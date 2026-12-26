import json
import pathlib

css_dir = pathlib.Path("css")
styles = {p.stem: p.read_text(encoding="utf-8").strip() for p in sorted(css_dir.glob("*.css"))}

template = r"""// ==UserScript==
// @name         Universal AMOLED #000000 Master
// @namespace    https://github.com/Jld111/hermit-styles
// @version      2.1.0
// @match        *://*/*
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/Jld111/hermit-styles/main/dist/universal-amoled.user.js
// @downloadURL  https://raw.githubusercontent.com/Jld111/hermit-styles/main/dist/universal-amoled.user.js
// ==/UserScript==
(function () {
  'use strict';
  const STYLES = __STYLES__;
  const h = location.hostname.toLowerCase();

  function injectCSS(css) {
    if (!css) return;
    const apply = () => {
      let el = document.getElementById('amoled-master-theme');
      if (!el) {
        el = document.createElement('style');
        el.id = 'amoled-master-theme';
        (document.head || document.documentElement).appendChild(el);
      }
      el.textContent = css;
    };
    if (document.head || document.documentElement) apply();
    else document.addEventListener('DOMContentLoaded', apply, { once: true });
  }

  const key =
    h.includes('facebook.com') ? 'facebook' :
    h.includes('gemini.google.com') ? 'gemini' :
    h.includes('chatgpt.com') ? 'chatgpt' :
    h.includes('claude.ai') ? 'claude' :
    h.includes('github.com') ? 'github' :
    h.includes('reddit.com') ? 'reddit' :
    h.includes('aistudio.google.com') ? 'aistudio' :
    h.includes('mathworks.com') ? 'matlab' :
    h.includes('hcmus.edu.vn')
      ? ((h.includes('moodle') || h.includes('courses') || h.includes('elearning')) ? 'moodle' : 'portal')
      : null;

  if (!key || !STYLES[key]) return;
  injectCSS(STYLES[key]);

  if (key === 'facebook') {
    const nukeAds = () => {
      const rail = document.querySelector('div[data-pagelet="RightRail"], div[role="complementary"]');
      if (!rail) return;
      rail.querySelectorAll('a[target="_blank"], a[href*="l.facebook.com"]').forEach(a => {
        const card = a.closest('div[class*="x1n2onr6"]') || a.parentElement?.parentElement;
        if (card) card.style.setProperty('display', 'none', 'important');
      });
      rail.querySelectorAll('span, h3, div').forEach(el => {
        if (el.children.length === 0) {
          const t = el.textContent.trim().toLowerCase();
          if (t === 'sponsored' || t === 'được tài trợ') {
            const blk = el.closest('div[class*="x1n2onr6"]') || el.parentElement;
            if (blk) blk.style.setProperty('display', 'none', 'important');
          }
        }
      });
    };
    let timer = null;
    const schedule = () => {
      if (timer) return;
      timer = setTimeout(() => { nukeAds(); timer = null; }, 350);
    };
    const attach = () => {
      nukeAds();
      const rail = document.querySelector('div[data-pagelet="RightRail"], div[role="complementary"]');
      if (rail && !rail.dataset.amoledObs) {
        rail.dataset.amoledObs = '1';
        new MutationObserver(schedule).observe(rail, { childList: true, subtree: true });
      }
    };
    const start = () => {
      attach();
      setTimeout(attach, 1500);
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
  }
})();
"""

out = pathlib.Path("dist/universal-amoled.user.js")
out.write_text(template.replace("__STYLES__", json.dumps(styles, ensure_ascii=False)), encoding="utf-8")
print(f"Built {out} ({out.stat().st_size} bytes) with {len(styles)} themes: {', '.join(styles.keys())}")

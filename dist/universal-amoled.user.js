// ==UserScript==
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
  const STYLES = {"aistudio": ":root, html, body, ms-app, main, mat-sidenav-container, mat-sidenav-content,\nheader, ms-header, ms-toolbar, .toolbar-container, ms-chunk-editor,\nms-chunk-editor section.chunk-editor-main, ms-chat-bottom-overlay,\nms-prompt-box, .prompt-box-container, ms-chat-turn, .layout-wrapper {\n  --mat-sidenav-container-background-color: #000 !important;\n  --color-v3-surface: #000 !important;\n  background: #000 !important;\n  background-color: #000 !important;\n}\nms-chat-bottom-overlay {\n  backdrop-filter: none !important;\n  border-radius: 0 !important;\n}\nms-frozen-lake-overlay {\n  display: none !important;\n}\nms-prompt-box textarea, pre, code {\n  background-color: #0a0a0a !important;\n}", "chatgpt": ":root, html.dark, body {\n  --main-surface-primary: #000 !important;\n  --main-surface-secondary: #080808 !important;\n  --main-surface-tertiary: #121212 !important;\n  --sidebar-surface-primary: #000 !important;\n  --sidebar-surface-secondary: #0a0a0a !important;\n  --composer-surface: #0c0c0c !important;\n  background-color: #000 !important;\n}\nmain, nav, header, footer { background-color: #000 !important; }\npre { background-color: #0a0a0a !important; border: 1px solid #1c1c1c !important; }", "claude": ":root, html, body {\n  --bg-000: #000 !important;\n  --bg-100: #000 !important;\n  --bg-200: #080808 !important;\n  --bg-300: #111 !important;\n  background-color: #000 !important;\n}\nmain, nav, aside, header { background-color: #000 !important; }\npre { background-color: #0a0a0a !important; border: 1px solid #1c1c1c !important; }", "facebook": ":root, html.__fb-dark-mode, [data-color-scheme=\"dark\"] {\n  --surface-background: #000 !important;\n  --primary-background: #000 !important;\n  --secondary-background: #000 !important;\n  --base-wash: #000 !important;\n  --wash: #000 !important;\n  --web-wash: #000 !important;\n  --card-background: #000 !important;\n  --card-background-flat: #000 !important;\n  --card-background-raised: #080808 !important;\n  --header-background: #000 !important;\n  --nav-bar-background: #000 !important;\n  --nav-bar-background-gradient: linear-gradient(to top, #000, #000) !important;\n  --messenger-card-background: #000 !important;\n  --messenger-reply-background: #0a0a0a !important;\n  --popover-background: #060606 !important;\n  --comment-background: #0c0c0c !important;\n  --secondary-button-background: #141414 !important;\n  --secondary-button-background-floating: #141414 !important;\n  --background-deemphasized: #0a0a0a !important;\n  --hosted-view-selected-state: #121212 !important;\n  --hover-overlay: rgba(255, 255, 255, 0.06) !important;\n  --divider: #1a1a1a !important;\n  --media-inner-border: rgba(255, 255, 255, 0.08) !important;\n  --glimmer-base-opaque: #121212 !important;\n  --overlay-alpha-80: rgba(0, 0, 0, 0.85) !important;\n}\n\nhtml, body, #root, div[id^=\"mount_0_0\"], div[role=\"main\"],\ndiv[data-pagelet=\"root\"], div[data-pagelet=\"page\"],\ndiv[data-pagelet=\"LeftRail\"], div[data-pagelet=\"RightRail\"],\ndiv[role=\"navigation\"], div[role=\"complementary\"],\ndiv[role=\"banner\"], div[role=\"dialog\"], div[role=\"menu\"], div[role=\"listbox\"],\nheader, div[data-pagelet=\"NavBar\"], div[role=\"feed\"] > div,\ndiv[role=\"article\"], div[data-pagelet=\"FeedUnit\"], div[data-pagelet=\"Stories\"] {\n  background-color: #000 !important;\n}\n\ndiv[data-pagelet=\"Reels_Feed\"],\ndiv[aria-label=\"Reels and short videos\"],\ndiv[aria-label=\"Reels và video ngắn\"],\ndiv[data-pagelet=\"RightRail\"] a[target=\"_blank\"],\ndiv[data-pagelet=\"RightRail\"] a[href*=\"l.facebook.com\"] {\n  display: none !important;\n}\n\n* {\n  scrollbar-width: thin !important;\n  scrollbar-color: #222 #000 !important;\n}", "gemini": ":root, html, body, main, mat-sidenav-container, mat-sidenav-content,\n.conversation-container, header, nav {\n  --gm3-sys-color-background: #000 !important;\n  --gm3-sys-color-surface: #000 !important;\n  --gm3-sys-color-surface-container-lowest: #000 !important;\n  --gm3-sys-color-surface-container-low: #060606 !important;\n  --gm3-sys-color-surface-container: #0a0a0a !important;\n  --gm3-sys-color-surface-container-high: #111 !important;\n  --bard-color-surface: #000 !important;\n  background-color: #000 !important;\n}\n.input-area-container, rich-textarea, pre, code {\n  background-color: #0a0a0a !important;\n}", "github": ":root, [data-color-mode=\"dark\"] {\n  --bgColor-default: #000 !important;\n  --bgColor-muted: #080808 !important;\n  --bgColor-inset: #000 !important;\n  --color-canvas-default: #000 !important;\n  --color-canvas-subtle: #080808 !important;\n  --color-canvas-inset: #000 !important;\n}\nhtml, body, header, main { background-color: #000 !important; }", "matlab": "html, body, .mw-content, main, header, nav {\n  background-color: #000 !important;\n  color: #e5e5e5 !important;\n  border-color: #1f1f1f !important;\n}\npre, code { background-color: #0a0a0a !important; }", "moodle": "html, body, #page, #page-wrapper, #region-main, .navbar, .drawer,\n.course-section, .activity-item, footer {\n  background-color: #000 !important;\n  color: #e5e5e5 !important;\n  border-color: #1c1c1c !important;\n}\n.card, .box, .well, .list-group-item {\n  background-color: #080808 !important;\n  color: #e5e5e5 !important;\n  border-color: #1f1f1f !important;\n}\na { color: #7cb7ff !important; }\ninput, textarea, select {\n  background-color: #0d0d0d !important;\n  color: #fff !important;\n  border-color: #2a2a2a !important;\n}", "portal": "html, body, main, header, nav, footer, .container, .wrapper, .content {\n  background-color: #000 !important;\n  color: #e5e5e5 !important;\n  border-color: #1f1f1f !important;\n}\n.card, .panel, .modal-content, table, tr, td, th {\n  background-color: #060606 !important;\n  color: #e5e5e5 !important;\n  border-color: #1f1f1f !important;\n}\na { color: #7cb7ff !important; }\ninput, select, textarea {\n  background-color: #0d0d0d !important;\n  color: #fff !important;\n  border-color: #2a2a2a !important;\n}", "reddit": ":root, html, html.theme-dark, body, shreddit-app, faceplate-app {\n  --color-neutral-background: #000 !important;\n  --color-neutral-background-weak: #000 !important;\n  --color-neutral-background-medium: #050505 !important;\n  --color-neutral-background-strong: #000 !important;\n  --color-neutral-background-hover: #0d0d0d !important;\n  --color-neutral-background-selected: #111 !important;\n  --color-neutral-background-container: #000 !important;\n  --color-neutral-background-container-strong: #050505 !important;\n  --color-neutral-background-container-hidden: #000 !important;\n  --color-neutral-background-gilded: #050505 !important;\n  --color-secondary-background: #000 !important;\n  --color-secondary-background-hover: #0d0d0d !important;\n  --color-canvas: #000 !important;\n  --color-card-background: #000 !important;\n  --color-tone-7: #000 !important;\n  --color-tone-6: #0a0a0a !important;\n  --shreddit-content-background: #000 !important;\n  background-color: #000 !important;\n}\nhtml, body, main, aside, header, nav, shreddit-app, shreddit-feed,\nshreddit-post, reddit-header-large, reddit-header-small,\nleft-nav-top-section, #right-sidebar-container, #left-sidebar-container {\n  background-color: #000 !important;\n}\nshreddit-ad-post, shreddit-comments-page-ad, faceplate-tracker[noun=\"promoted_post\"] {\n  display: none !important;\n}"};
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

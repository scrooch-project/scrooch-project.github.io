---
title: Edit Footer Links
sidebar_position: 7
---

# 🔗 Edit Footer Links

You can replace the footer links (such as “TurboWarp Packager” or “Source Code”) with your own.

## Steps

1. Open all three files:
   - `js/editor.js`
   - `js/player.js`
   - `js/fullscreen.js`
2. Press **Ctrl + F** and search for:

   ```text
   TurboWarp Packager
   ```

3. Look for code similar to this:

   ```js
   href: "https://docs.turbowarp.org/embedding"
   }, 'Embedding'),
   /*#_PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("a", {
     href: "https://docs.turbowarp.org/url-parameters"
   }, 'URL Parameters'),
   /*#_PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("a", {
     href: "https://github.com/TurboWarp/scratch-gui"
   }, 'Source Code'),
   ```

4. Change the text after each `href` to whatever you want users to see.
5. Update each `href` to your own link if needed.

⚠️ **Important:** Don’t delete the whole JSX block. Just update the link names and URLs.

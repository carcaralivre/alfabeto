# Alfabeto

Sort the current window’s tabs by domain, from A to Z. An extension for Firefox.

## Features

- **Domains**: tabs are put together by domain, without “www.” (www.google.com and google.com go together; mail.google.com doesn’t).
- **Order**: domains with fewer tabs come first, then A to Z. Within a domain, tabs are sorted by title.
- **Containers**: tabs that are still tied follow the order of your containers in Firefox’s settings, with the ones outside any container first.
- **Other pages** (`about:`, `file:`, `moz-extension:`…) go to the start.
- **Pinned tabs** don’t move.
- **Tab groups** are sorted on the inside and stay where they are. Loose tabs between groups are sorted among themselves.

## Usage

- **Click** the toolbar button, or press **⌘⇧.** (Ctrl+Shift+. on Windows and Linux), to sort the window’s tabs.
- To change the shortcut, go to `about:addons` → gear menu → **Manage Extension Shortcuts**.

## Privacy

No data leaves the browser.

## Development

```sh
npm ci --ignore-scripts   # install web-ext, in its locked version
npm test                  # run the tests
npm run lint              # validate the extension
npm run build             # build the .zip in web-ext-artifacts/
```

## Publishing

Raise `version` in `manifest.json` in the pull request. When it reaches `main`, GitHub Actions runs the checks and publishes the new version, with the listing in `store/amo.json`, on addons.mozilla.org.

## License

[MPL 2.0](LICENSE)

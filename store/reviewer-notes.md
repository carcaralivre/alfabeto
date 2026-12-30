# Alfabeto: notes for AMO

The name, summary, description and categories are in `amo.json`, and `publish.yml` sends them with each version. The rest is set by hand in the Developer Hub.

- Icon: `icons/alfabeto.png`, sent by `store-icon.yml`
- Screenshots: 1) The tab strip before sorting; 2) The tab strip after sorting

## Notes to the reviewer

Sorts the current window's tabs by domain when the toolbar button is clicked or its shortcut is pressed. No network, no storage, no content scripts, no build step.

- Background (`background.js`, `rules.js`): `tabs.query` and `tabs.move`, plus `tabs.group` and `tabs.ungroup` to preserve tab groups.
- Background (`icon.js`): paints the toolbar icon with the theme's icon color (`theme.getCurrent`, `action.setIcon`).

Permissions: `tabs` for titles and addresses; `contextualIdentities` only to read the order of the containers, which settles ties.

// Sorts the window's tabs when the toolbar button is clicked or its
// shortcut is pressed. Pinned tabs stay put.

import { sortTabs, splitRuns } from "./rules.js";

browser.action.onClicked.addListener(async ({ windowId }) => {
  const [tabs, containers] = await Promise.all([
    browser.tabs.query({ windowId, pinned: false }),
    // Rejects when containers are turned off in Firefox; there is nothing to order then.
    browser.contextualIdentities.query({}).catch(() => []),
  ]);
  const containerIds = containers.map(container => container.cookieStoreId);

  for (const run of splitRuns(tabs)) {
    const ids = sortTabs(run, containerIds).map(tab => tab.id);
    if (ids.every((id, i) => id === run[i].id)) continue;
    await browser.tabs.move(ids, { index: run[0].index });
    // tabs.move may change group membership at a group's edges; restore it.
    if (run[0].groupId !== -1) {
      await browser.tabs.group({ groupId: run[0].groupId, tabIds: ids });
    } else {
      const moved = await Promise.all(ids.map(id => browser.tabs.get(id)));
      const regrouped = moved.filter(tab => tab.groupId !== -1).map(tab => tab.id);
      if (regrouped.length) await browser.tabs.ungroup(regrouped);
    }
  }
});

// Alfabeto's pure rules: no DOM and no browser.*, so `npm test` can cover them.

const collator = new Intl.Collator("pt-BR", { sensitivity: "base", numeric: true });

export function domain(tab) {
  const url = URL.parse(tab.url);
  return url && /^https?:$/.test(url.protocol) ? url.hostname.replace(/^www\./, "") : "";
}

// Domains with fewer tabs first, then by domain without "www.", then by title.
// Pages without a web domain (about:, file:, moz-extension:…) come first. Tabs
// still tied follow the order of their containers in Firefox's settings, with the
// ones outside any container first.
export function sortTabs(tabs, containerIds = []) {
  const domains = new Map(tabs.map(tab => [tab.id, domain(tab)]));
  const count = new Map();
  for (const name of domains.values()) count.set(name, (count.get(name) ?? 0) + 1);
  const size = tab => (domains.get(tab.id) ? count.get(domains.get(tab.id)) : 0);
  const container = tab => containerIds.indexOf(tab.cookieStoreId);
  return tabs.toSorted((a, b) =>
    size(a) - size(b)
    || collator.compare(domains.get(a.id), domains.get(b.id))
    || collator.compare(a.title, b.title)
    || container(a) - container(b));
}

// Each tab group, or run of ungrouped tabs, is sorted on its own.
export function splitRuns(tabs) {
  const runs = [];
  for (const tab of tabs) {
    const run = runs.at(-1);
    if (run?.[0].groupId === tab.groupId) run.push(tab);
    else runs.push([tab]);
  }
  return runs;
}

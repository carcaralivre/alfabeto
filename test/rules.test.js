import test from "node:test";
import assert from "node:assert/strict";
import { domain, sortTabs, splitRuns } from "../rules.js";

const tab = (id, url, title = "Title", cookieStoreId = "firefox-default", groupId = -1) => ({ id, url, title, cookieStoreId, groupId });
const ids = tabs => tabs.map(({ id }) => id);

test("domains ignore www. and exist only for web pages", () => {
  assert.equal(domain(tab(1, "https://www.google.com/a")), "google.com");
  assert.equal(domain(tab(1, "https://mail.google.com/")), "mail.google.com");
  assert.equal(domain(tab(1, "about:config")), "");
  assert.equal(domain(tab(1, "")), "");
});

test("domains with fewer tabs come first, then A to Z, then by title", () => {
  assert.deepEqual(ids(sortTabs([
    tab(1, "https://b.com/", "Two"), tab(2, "https://c.com/"), tab(3, "https://www.b.com/", "One"),
    tab(4, "https://a.com/"), tab(5, "about:config"), tab(6, "https://b.com/", "Item 10"), tab(7, "https://b.com/", "Item 9"),
  ])), [5, 4, 2, 7, 6, 3, 1]);
});

test("containers settle ties, in the order of Firefox's settings", () => {
  const url = "https://a.com/";
  const order = ["firefox-container-3", "firefox-container-1"];
  const tabs = [
    tab(1, url, "Same", "firefox-container-1"), tab(2, url, "Same", "firefox-container-3"), tab(3, url, "Same"),
    tab(4, url, "Earlier", "firefox-container-1"), tab(5, url, "Same", "firefox-container-3"),
  ];
  assert.deepEqual(ids(sortTabs(tabs, order)), [4, 3, 2, 5, 1]);
  // Without containers, tied tabs keep their order.
  assert.deepEqual(ids(sortTabs(tabs)), [4, 1, 2, 3, 5]);
});

test("groups and the tabs between them are separate runs", () => {
  const tabs = [-1, -1, 7, 7, -1, 8].map((groupId, id) => tab(id, "https://a.com/", "Title", "firefox-default", groupId));
  assert.deepEqual(splitRuns(tabs).map(ids), [[0, 1], [2, 3], [4], [5]]);
});

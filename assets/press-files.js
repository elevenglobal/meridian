const pressFiles = document.getElementById("press-files");
const pressProgress = document.getElementById("press-files-progress");
const pressSearch = document.getElementById("press-files-search");
const pressFilter = document.getElementById("press-files-filter");
const pressList = document.getElementById("press-files-list");
const pressMore = document.getElementById("press-files-more");
const pressResults = document.getElementById("press-files-results");
const pressDossierBase = "https://www.idf.il/en/mini-sites/the-press-files/";
const pressLabels = {
  confirmed: "Combat role verified at death",
  supported: "CPJ finding",
  acknowledged: "Claimed by armed wing",
  unresolved: "Unresolved",
  pending: "Pending",
};
const pressOutcomeOrder = Object.keys(pressLabels);

function pressNode(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function pressLink(label, url) {
  const link = pressNode("a", label);
  link.href = url;
  if (link.origin !== window.location.origin) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
}

function pressCase(row) {
  const item = document.createElement("li");
  const detail = document.createElement("details");
  const summary = document.createElement("summary");
  summary.append(pressNode("strong", row.name));
  if (!pressFilter.value) summary.append(pressNode("span", pressLabels[row.outcome]));
  detail.append(summary);
  if (row.idfEvidence?.role) {
    const claim = pressNode("p", "");
    claim.append(pressNode("strong", "IDF assessment"), document.createTextNode(" · " + row.idfEvidence.role));
    detail.append(claim);
  }
  if (row.idfEvidence?.record && !row.idfEvidence.link) {
    detail.append(pressNode("p", "The IDF dossier links a record it says it recovered."));
  }
  if (row.notice) {
    const notice = pressNode("p", "");
    notice.append(
      pressNode("strong", row.notice.issuer + " · " + row.notice.date),
      document.createTextNode(" · " + row.notice.claim)
    );
    detail.append(notice);
  }
  if (row.note || row.outcome === "pending") {
    detail.append(pressNode("p", row.note || "Individual review pending."));
  }
  detail.append(pressLink("IDF dossier", pressDossierBase + row.dossier + "/"));
  if (row.idfEvidence?.link) detail.append(pressLink("IDF-published record", row.idfEvidence.link));
  if (row.notice) detail.append(pressLink("Source for group notice", row.notice.source));
  for (const [label, url] of row.sources || []) {
    detail.append(pressLink(label, url));
  }
  item.append(detail);
  return item;
}

async function loadPressFiles() {
  const response = await fetch("data/journalist-press-files.json", { cache: "no-cache" });
  if (!response.ok) throw new Error("Could not load the review");
  const rows = await response.json();
  for (const row of rows) {
    row.outcome ||= "pending";
  }
  rows.sort((a, b) =>
    pressOutcomeOrder.indexOf(a.outcome) - pressOutcomeOrder.indexOf(b.outcome) ||
    Number(Boolean(b.note)) - Number(Boolean(a.note)) ||
    Number(Boolean(b.idfEvidence?.record)) - Number(Boolean(a.idfEvidence?.record))
  );

  const pending = rows.filter(row => row.outcome === "pending").length;
  pressProgress.textContent = pending
    ? `${rows.length - pending} of ${rows.length} cases screened · ${pending} pending`
    : `Public-source screening complete for all ${rows.length} cases`;
  pressFilter.querySelector('option[value="pending"]').hidden = !pending;
  for (const outcome of ["confirmed", "supported", "acknowledged", "unresolved"]) {
    document.getElementById("press-" + outcome).textContent =
      rows.filter(row => row.outcome === outcome).length;
  }
  pressFiles.querySelector(".press-files-counts").hidden = false;
  const noticeCount = rows.filter(row => row.notice).length;
  if (noticeCount) {
    document.getElementById("press-notice-count").textContent =
      `${noticeCount} armed-wing acknowledgments`;
  }
  const outcome = new URLSearchParams(location.search).get("outcome");
  if (pressOutcomeOrder.includes(outcome) || outcome === "notice") {
    pressFilter.value = outcome;
    pressFiles.querySelector("details").open = true;
  }

  let limit = 20;
  function render() {
    const query = pressSearch.value.trim().toLowerCase();
    const results = rows.filter(row =>
      (!pressFilter.value || (pressFilter.value === "notice" ? row.notice : row.outcome === pressFilter.value)) &&
      [row.name, ...(row.aliases || [])].some(name => name.toLowerCase().includes(query))
    );
    pressList.replaceChildren(...results.slice(0, limit).map(pressCase));
    pressResults.textContent = results.length
      ? `Showing ${Math.min(limit, results.length)} of ${results.length}`
      : "No matching cases";
    pressMore.hidden = results.length <= limit;
  }

  function reset() {
    limit = 20;
    render();
  }

  pressSearch.addEventListener("input", reset);
  pressFilter.addEventListener("change", reset);
  pressMore.addEventListener("click", () => {
    const lastCase = pressList.children.length;
    limit += 20;
    render();
    pressList.children[lastCase]?.querySelector("summary").focus();
  });
  render();
}

loadPressFiles().catch(() => {
  pressProgress.textContent = "The case list could not be loaded. Reload the page to try again.";
});

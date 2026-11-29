const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
async function loadJson(path){const response=await fetch(path,{cache:'no-store'});if(!response.ok)throw Error(`${path}: ${response.status}`);return response.json()}
function renderFinding(finding){const sources=(finding.sources||[]).map(source=>`<li><a href="${esc(source.url)}" target="_blank" rel="noreferrer">${esc(source.publisher)} — ${esc(source.title)}</a><span>${esc(source.evidence_role)} · ${esc(source.independence)}</span></li>`).join('');return `<article class="finding"><div class="finding-meta"><span>${esc(finding.id)}</span><b>${esc(finding.determination)}</b></div><blockquote>${esc(finding.claim)}</blockquote><div class="finding-body"><div><span>Assessment</span><p>${esc(finding.reasoning)}</p></div><div><span>Limitations</span><p>${esc(finding.limitations)}</p></div></div><details><summary>View preserved sources</summary><ul>${sources}</ul></details></article>`}

function groupFindings(findings) {
  const topics = new Map();
  for (const finding of findings) {
    const {id, title} = finding.topic ?? {id: 'other', title: 'Other findings'};
    if (!topics.has(id)) topics.set(id, {title, findings: []});
    topics.get(id).findings.push(finding);
  }
  return [...topics].sort(([, left], [, right]) => left.title.localeCompare(right.title));
}

Promise.all([loadJson('data/manifest.json'), loadJson('data/findings.json')]).then(([manifest, payload]) => {
  const findings = payload.findings || [];
  const topics = groupFindings(findings);
  document.querySelector('#data-source').textContent = manifest.data_source;
  document.querySelector('#digest').textContent = manifest.findings_sha256;
  document.querySelector('#findings').hidden = !findings.length;
  const findingSections = [];
  for (const [id, topic] of topics) {
    const anchor = `topic-${encodeURIComponent(id)}`;
    findingSections.push(`<section id="${anchor}" class="findings-topic" aria-labelledby="${anchor}-title"><h3 id="${anchor}-title">${esc(topic.title)}</h3>${topic.findings.map(renderFinding).join('')}</section>`);
  }
  document.querySelector('#findings-list').innerHTML = findingSections.join('');
}).catch(error => {
  document.querySelector('#findings').hidden = false;
  document.querySelector('#findings-list').innerHTML = `<div class="empty-release error"><h3>The release manifest could not be loaded.</h3><p>${esc(error.message)}</p></div>`;
});

<p align="center">
  <a href="https://elevenglobal.net/meridian/">
    <img src="./assets/meridian-logo.jpg" width="740" alt="Meridian by Eleven Global · Israel–Gaza Public Explorer">
  </a>
</p>

<h1 align="center">Meridian Public Explorer</h1>

<p align="center">Investigations into the Israel–Gaza conflict by Eleven Global.</p>

<p align="center">
  <strong><a href="https://elevenglobal.net/meridian/">Open the Explorer</a></strong>
  &nbsp;·&nbsp; <a href="#investigations">Investigations</a>
  &nbsp;·&nbsp; <a href="#public-data">Public data</a>
  &nbsp;·&nbsp; <a href="#run-locally">Run locally</a>
</p>

The Explorer traces claims about wartime photographs, civilian deaths, aid access, and military conduct to the records behind them. Case write-ups show where accounts agree, where they differ, and what remains unresolved.

The November 2026 release covers **382 Getty cases** across **3,049 photo listings** and screens **170 entries on the IDF’s Press Files roster**.

## Investigations

| Investigation | Evidence covered |
| --- | --- |
| [Getty photographic authenticity](https://elevenglobal.net/meridian/getty-review.html) | Caption checks, image provenance, and [evacuation notice evidence](https://elevenglobal.net/meridian/getty-review.html?evidence=prior-notice#cases). |
| [Civilian infrastructure destruction](https://elevenglobal.net/meridian/infra-review.html) | Timelines, before-and-after imagery, and damage assessments. |
| [ICC war-crimes allegations](https://elevenglobal.net/meridian/icc-review.html) | Warrant status, public court filings, and incident reviews. |
| [Humanitarian aid restrictions](https://elevenglobal.net/meridian/aid-review.html) | Aid crossings, food distribution, and evidence of deprivation. |
| [Reported civilian casualties](https://elevenglobal.net/meridian/casualty-review.html) | Gaza and October 7 death records, incident checks, and list revisions. |
| [Reported child casualties](https://elevenglobal.net/meridian/child-review.html) | Age checks and casualty record matches. |
| [Hospital attacks](https://elevenglobal.net/meridian/hospital-review.html) | Military-use claims, evacuation warnings, and impact on care. |
| [Journalist deaths](https://elevenglobal.net/meridian/journalist-review.html) | Reported deaths and evidence about targeting, affiliation, and combat roles. |
| [Human shield allegations](https://elevenglobal.net/meridian/shield-review.html) | Survivor accounts, evacuation checks, and evidence linking civilians to specific incidents. |

## Public data

| File | Contents |
| --- | --- |
| [Getty review](data/getty-review.json) | Case outcomes, notes, source links, and coverage. |
| [Journalist Press Files review](data/journalist-press-files.json) | Roster screening, attributed claims, and case evidence. |
| [Release manifest](data/manifest.json) | Export details, coverage, and checksums. |
| [Formal claim audits](data/findings.json) | Released records from the formal claim registry. |

The full investigation write-ups and citations are in the site’s HTML. The repository contains the published static site, with the linked data, styles, scripts, and local artwork. The internal Workbench and evidence archive are kept separately.

Third-party imagery is credited on the relevant pages. Publisher-hosted images, maps, and videos load from their original hosts.

## Run locally

Run this command from the repository root, then open [the local homepage](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

The site runs directly from these files. The local web server allows the interactive reviews to load their JSON data.

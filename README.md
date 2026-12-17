# Alexander M. Webb

## EscapeMetric — engineering escape rooms (Version 2)

**[Play the live demo (legacy Breakout URL; no sign-in)](https://breakout-dynamicconstructor.elvenlavender5.chatgpt.site)** · [Game source](docs/breakout.html) · [Reproducible tests](docs/breakout-test.cjs)

EscapeMetric (formerly Breakout) is the working brand for an original AI-assisted, resume-aligned technical practice game. The existing public demo is an early prototype for a planned commercial technical training and assessment platform; paid memberships, verified credentials and employer licensing are not yet available. Every room and tier is available immediately: 20 technical missions with two written evidence/diagnostic responses and one programming objective per mission (60 objectives). No multiple-choice questions. All code tests must pass to obtain the exit key.

| Room | Technical focus |
|---|---|
| Silent Breach | Authentication logs, unique-account aggregation, rolling windows, alert suppression |
| Database Lockdown | Exact lookup logic, input validation, allowlists and multi-tenant authorization |
| Broken Trust | JavaScript/DOM trust boundaries, link validation, rendering policy and regression gates |
| Ghost Network | Offline inventory differences, subnet reasoning, packet summaries and partial collection |
| Mission Control | Velocity, acceleration, signed drag, numerical integration and telemetry disagreement |

The browser interprets a restricted JavaScript expression subset without executing arbitrary code, opening network connections or targeting real systems. One public example and additional unseen client-side test cases must pass. Demo mode is untimed; training and assessment are timed, and assessment disables hints. All scores and exportable results are self-reported; fixtures and solutions are inspectable in the public source and are not tamper-proof or a credential.

Verification: `node docs/breakout-test.cjs` checks 103 programming fixtures, rejects 20 hard-coded public-example solutions and 11 unsupported execution/property attempts, validates 60 room/tier/mode engine paths, and simulates 20 complete gameplay paths. The repository filenames, version-2 report schema and saved progress identifier retain their legacy names for compatibility. The coding extensions in the linked repositories remain separate. Alexander's personal contributions and attempts are not claimed as complete.

## Original technical simulation workbench

**[Download/open the browser simulation source](docs/index.html)** · [Unified five-mission workbench](https://github.com/DynamicConstructor/DynamicConstructor/blob/main/docs/index.html)

For a no-install local demo, download the HTML file (use GitHub's download/raw-file control), then open the saved file in a modern browser. Alternatively, clone this repository and open `docs/index.html`. GitHub's source viewer does not execute the HTML. No server, external packages, or paid CI is needed.

Select a mission, fixture tier and mode, then start. Inspect fictional evidence, answer three technical objectives, submit for automatic scoring and export a JSON report. Training/demo mode includes explanations; assessment mode withholds them until submission. Each mission also links to a separate real coding extension in its source repository. Higher tiers vary evidence parameters in this initial release; original advanced coding scenarios are still to be added.

The simulation is safe for static hosting: no real targets, live SQL execution, untrusted HTML rendering or external network requests. Intentionally vulnerable original exercises remain local-only. Browser scores are self-reported, not identity-verified or evidence of independent authorship. No personal completion is claimed.


**Computer Science Graduate · Junior IT / Security Candidate · Python and Systems Troubleshooting**

Cum laude B.S. Computer Science graduate (Fayetteville State University, 2024; GPA 3.6) with hands-on computer assembly, Windows/Linux troubleshooting, router setup, virtual machines, controlled cybersecurity exercises, and academic simulation development.

- **Location:** Charlotte, North Carolina area
- **Focus:** Entry-level IT support, systems/network operations, and junior security analysis
- **Contact:** [Email](mailto:alexwebbness@gmail.com)

## Portfolio at a glance

These **AI-assisted educational repositories** contain independently reproducible examples, synthetic data, and tests. As of November 8, 2026, **65 automated checks passed in the cloud environment** (22 + 11 + 10 + 10 + 12). GitHub Actions remains unavailable due an account billing restriction; these are **not** GitHub-hosted passing checks. Alexander's independent implementation and personal evidence will be documented separately as completed.

| Project | What it demonstrates | Cloud tests |
|---|---|---:|
| [Security Log Analyzer](https://github.com/DynamicConstructor/security-log-analyzer) | CSV/JSONL parsing, sliding-window authentication triage, heuristic alerts, JSON/Markdown/HTML reporting, four synthetic scenarios, reproducible timing benchmark | 22 |
| [SQL Injection Lab](https://github.com/DynamicConstructor/sql-injection-lab) | Local-only SQLite vulnerable-versus-parameterized queries and loopback web comparison | 11 |
| [XSS Rendering Security Lab](https://github.com/DynamicConstructor/xss-rendering-security-lab) | Unsafe HTML parsing vs safe literal text rendering in three local browser contexts | 10 |
| [Network Recon Report Analyzer](https://github.com/DynamicConstructor/network-recon-report-analyzer) | Offline Nmap XML and synthetic Ethernet/IPv4 packet metadata, protocol/port summaries | 10 |
| [Rocket Telemetry Simulator](https://github.com/DynamicConstructor/rocket-telemetry-simulator) | Simplified 1D vertical-flight model, CSV telemetry, SVG plots, thrust/drag comparisons | 12 |

## Technical background

- **Security and networks:** Kali Linux, Burp Suite, Nmap, Wireshark, security concepts, authorized training environments
- **Programming:** Python, JavaScript, C#, Java, SQL, HTML/CSS, Git
- **Systems:** PC assembly/repair, Windows setup, BIOS troubleshooting, Linux, routers, virtual machines, connectivity diagnostics

## Separate academic work

The original rocket simulation capstone calculated velocity, drag, acceleration, and flight time and visualized metrics. That original school project must be documented using genuine original code/screenshots; it is **not** the newly built Python educational simulator above.

## How to review the portfolio

Start with the **Security Log Analyzer** README and its [case study](https://github.com/DynamicConstructor/security-log-analyzer/blob/main/docs/CASE-STUDY.md). Each repository includes a run guide, automated tests, synthetic fixtures, and scope limitations. All intentional security weaknesses are confined to local educational demonstrations; no private business systems or client data are included.

**In progress:** Alexander's own reproduction screenshots, original commits, and personal technical explanations. These will be presented only once actually completed.

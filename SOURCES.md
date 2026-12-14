# ros2prism page: sources and numerical provenance

This page uses files actually read and commands actually executed. Full original paths are retained in the working folder's `evidence/source-map.json`; this distributable manifest omits workstation paths and machine identities. Original repositories, reference pages and research data were read only.

## Current live example

The live example was measured on 2026-12-02 (Asia/Seoul), using two Linux x86_64 laptops, ROS 2 Humble, Fast DDS 2.6.12 and UDP over Wi-Fi. The CLI was the staged 0.3.4 bundle. Each condition has one 20-second recording per host. This is an exploratory debugging reproduction, not a performance certification or a statistically repeated benchmark.

The C++ publisher's configured period is 50 ms (20 Hz). The busy receiver runs a separate timer every 250 ms that sleeps for 120 ms on the same single-threaded executor. The baseline uses the same receiver with the blocking timer disabled. Application Deadline is 100 ms; no finite application Lifespan was configured. The 30 ms age threshold is a separate, explicitly selected offline analysis budget. Trace preparation and capture start/end times differ slightly across hosts.

Live evidence exchange was enabled; host-sync evidence was disabled. No clock service, Wi-Fi setting or qdisc was configured by this task. The application UDP profile restricts traffic to the Wi-Fi address; route and socket evidence are retained. Observed clock evidence also includes management traffic and live exchange, so this is not a traffic-free measurement of observer overhead.

## Claim and number map

| Page content / values | File actually read | Interpretation |
|---|---|---|
| Product scope, ROS 2, no tracing edits to applications, inherited topic/Hz/bandwidth/delay/recorder/GUI features | Repository `README.md`, supplied brief, CLI and GUI source | Capabilities with the documented boundary and middleware limitations. The deliberate busy timer is workload code, not required tracing instrumentation. |
| Humble/Jazzy, x86_64/aarch64, GTK 3, X11, bundle 0.3.4, checksum/install/uninstall | `QUICKSTART.ko.md`, bundle install/uninstall scripts, executed help | Platform and installation identifiers; no public Trace download is assumed. |
| 10-second GUI capture, 20-second live trace, 30-second general example | GUI `topic_monitor.rs`; `h_control.py`; guide and trace help | Observation durations and example settings, not latency guarantees. |
| Date, two hosts, configured 20 Hz / 50 ms, 120 ms every 250 ms, 100 ms Deadline, 30 ms analysis budget, 20 s window | `measurement-record.json`; `live_demo.cpp`; capture and merge command logs | Settings for this reproduction. Public summary: `assets/data/live-session.json`. |
| Baseline: 416 callbacks; 368 on time, 15 late, 26 undecidable, 7 unlinked | Receiving-host `baseline-merge.stdout.txt`; `baseline-decisions.jsonl` | Actual merge performed on the receiving laptop. The three timed verdicts total 409. Unlinked is separate and is never treated as success. |
| Busy run: 406 callbacks; 241 on time, 160 late, 5 unlinked; 82 callbacks without a take | `live-h-busy-merge.stdout.txt`; `busy-decisions.jsonl` | The three timed outcomes cover 401 linked deliveries. Timer callbacks are not subscription deliveries. |
| Sample 1: 0.579–14.942 ms; sample 3: 40.562–54.837 ms; sample 14: 16.463–30.257 ms | Baseline decisions, rows 1, 3, 14 | First occurrence of each timed outcome, not representative percentiles. Exact endpoints divided by 1,000,000 and rounded to three decimals. Public CSV preserves unrounded values and unlinked rows. |
| Hero and archived busy-run layer figure: network 9.34 ms (n=399), receiver kernel 0.11 ms (n=402), receive wait 75.47 ms (n=160), executor scheduling 0.04 ms (n=242), take/dispatch 0.04 ms (n=402) | Busy merge `nic RESOLVED midpoint` p50; receiving-host `busy-replay.stdout.txt` p50 lines | Independent medians, each with its own eligible population. Network uses resolved NIC crossings; receive wait is the `middleware.udp_free` branch. These values must not be added. Exact values in `live-layer-case.csv`: 9.3402, 0.1113, 75.4715, 0.0391, 0.041 ms. |
| Baseline no-wake branch n=3; busy branch n=160 | Receiving-host baseline/busy replay, `middleware.udp_free` | The baseline branch is too sparse for a general speed ratio. Both complete layer summaries are in `live-receiver-layers.csv`. |
| End-to-end midpoint p95: 32.17 → 98.83 ms; NIC-network midpoint p95: 31.21 → 13.40 ms | Baseline/busy merge outputs, `RESOLVED midpoint` lines | Exact values 32.1737 / 98.8293 and 31.2093 / 13.3993 ms. Resolved e2e populations: 348 / 401; resolved NIC populations: 336 / 399. Different clock widths and populations; no universal improvement or regression claim. |
| Baseline network 339 resolved / 70 unresolved; e2e 348 resolved / 61 unresolved | Receiving-host `baseline-merge.stdout.txt` | Segment resolution differs from age-budget verdicts. Preserve both classifications. |
| Zero collector-dropped and kernel-lost records in both local replays | Receiving-host baseline/busy replay tail lines | Loss counters for these local captures only. They do not imply complete cross-host linkage or universal zero overhead. |
| QoS JSON excerpt: period_us=100000, late publisher=0, late delivery=4, lost=0, e2e_us=null | Receiving-host `topic-contract.stdout.txt` | A transient query before the paired baseline recording. Period violations and age verdicts answer different questions. Public excerpt removes identifiers. |
| Live GUI: mean age 43.21 ms, mean bounds 40.27–46.15 ms, network 18.72 ms, middleware receive 23.39 ms, 205 samples, 0 lost events; all other visible UI values | Original GUI `frame-0000.xwd` and the full framebuffer recording | Separate 10-second GUI window of the busy workload. Values are transcribed from real UI pixels; no values are composited. The detailed tree retains its observed/merged/unseen/excluded counts. GUI and CLI windows must not be combined numerically. |
| Live video: frames 0–39, two captured frames per second, matching playback rate; image 1440×900, video 1280×800 | `gui-live.json`, raw `gui-live.tar`, video conversion command | A continuous excerpt. Crop removes the unused black display margin. This excerpt never shows the address-bearing clock panel; raw full captures remain private working evidence. |
| Terminal animation and downloadable transcript, including record counts and layer quantiles | Actual publisher/subscriber trace output, receiving-host merge, baseline/busy local replays | Output is excerpted and rewrapped. Role comments and command prompts are editorial. Animation timing is illustrative. Machine identities and original paths are not rendered. |
| 92.8%, 86.9%, 76.6%, 82.3% archived layer shares; three runs each | `figure4_shares_J_rc5.csv`, M03 cap/loss/cpu/busy rows; update sections 0.1 and 3.1 | Rounded from 92.780, 86.868, 76.554, 82.263. Archived preliminary results, separate from the fresh case. Whiskers are original lower/upper bounds, not confidence intervals. |
| 3,000 Hz observation envelope | `RC5_MANUSCRIPT_UPDATE.md` section 2.3; ready document; final `EnvelopeRate` macro | Maximum tested rate without observer loss in that archived sweep. Higher rates lost events. Not a general overhead guarantee. |
| 62.5–68.2 MiB, six runs, 200 nodes/host, two hosts | Update section 0; ready document `ExpScaleRss` | Rounded from OS RSS min/max 62.48/68.24 MiB, not the internal memory ledger. |
| 24 two-host scale runs, finite intervals for eligible deliveries, no observed loss | Update section 0; ready document eight completed two-host cells × three runs | Archived preliminary coverage. Finite intervals do not imply on-time verdicts. Incomplete four-host conditions are excluded. |
| Message path, clock confinement and three-state rules | `fig_overview.pdf`, `fig_method.pdf`; CLI and GUI source | Redrawn conceptual SVGs. Animation speed and geometry do not encode measured duration. Older result PDFs were read but not used for numerical claims. |
| Axes, ticks, dimensions, animation durations, version identifiers, command flags | Figure scripts and page implementation; source media; executed help | Presentation scaffolding or identifiers, not additional experimental measurements. |

The visible integer in ROS 2, architecture names, percentile labels and sample row numbers are identifiers or display scaffolding. No invented stars, downloads, throughput counters or live performance guarantees appear.

## Reproduce the figures

Run `python assets/plot_results.py` and `python assets/plot_live_case.py` with Matplotlib and Pillow. Both read adjacent sanitized CSV files and write local SVG/PDF/PNG and grayscale previews. No external fonts or assets are fetched. The live case bars start at zero; no rows are smoothed or presented as additive components.

## Primary comparison references

- ROS topic tools: https://github.com/ros2/ros2cli/tree/rolling/ros2topic
- ROS tracing: https://github.com/ros2/ros2_tracing
- CARET: https://tier4.github.io/caret_doc/main/
- Wireshark: https://www.wireshark.org/docs/wsug_html_chunked/ChapterIntroduction.html

These describe the questions each tool answers, not a measured ranking. Installed ROS topic `hz.py` and `delay.py` were also read locally. No blanket application-rebuild claim is made about other tools.


## Redesign: diagram, single message and scenario figures

The original figure generator was consulted. Its `span_groups`, `share_bars` and `rq1` definitions establish stacked scenario columns in path order, direct percentage labels, total mean age above each column, and network-interval whiskers. A byte-preserving private working copy is retained. `assets/plot_scenarios.py` adapts these mechanics to the web with system typography, muted publisher/receiver ramps and responsive panels. Original files were not edited. The original figure's expected-value inputs and the older rate/cost figures are not presented as new measurements.

| New display | Source and derivation | Scope |
|---|---|---|
| Archived scenario columns: baseline, bandwidth limit, packet loss, cross traffic, CPU load, busy executor; all printed means, shares and bounds | `figure4_shares_J_rc5.csv`, group M03; sanitized copy `assets/data/scenario-layers.csv` | Same eight layers and arithmetic means across three runs as update section 0.1. Zero send queue is structurally absent for this synchronous path. The seven nonzero layers keep their original order. Percentages are computed from layer mean / sum of layer means. |
| Totals above archived bars: 0.48, 3.87, 47.38, 3.02, 1.81, 2.55 ms | M03 `layer_sum_ms` values rounded to two decimals by `plot_scenarios.py` | Preliminary archived experiments. The cross-traffic network upper bound extends beyond 100%; it remains visible. Whiskers are clock-related bounds, never confidence intervals. |
| Live Wi-Fi stacked columns: 15.54 and 35.46 ms; every layer percentage and whisker | Original paired baseline/busy MCAPs, original paired CSVs, native timeline boundary export; `live-common-population.csv`, `live-scenario-layers.csv` | This is an additional common-population analysis of existing captures. It does not replace the earlier independent median summaries. |
| Live common populations: 333 baseline and 397 busy deliveries | `live-common-population-scope.json`; working `redesign_data.py` | Require exact writer/sample linkage, one receiver delivery, all needed local boundaries, resolved age and NIC interval, no merged network crossing. Of 409 paired baseline rows, exclude 7 merged, 66 unresolved and 3 missing-local-boundary rows. Of 401 busy rows, exclude 2 merged and 2 missing-local-boundary rows. Unlinked callback rows are already outside those paired CSV populations. |
| Live stacked-layer definition | Native `timeline/layout.rs`, the original MCAP boundary arrays, `redesign_data.py` | Publish: rmw entry to socket send. Sender kernel: socket send to device queue. Network: original paired interval midpoint. Receiver kernel: receive to middleware consume. Receive stage: consume to wake, or to the executor-free boundary on a no-wake path. Executor: that boundary to take. Take/dispatch: take to callback. Synchronous send queue is absent. Every included layer uses the same population within each condition. |
| Layer-sum agreement: maximum 0.000026 ms baseline, 0.0000025 ms busy | `live-common-population-scope.json` | Comparison against the original paired age midpoint, reflecting CSV precision and clock mapping. No correction or artificial residual is inserted. |
| Opening sample 7: age 100.171–101.035 ms; network 8.088–8.952 ms; publish 0.084, sender kernel 0.025, receiver kernel 0.171, receive wait 91.659, executor wait 0.074, take/dispatch 0.069 ms | `single-message.json`; busy paired CSV row 7, the matching original local boundaries, and `live-busy-decisions.csv` row 7 | First complete resolved NIC crossing with a late no-wake delivery in CSV order. It is an illustrative selected message, not a percentile. The waterfall uses path-ordered cumulative positions with the network midpoint; local lengths remain unchanged. Durations are rounded to three decimals; tiny positive spans have a minimum visible hairline. The 30 ms analysis budget is unchanged. Select a stage to see its clock and measurement context. The network detail shows both recorded endpoints alongside the midpoint. |
| Observation map: locations, fields and costs | Original `fig_method.pdf`, `timeline.rs`, `timeline/layout.rs`, executed trace help, existing guide and source | Costs describe probe traps, parsing, matching, retained evidence and optional exchange traffic. No numerical per-point overhead benchmark was measured or invented. Shared-memory endpoint rates are distinguished from packet-path and per-message identity evidence. |
| System typography, grid dimensions and viewport sizes | `DESIGN.md`, `assets/design.css`, `design-refinements.css`, plotting scripts and verification scripts | Presentation dimensions, not measurement claims. Fonts are selected from the browser's system stack; no font files, CDN or remote scripts are required. |

At that redesign stage, the opening GUI screenshot and sample 7 came from different capture windows of the same busy workload. The December 2 update below replaced the opening screenshot with the local Jazzy capture and retained the two-host video. All older commands, source CSVs, recordings, capability limits and remaining TODOs remain available.

## Final page QA

The final QA read the original source files, verified their recorded hashes, and independently recomputed the displayed current-cohort counts and timing values. Numerical data and original product media are unchanged. Copy, semantics and responsive presentation corrections are documented in README.md and DESIGN.md. The separate QA workspace retains individual source comparisons and browser/OCR results.

## Interactive layer measurements
Wired scenarios use the M03 wired baseline (tag `base`) in assets/data/scenario-layers.csv. The Wi-Fi scenario uses the Wi-Fi baseline in assets/data/live-scenario-layers.csv. The scenario heading uses `delivery_mean_ms` and `n_runs`.

Regenerate the HTML comparison after editing either scenario CSV with `python3 project_page/assets/build_layer_explorer.py` from the repository root. Path applicability requires additional path evidence.

The interactive explorer uses the same layer order and palette as the scenario figures. The layer bars and mean labels use `mean_ms` on a common scale across the displayed scenarios. The percentages use `share_pct`, and the displayed bounds use `lower_ms` and `upper_ms`. Time labels use three decimal places and shares use one. Merged-boundary counts use `merged_deliveries` when `point_identifiable` is false. A recorded zero is shown as zero. Missing values are shown as unavailable.

For Wi-Fi, `live-common-population.csv` contains the deliveries used for every layer mean in `live-scenario-layers.csv`. Eligible counts come from `n_deliveries`. Paired counts and exclusions for merged, missing and unresolved boundaries come from `live-common-population-scope.json`.

The total delivery comparison labels use `delivery_mean_ms`; stacked segment widths use each scenario’s `mean_ms` in the recorded layer order. Both bars use the same zero-based scale across the Wi-Fi and archived wired scenarios.

## Busy executor comparison

The receive-wait bars use `middleware.udp_free` p50 from `assets/data/live-receiver-layers.csv`. The baseline row has 3 deliveries and the busy row has 160. Divide `p50_us` by 1,000 to obtain milliseconds. The p95 panels use `assets/data/live-busy-midpoint-p95.csv`, transcribed from the resolved midpoint p95 rows and their eligible counts listed in the claim map above. The network and end-to-end summaries use separate eligible populations. The charts display times to three decimal places.

Run `python3 project_page/assets/build_busy_executor.py` from the repository root to regenerate the comparison.


## Bounded ages comparison

The three plotted intervals are samples 1, 3 and 14 from `assets/data/live-baseline-decisions.csv`, selected in `assets/data/verdict-examples.json`. Both endpoints are displayed to three decimal places; bar positions use the stored values. The decision boundary is the recorded 30 ms analysis budget. The native rule marks an upper bound at or below the budget as on time, a lower bound above it as late, and overlapping valid bounds as undecidable. The baseline counts come from the same CSV; its first unlinked row is row 410 and records missing publication evidence without age endpoints.

Run `python3 project_page/assets/build_bounded_ages.py` from the repository root to regenerate the comparison.

Regenerate the opening sample walkthrough with `python3 project_page/assets/build_recorded_message.py` from the repository root.


## Updated Trace view screenshots

`assets/gui-trace-jazzy-active.webp` and `assets/gui-trace-jazzy-complete.webp` reproduce real frames from the same live local `/chatter` capture, recorded on 2026-12-02 with ROS 2 Jazzy and Fast DDS. A temporary GUI source build selected the topic and started a standard ten-second capture against the live collector. The captures are separate from the earlier two-host Humble Wi-Fi workload and use no simulated collector responses. The completed frame displays 156 µs mean age, 40 analyzed deliveries and 0 lost events. The collector status retained 953 of 953 records. The original frame pair and collector response were retained as `page-trace-active.png`, `page-trace-complete.png` and `page-trace-status.json` in local verification evidence. The WebP files use lossless encoding.

## Manuscript terminology and GUI excerpts

The project introduction and the eight layer names follow Sections 3–4 and Figure 4 of *Debugging Delivery Delay in ROS 2 Publish-Subscribe Middleware across Unsynchronized Hosts*. In the accompanying experiments, “Receive stage” corresponds to middleware receive and “Take and dispatch” to subscribe. The downloadable measurements retain their original field names. The GUI screenshots and 20-second Wi-Fi clip are cropped from the original recordings to show the Trace panel. Their measurements and playback timing are unchanged.

The six-second dashboard recording shows the renamed GUI build starting without a collector. It contains no delivery measurements.

## Middleware 2027 submission

The paper title, review status, and evaluation summary follow the supplied final manuscript, *Debugging Delivery Delay in ROS 2 Publish-Subscribe Middleware across Unsynchronized Hosts* (title page and Sections 5–6). Existing site charts use the earlier datasets documented above. The source download is the supplied review archive `ros2prism-source.zip`.

The manuscript results section transcribes the reference delays, intervals, and coverage from Table 2. The rate and payload range comes from the abstract and Section 5. The outage recovery median, maximum bound, and run count come from Section 5 and Figure 6(a). The ten cases (a–j) summarize Table 6 and Figure 7(g). The 75% executor-wait share comes from the manuscript abstract. The site’s older Wi-Fi reproduction uses its own captures and population.

The scenario selector transcribes the total mean delays labeled in the final manuscript’s Figure 7(g), page 10, and uses Section 6 for interpretation. It preserves the printed precision, treats cases b and g before the fix as no callback, and marks case f before the fix as outside the publish-to-callback interval. Layer notes quote the rounded shares shown in Figure 7(g) or the explicitly identified Section 6 measurement. The separately labeled Wi-Fi demo retains its original measurements.

Layer comparison tables use the user-supplied Figure 7(g) percentages for the baseline and cases a–g, preserving two decimal places. The follow-up user-supplied table provides the before/after percentages for h–j, including Send queue and Merged span. Missing baseline shares and missing conditions are shown as unavailable. The stacked bars for h–j normalize rounded shares to the reported total width while the tables display the supplied percentages verbatim.

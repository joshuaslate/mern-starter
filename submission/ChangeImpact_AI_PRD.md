# Product Requirements Document: ChangeImpact AI — Change Confidence Report

**Status:** Challenge proposal; requires product and engineering validation  
**Product:** CodeZero VS Code Extension  
**Repository used for exploration:** `joshuaslate/mern-starter`  
**Owner/date:** Product Management Intern Challenge, December 2026  
**Evidence note:** This PRD is a proposal grounded in the user's reported exploration. It is not a statement of shipped CodeZero capability or validated customer demand.

## 1. Product overview

ChangeImpact AI creates an explainable, read-only report for a selected code change. It identifies candidate affected modules and symbols, related tests when evidence is discoverable, and relevant history. Each item includes source evidence and a clear epistemic label: repository-confirmed relationship, inferred candidate, or unknown/incomplete. The feature reuses CodeZero's reported Code Graph and Git exploration rather than replacing them.

The report does not assign arbitrary confidence percentages, make edits, approve changes, or promise exhaustive impact analysis.

## 2. Background and problem statement

In the hands-on exploration, CodeZero displayed repository structure, connected authentication files across client and server, exposed graph relationships and showed commit/diff/history/blame information. The user still had to interpret how these separate signals related to a proposed change and which tests or areas deserved attention. A graph edge or historical change alone does not prove a runtime effect.

**Problem statement:** When a developer changes unfamiliar code, they need a fast, evidence-backed way to inspect plausible downstream consequences and verification options without confusing static relationships or AI inference with confirmed runtime impact.

## 3. Goals and non-goals

### Goals

- Explain candidate impact for a selected change using traceable repository evidence.
- Link changed files/symbols to dependents and tests when discoverable.
- Distinguish facts, inference and missing information in the UI and export.
- Surface index scope/freshness limitations where metadata is available.
- Reuse CodeZero graph, source, diff and Git history navigation.
- Remain read-only and useful when coverage is partial.

### Non-goals

- Guarantee complete or runtime-accurate impact analysis.
- Automatically modify source code, tests, configuration or PRs.
- Replace Code Graph, Git Tree, diff, tests, CI or code review.
- Gate merges or provide a single numeric “confidence” score.
- Invent test coverage when no test relationship is found.
- Run arbitrary code or tests automatically in the MVP.

## 4. Target personas

| Persona | Need | Current friction |
|---|---|---|
| Developer in an unfamiliar codebase | Know where to investigate after changing a function/file | Must manually connect callers, graph, history and tests |
| Change author | Prepare a complete change and appropriate verification | Can overlook indirect consumers or related tests |
| Reviewer | Understand plausible blast radius and evidence quickly | Diff alone does not explain dependencies or historical intent |
| Repository maintainer | Make analysis limitations visible and safe | Index coverage/freshness may limit conclusions |

## 5. User stories

1. As a developer, I can analyze a selected diff or revision so I can see candidate impact without searching every related file manually.
2. As a developer, I can inspect evidence for each finding so I can verify why it appears.
3. As a reviewer, I can distinguish direct repository references from inferred downstream effects.
4. As a user, I can see related tests only when supported by repository evidence and be told when test mapping is unavailable.
5. As a user, I can see the index revision and known coverage gaps when those data are available.
6. As a user, I can open a finding in source, Code Graph or Git history to continue investigation.
7. As a user, I can export/share the report without losing evidence labels or uncertainty.
8. As a user, I can cancel analysis and no source files are modified.

## 6. Functional requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| FR-01 | Let the user select a supported change scope: current diff, selected commit, or selected file/symbol when available. | Scope is visible before analysis; unsupported scopes explain why they cannot run. |
| FR-02 | Resolve changed files and symbols using indexed repository context. | Report lists analyzed inputs and any files whose symbols could not be resolved. |
| FR-03 | Gather direct dependency/reference relationships from available repository graph/index data. | Each direct finding links to the source edge/reference and involved symbols/files. |
| FR-04 | Use available test metadata and repository references to find candidate tests. | Every test candidate cites the test file and relationship evidence; no candidate yields an explicit “no related tests identified” state. |
| FR-05 | Retrieve relevant Git history/blame context where available. | History finding links to commit/file/line evidence; unavailable history is stated. |
| FR-06 | Label findings as **Confirmed from indexed source**, **Inferred candidate**, or **Unknown / not assessed**. | Labels appear in list, detail and export; inference never appears as confirmed fact. |
| FR-07 | Show evidence for each reported item, including path, symbol or line/commit locator when available. | A finding with no inspectable supporting evidence is not shown as a supported impact fact. |
| FR-08 | Explain why an inferred candidate is included in plain language and expose its chain of relationships. | User can expand and inspect the chain; missing links are identified. |
| FR-09 | Display index commit/time/branch and known coverage status when the platform exposes them. | If metadata is absent, show “scope unavailable” rather than assume freshness. |
| FR-10 | Identify incomplete inputs and gaps, including unresolved symbols or unavailable test/history data. | Report includes a “Limits and missing information” section. |
| FR-11 | Provide links to existing source, Code Graph, Git history and diff views where supported. | Navigation targets the cited file/symbol/commit or clearly reports unsupported deep link. |
| FR-12 | Allow the user to export or copy a report preserving labels, citations, scope and limitations. | Export includes evidence references and creation context; it contains no unsourced assertions. |
| FR-13 | Keep the analysis read-only. | No source write operation is initiated by analysis or export. |
| FR-14 | Allow cancellation and report failure without presenting partial results as complete. | Cancellation/failure state identifies completed scope and omitted portions. |
| FR-15 | Avoid a single numeric confidence score in MVP. | UI communicates evidence type and completeness qualitatively, not an arbitrary percentage. |
| FR-16 | De-duplicate repeated paths/findings and group results by changed input and relationship type. | Same target is not repeated without a distinct evidence chain; groups remain traceable. |

## 7. Non-functional requirements

- **Traceability:** Every impact assertion must link to evidence or be omitted; inference is explicitly tagged.
- **Privacy/security:** Analyze only repositories the user is authorized to access; do not send secrets or unrelated file contents to external services.
- **Read-only guarantee:** Report generation and export do not alter repository files.
- **Responsiveness:** Show progress and allow cancellation. Establish latency targets after measuring representative repositories; do not promise an unvalidated SLA.
- **Graceful degradation:** Missing graph, history, tests or index metadata should reduce report scope and be explained, not cause success-shaped empty claims.
- **Accessibility:** Keyboard-navigable findings, screen-reader labels for evidence status, and non-color-only status distinctions.
- **Reproducibility:** Report records analyzed revision/scope and generated-at context where available.
- **Scalability:** Bound analysis by selected change scope and deduplicate candidates to avoid traversing an entire repository without user intent.
- **Compatibility:** Respect CodeZero-supported languages and repository/index capabilities; unsupported language areas are explicit.

## 8. User journey

1. Developer opens a diff or commit in CodeZero.
2. User selects **Analyze impact** and sees the target scope.
3. CodeZero resolves changed files/symbols and displays the index scope.
4. Analysis gathers graph relationships, candidate tests and relevant history.
5. User sees grouped findings with confirmed/inferred/unknown labels and citations.
6. User expands a finding, follows it to source/graph/history, and decides which checks to run.
7. User copies or exports the report, including limitations.

## 9. End-to-end workflow

```mermaid
flowchart TD
    A[Select diff, commit, file or symbol] --> B[Confirm analysis scope]
    B --> C{Index/context available?}
    C -- No --> D[Explain unavailable context and offer supported next step]
    C -- Yes --> E[Resolve changed files and symbols]
    E --> F[Collect graph/reference evidence]
    E --> G[Discover candidate tests if supported]
    E --> H[Collect relevant Git history if available]
    F --> I[Classify facts, inferences and gaps]
    G --> I
    H --> I
    I --> J[Build evidence-linked report]
    J --> K[Inspect source, graph or history]
    J --> L[Copy/export report]
    K --> M[Developer chooses verification and action]
```

## 10. Proposed system architecture

This is a conceptual architecture; actual CodeZero service boundaries must be validated with engineering.

```mermaid
flowchart LR
    U[VS Code user] --> UI[ChangeImpact panel]
    UI --> ORCH[Read-only analysis orchestrator]
    ORCH --> SCOPE[Diff / commit scope resolver]
    ORCH --> IDX[Repository index and symbol/reference data]
    ORCH --> GRAPH[Existing Code Graph relationship data]
    ORCH --> GIT[Git history, diff and blame metadata]
    ORCH --> TESTS[Test/config discovery adapter]
    IDX --> EVID[Evidence and provenance classifier]
    GRAPH --> EVID
    GIT --> EVID
    TESTS --> EVID
    SCOPE --> EVID
    EVID --> REPORT[Finding/report builder]
    REPORT --> UI
    REPORT --> EXPORT[Copy/export]
    UI -. links .-> NAV[Existing source, graph and Git views]
```

### Component responsibilities

- **VS Code panel:** Scope selection, progress, evidence labels, limitations, navigation and export.
- **Read-only orchestrator:** Coordinates only user-selected analysis and handles cancellation.
- **Adapters:** Read available diff, index, graph, Git and test metadata; no filesystem mutation.
- **Evidence/provenance classifier:** Associates findings with source locators, relationship type, scope and qualitative status.
- **Report builder:** De-duplicates findings, preserves evidence and communicates unknowns in UI/export.

## 11. Data sources and dependencies

| Data | Intended use | Dependency / caveat |
|---|---|---|
| Selected diff or commit | Identify change scope | Must be tied to a revision/worktree scope; unsupported state is explicit |
| Repository index/symbol references | Resolve changed symbols and consumers | Coverage and freshness vary; show indexed revision and gaps if available |
| Code Graph relationships | Candidate direct/indirect dependency paths | Structural relationship does not prove runtime impact |
| Git history, commit diffs and blame | Explain historical context | Relevant history may be absent, shallow or unrelated |
| Test files/configuration/references | Candidate verification tests | Discovery is heuristic unless explicit execution mapping exists; do not claim coverage |
| Repository metadata | Language and capability boundaries | Unsupported languages/areas are disclosed |

No product analytics, customer feedback, or measured company data are assumed in this proposal.

## 12. UI wireframes

```text
+---------------------------------------------------------------------+
| ChangeImpact AI                                      [Copy] [Export] |
| Scope: Working diff | Branch: feature/... | Index: commit abc123    |
| Status: Partial context — 2 changed files, 1 unresolved symbol      |
+---------------------------------------------------------------------+
| Summary                                                             |
| 3 candidate areas | 2 evidence-backed tests | History available     |
| No overall confidence percentage. Findings are grouped by evidence. |
+---------------------------------------------------------------------+
| CONFIRMED FROM INDEXED SOURCE (2)                                   |
| [Direct reference] client/src/actions/auth.js                       |
| registerUser -> POST /api/auth/register                             |
| Evidence: auth.js:27-39; router.js:36; [Open source] [Graph]         |
|                                                                     |
| [Direct model relationship] server/models/user.js                   |
| register controller constructs User and calls save                  |
| Evidence: authentication.js:...; user.js:... [Open source]          |
+---------------------------------------------------------------------+
| INFERRED CANDIDATES (1)                                             |
| [Potential downstream effect] Registration error display           |
| Why included: error action updates auth state rendered by Register  |
| Evidence chain: API rejection -> AUTH_ERROR -> Register alert        |
| Verify manually; relationship does not prove user-visible behavior. |
+---------------------------------------------------------------------+
| RELATED TESTS                                                       |
| [Candidate] server/tests/loginAndAuthTest.js                        |
| Evidence: exercises POST /api/auth/register. [Open test]             |
|                                                                     |
| [No related tests identified / discovery unavailable]               |
+---------------------------------------------------------------------+
| HISTORY                                                             |
| [Commit link] Relevant change near cited file/line; inspect diff     |
+---------------------------------------------------------------------+
| LIMITS / MISSING INFORMATION                                        |
| Test mapping is repository-reference based; tests were not run.      |
| Index coverage for <area> unavailable.                               |
+---------------------------------------------------------------------+
```

Visual labels must also include text/icons so meaning is not conveyed by color alone. The values in this wireframe are illustrative only, not results from an actual ChangeImpact run.

## 13. Error and empty states

| State | UX response |
|---|---|
| No changed files or unsupported selection | Explain supported scopes and ask the user to select a diff/commit/file |
| Index unavailable | State that repository-index analysis cannot run; offer available Git-only context if supported |
| Index revision unknown/stale | Show scope as unknown/behind; identify findings as limited to known indexed data |
| Symbol resolution incomplete | List unresolved changed files/symbols; do not imply complete impact |
| No dependents found | Say “No indexed dependents identified in this scope,” not “nothing is affected” |
| No test candidates | Say no related tests were identified, or that test discovery is unavailable |
| Git history unavailable | Omit history claims and state why |
| Analysis cancelled | Preserve only clearly marked partial progress or discard; never label partial report complete |
| Adapter/service failure | Name unavailable source and allow retry; retain successful source status separately |
| Export failure | Keep report visible and give retry/copy option without claiming export succeeded |

## 14. Security and privacy considerations

- Operate only on authorized repository content and the user's selected scope.
- Reuse approved CodeZero data access patterns; do not broaden access to other repositories.
- Do not transmit credentials, environment files, secret values or unrelated source by default.
- Redact likely secrets from generated summaries and exports; cite file/line without reproducing secret values.
- Ensure report links respect repository and workspace access control.
- Keep analysis read-only; verify that no write-capable operation is reachable from report generation.
- Minimize retained report data; define retention/telemetry policy with security and privacy owners before launch.
- Avoid exposing private commit metadata in shared/exported reports beyond the user's existing access.
- Treat user comments and repository text as untrusted input to any model-assisted synthesis.

## 15. Risks and mitigations

| Risk | Mitigation |
|---|---|
| False positives from graph adjacency | Label structural fact separately from inferred consequence; show relationship chain |
| False negatives from partial indexing | Show index scope, unresolved files and coverage gaps; avoid completeness claims |
| Tests are misidentified as relevant | Show exact discovery evidence and call them candidates, not required checks |
| Stale context produces outdated report | Include indexed revision/status; flag unknown or stale state |
| Users read “confirmed” as runtime guarantee | Define label as “confirmed in indexed source,” not runtime behavior |
| Large repos lead to noisy/slow analysis | Scope to selected change, cap traversal and let users expand analysis |
| Privacy leakage in report/export | Minimize content, redact secrets, respect access and provide export preview |
| Trust damage from opaque model claims | Require citations; omit unsupported findings; collect opt-in corrections |

## 16. Milestones and implementation roadmap

Proposed sequence; dates and staffing require team estimation.

1. **Discovery and technical validation:** Confirm graph/index APIs, revision metadata, deep links, test discovery sources, supported languages and privacy boundaries.
2. **Evidence model/design:** Define finding schema, confirmed/inferred/unknown semantics, freshness labels, accessibility and export format.
3. **MVP data adapters:** Analyze selected diff/commit; collect direct indexed references and available Git context; no test-run execution.
4. **MVP experience:** Build report panel with grouped findings, evidence navigation, gaps, progress and cancellation.
5. **Test candidate support:** Add evidence-based test discovery for validated supported patterns; show unavailable state elsewhere.
6. **Evaluation and release readiness:** Run internal correctness/usability tasks on representative repositories; review false positives, privacy, latency and accessibility before limited rollout.

## 17. Success metrics

No baseline or target values are asserted. Establish baselines through pilot evaluation before setting targets.

- **Task effectiveness:** Time and success rate to identify relevant candidate files/tests in a controlled change-impact task.
- **Evidence utility:** Share of users opening citations; proportion rating evidence sufficient to verify a finding.
- **Calibration:** User ability to distinguish confirmed indexed-source facts from inferred candidates.
- **Perceived usefulness:** Opt-in usefulness rating after report review.
- **Quality:** User-reported unsupported/incorrect finding rate, categorized by evidence type and language.
- **Coverage transparency:** Share of reports where users understand freshness and missing-data notices.
- **Adoption:** Eligible changes analyzed, report completion, and repeat usage over time.
- **Safety:** Source files changed by analysis (must remain zero); privacy/security incidents (must remain zero).
- **Efficiency:** Analysis latency by repository size and scope; define targets after pilot measurement.

## 18. Acceptance criteria

1. A user can select a supported diff/commit scope and see exactly what was analyzed.
2. Each displayed impact item has a source citation or is explicitly labeled as an inference with its evidence chain.
3. The interface distinguishes indexed-source confirmation from runtime certainty.
4. Related tests are displayed only with evidence; unavailable/no-result states are explicit.
5. Index freshness and coverage are shown when available; absent metadata is labeled unknown.
6. Users can navigate to cited code/history/graph where supported.
7. Export preserves scope, citations, labels and limitations.
8. Analysis is read-only and cancellation/failure cannot be mistaken for a complete report.
9. No arbitrary numeric confidence score appears in the MVP.
10. Accessibility checks cover keyboard operation and text equivalents for evidence labels.
11. Internal evaluation records false positives, false negatives and unsupported areas before broader rollout.

## 19. Future enhancements

- Language-specific semantic impact adapters after MVP evidence quality is established.
- Optional CI/test-result integrations, clearly separating discovered tests from executed tests.
- Team-authored impact rules or domain-critical paths.
- Review/PR integrations with explicit user approval before sharing.
- Historical change-pattern insights with commit provenance.
- Saved baselines and comparison of report coverage across revisions.
- Onboarding path links from high-impact modules and flows.
- Calibrated quality signals only if validated against labeled evaluation data; never invent a confidence score.

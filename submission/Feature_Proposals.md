# CodeZero Feature Proposals

## Basis and assumptions

The three concepts respond to the user's reported CodeZero experiments with `joshuaslate/mern-starter`: repository understanding, authentication tracing, Code Graph, Git Tree/history/blame, and registration-validation planning and implementation. These are exploratory observations, not measured user research. Feasibility and success metrics below are proposals, not existing company data or commitments.

## Proposal 1 — ChangeImpact AI: Change Confidence Report

### Problem

When a developer changes unfamiliar code, graph edges, history and tests may be available in different places, and a dependency relationship alone does not establish a behavioral consequence. The developer needs an explainable, bounded account of what might be affected and what evidence is missing.

### Target users

- Engineers modifying unfamiliar or cross-layer code.
- Authors preparing a change for review.
- Reviewers assessing affected areas and relevant checks.

### User stories

- As an engineer, I want likely affected symbols and modules linked to the changed code so I can inspect the right downstream areas.
- As a reviewer, I want candidate tests and the reason each was selected so I can choose a suitable verification set.
- As a user, I want every finding labeled as repository fact or inference, with source evidence and explicit unknowns.
- As a user, I want the report to analyze only and never edit files or silently run changes.

### Core functionality

1. Select changed files/symbols from a diff or chosen revision.
2. Collect repository-indexed dependency edges, symbol references, available test/config metadata, and relevant Git history.
3. Build candidate impact findings and show evidence links, relationship type, source/index scope, and any uncertainty.
4. Report unavailable inputs and incomplete mappings rather than inventing affected tests or numeric confidence.
5. Link back to existing Code Graph, Git history and diff views for inspection.

### User journey

Open a diff or select a commit → choose **Analyze impact** → review a short report grouped by confirmed direct relationships, inferred candidates and missing information → inspect evidence in graph/history/source → select tests/checks yourself → share or export the report.

### Benefits

Reduces manual context gathering, supports more focused review and helps users distinguish what the repository proves from what the system infers.

### Risks

False positives may create noise; static/indexed edges may be incomplete; stale context can mislead; test discovery may be uncertain. Mitigate with provenance, tiered labels, freshness metadata, conservative scope and no unsupported confidence percentage.

### Feasibility

**Preliminary judgment: Medium (3/5).** Reuses the reported dependency graph and Git functions, but requires dependable source-to-symbol mappings, evidence semantics and test discovery that may not be uniform across languages.

### Success metrics (proposed)

- Share of reports with evidence opened for at least one finding.
- User-rated usefulness and correctness of findings in opt-in feedback.
- Time to identify an appropriate set of files/tests in a moderated task study.
- Rate of findings marked unsupported or stale by users.
- Report completion and return usage, segmented by repository/index coverage.

### Differentiation

The feature is not another diff or graph visualization. Its differentiator is a traceable explanation of candidate consequences that combines dependency structure, test evidence, history and explicit gaps in one change-scoped report.

## Proposal 2 — Smart Onboarding Path

### Problem

A repository overview can list architecture and important files, but new developers still need to decide what to read first and how to connect those files into a working mental model.

### Target users

- Developers joining a project.
- Contractors or contributors onboarding to an unfamiliar repository.
- Engineering leads preparing a consistent first-week path.

### User stories

- As a new developer, I want a repository-specific reading sequence that starts at entry points and follows major flows.
- As a mentor, I want to share a short path with links and expected learning outcomes.
- As a learner, I want to mark sections understood and ask questions grounded in the cited files.

### Core functionality

- Detect available manifests, entry points, route registration, major modules and representative flows.
- Generate a configurable sequence: build/run basics, architecture, key flows, persistence and tests.
- Explain why each file or step is recommended and link to source/graph locations.
- Show missing or uncertain repository context; allow a human to edit/share the path.

### User journey

Choose repository → select “New developer” or a role template → review suggested path and evidence → open steps in sequence and ask contextual questions → save/share path for the team.

### Benefits

Provides a less overwhelming starting point and makes onboarding guidance reusable and repository-specific.

### Risks

A generated path may prioritize high-connectivity code over domain-critical context; repository structure can be misleading; paths can become stale. Include rationale, freshness and human-editable sequencing.

### Feasibility

**Preliminary judgment: High (4/5).** It can build on repository overview, entry-point identification and code navigation reported in exploration; quality still depends on index coverage and language support.

### Success metrics (proposed)

- Completion rate of onboarding paths.
- Self-reported time to first useful code contribution in opt-in studies.
- Path usefulness ratings from new developers and mentors.
- Percentage of steps opened and paths updated/shared.

### Differentiation

Rather than a generic coding tutorial, this is a project-specific path grounded in the repository's entry points and flows, with citations and team-editable guidance.

## Proposal 3 — Index Freshness Monitor

### Problem

AI analysis depends on repository context. During exploration the user emphasized independently checking generated findings; without clear scope and freshness, a correct answer about an indexed snapshot may not describe the current working tree.

### Target users

- Developers consuming AI/code graph analysis.
- Repository owners managing connected projects.
- Teams relying on generated reports in reviews or onboarding.

### User stories

- As a user, I want to know which commit/branch a result represents before relying on it.
- As a repository owner, I want a visible indication of indexing coverage and stale or failed updates.
- As a user, I want reports to say which files or sources were not indexed.

### Core functionality

- Display last indexed revision/time and current comparison scope where available.
- Identify indexing state: current, behind, partial, unavailable or unknown.
- Attach freshness/coverage context to graph, chat and exported reports.
- Explain known gaps and provide a user-directed refresh path where supported.

### User journey

Open a repository view → see an index status badge → inspect status details and scope → decide whether to refresh or treat findings as historical → see the status repeated alongside generated results.

### Benefits

Makes context limitations visible, helps users calibrate trust and prevents stale outputs from looking current.

### Risks

“Fresh” may be confused with “complete” or “correct”; working-tree comparison may not be available in every environment; overly frequent refresh indicators may distract. Separate freshness from coverage and correctness, and label unknown values clearly.

### Feasibility

**Preliminary judgment: High (4/5)** if indexed revision and update state are already available to the product; **Medium** if this requires new indexing telemetry or workspace-change detection. This is an assumption to validate with engineering.

### Success metrics (proposed)

- Share of users who open index-status details when context is behind/partial.
- Reduction in user-reported stale-context incidents.
- Refresh completion rate and indexing failure recovery.
- Trust calibration: user ratings of whether the displayed scope was understandable.

### Differentiation

Treats context provenance as a first-class part of AI/code intelligence, rather than a hidden backend status or generic “last updated” timestamp.

## Comparison and recommendation

Scores are **preliminary product judgments on a 1–5 scale**, not measured company data.

| Proposal | Impact | Feasibility | Main dependency | Recommendation |
|---|---:|---:|---|---|
| ChangeImpact AI — Change Confidence Report | 5 | 3 | Evidence-grounded symbol relationships and test discovery | Recommend as the lead product opportunity, with a constrained MVP and evidence-first design |
| Smart Onboarding Path | 4 | 4 | Reliable entry points, routes and flow summaries | Strong follow-up or parallel discovery track |
| Index Freshness Monitor | 5 | 4* | Availability of indexed revision/state metadata | Build as a trust foundation; verify metadata availability before commitment |

`*` Feasibility is conditional on existing index-state metadata; the assumption needs engineering validation.

### Why ChangeImpact AI is the recommended proposal

It directly connects the strongest observed CodeZero areas—dependency exploration, Git history and source-level investigation—to a concrete change task without duplicating those views. Its main value is the explanation and evidence synthesis: users see what is directly established, what is inferred, which tests are supported by repository evidence, and what cannot be determined. It also offers a focused MVP boundary: analyze a selected diff/revision, show cited candidates and gaps, and do not modify code or claim arbitrary confidence percentages.

Freshness status should be an enabling trust feature for this proposal, not a reason to block all change-impact discovery. If the index is stale or incomplete, the report should downgrade its scope visibly and avoid implying completeness.

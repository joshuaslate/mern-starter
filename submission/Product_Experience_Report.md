# Product Experience Report

## CodeZero — Frigga Cloud Labs

**Prepared for:** Product Management Intern Challenge  
**Product explored:** CodeZero VS Code Extension  
**Repository:** [joshuaslate/mern-starter](https://github.com/joshuaslate/mern-starter)  
**Approach:** User-reported hands-on exploration of repository analysis, code relationships, Git history and AI-assisted task planning

## Executive summary

The exploration moved from understanding an unfamiliar full-stack repository to tracing one authentication flow, inspecting Code Graph and Git Tree, and using a task workflow to plan and begin server-side registration validation. CodeZero was useful for connecting information across files and for visualizing repository structure and history. The largest opportunity identified is to bring these views together into an explainable, evidence-backed change impact report, while showing the limits of the available repository context.

This report distinguishes **reported exploration observations**, **verified repository facts**, and **product recommendations**. No customer study, product analytics, benchmark, or representative capability audit was conducted.

## Exploration context

The selected repository is a legacy MERN starter. Repository source confirms distinct `client/` and `server/` applications, React/Redux UI, Express API, Mongoose models, authentication, messaging, and Stripe-related code. The details of the CodeZero UI experiments below are based on the user's own report of the hands-on session, not an independently repeated CodeZero session.

## Five experiments

### Experiment 1 — Repository understanding

**What I did (reported):** Asked CodeZero to explain application purpose, technologies, folder structure, entry points, frontend/backend communication, important files, setup and onboarding friction.

**What CodeZero showed (reported):** A high-level architecture and file map, entry points, technology stack, request flow, setup information and potential documentation/configuration issues.

**Repository evidence checked:** The README identifies the project as a MongoDB/Express/React/Node starter and points readers to a newer Koa starter (`README.md`). Frontend entry/build configuration is in `client/src/index.js` and `client/webpack.config.js`; server startup and API route registration are in `server/index.js` and `server/router.js`.

**What worked:** This provided a useful initial map without requiring a manual read of every UI and server file.

**Friction/limitations:** The repository README is brief and does not provide a complete setup guide. AI-generated setup or architecture statements still need verification against manifests and source.

### Experiment 2 — Authentication flow analysis

**What I did (reported):** Asked CodeZero to trace registration/login across frontend components, Redux actions, routes/controllers, MongoDB, password hashing, JWT and session state.

**What CodeZero showed (reported):** A cross-file sequence from form to API, Passport and persistence, followed by browser cookie and Redux state behavior.

**Repository evidence checked:**

- `client/src/components/auth/register.js` and `client/src/components/auth/login.js` submit form values to their connected Redux actions.
- `client/src/actions/auth.js` posts to `/api/auth/register` and `/api/auth/login`, stores the returned token/user cookies and dispatches `AUTH_USER`.
- `server/router.js` maps those endpoints to `AuthenticationController.register` and, for login, the local Passport middleware followed by `AuthenticationController.login`.
- `server/models/user.js` hashes changed passwords in a `pre('save')` hook and implements `comparePassword`.
- `server/config/passport.js` looks up email/password for login and validates JWTs for protected requests.

**What worked:** The flow analysis made frontend/backend handoffs easier to follow and identified behavior that was not visible from any single file.

**Friction/limitations:** Cross-file findings can omit edge cases; errors and state transitions need direct source verification. In this repository, the shared frontend `errorHandler` originally assumed a nested Axios error shape and could fail to surface some registration errors; the existing validation work changes this path, as described in the testing report.

### Experiment 3 — Code Graph

**What I did (reported):** Inspected `client/src/actions/auth.js`, `server/controllers/authentication.js`, and `server/router.js` in the frontend/backend Code Graphs.

**What CodeZero showed (reported):** Incoming/outgoing dependency counts and connected files. The user recorded these values:

| File | Incoming dependencies | Outgoing dependencies | Symbols |
|---|---:|---:|---:|
| `client/src/actions/auth.js` | 7 | 2 | 6 |
| `server/controllers/authentication.js` | 1 | 5 | 1 |
| `server/router.js` | 1 | 10 | 0 |

These are values observed during the reported exploration, not independently remeasured here.

**What worked:** The graph made structural connections visible and helped identify the router as a central backend connection point in that view.

**Friction/limitations:** Edge counts alone do not describe the runtime consequence, direction of behavior, evidence completeness or test coverage. A graph relationship should not be treated as proof that a code change breaks a dependent.

### Experiment 4 — Git Tree, commits, history and blame

**What I did (reported):** Explored commit/branch history, commit detail, file diff, file history and blame.

**What CodeZero showed (reported):** Commit messages/authors, changed files, addition/deletion counts, line diffs, file history and line authorship.

**Example recorded in the exploration:** Commit `78d69a9` was described as updating Socket.IO in `client/package.json` from `^1.4.6` to `^2.3.0`, with displayed totals of 140 additions and 40 deletions across two files. These details are reported from the user's session and were not independently queried in this report.

**What worked:** History and blame offer a way to ask what changed and where a line came from, in addition to what the current file contains.

**Friction/limitations:** A historical diff does not itself explain whether the change is relevant to today's code or what a new edit will affect. Users still need to connect history with current references, tests and runtime behavior.

### Experiment 5 — Registration validation planning and implementation

**What I did (reported and task-recorded):** Asked CodeZero to plan server-side registration validation. The workflow clarified name, email and password requirements and presented the plan for approval. The user approved implementation.

**What was implemented:** Three production source files have validation-related changes:

1. `server/controllers/authentication.js` — trims name/email input and checks email shape, name length and password length/character classes before querying or saving a user.
2. `client/src/components/auth/register.js` — aligns the form's existing field validation with the chosen rules.
3. `client/src/actions/index.js` — safely extracts API error messages so validation errors can reach Redux/UI without dereferencing a missing nested response.

The current approved work also updates `server/tests/loginAndAuthTest.js` with a valid test password and registration validation cases. That test-only update is distinct from the initial implementation phase, during which test updates had not been completed.

**What worked:** Requirement clarification produced a concrete validation contract; the plan linked backend, frontend feedback and test scope before implementation.

**Friction/limitations:** Verification is constrained by the test environment. The user reports MongoDB is not installed locally and notes the old registration test password did not satisfy the new policy. The earlier `npm test` attempt in this session exited because `mocha` was not installed/available (`'mocha' is not recognized`), so the suite did not reach MongoDB or execute cases. The test database configuration is also a known concern: `server/tests/spec_helper.js` sets `MONGO_URL`, while `server/index.js` connects using `config.database`. No tests are claimed as passing.

**Assessment:** The planning and initial implementation workflow was useful but the experiment was not fully successful as an end-to-end implementation/verification exercise. The initial test update was outstanding; it has since been addressed as part of this challenge work, but its runtime result remains unverified.

## Concrete examples of CodeZero's value

1. **Cross-layer tracing:** It connected the React registration form to Redux action, `/api/auth/register`, Express route/controller, the Mongoose `User` model and the returned JWT/cookies.
2. **Structural navigation:** The reported Code Graph counts and connected-file view gave a quick way to identify files related to auth actions, controller logic and route wiring.
3. **Historical investigation:** Git Tree exploration exposed a specific dependency update, its diff, file history and blame context.
4. **Requirement-driven planning:** The registration-validation plan asked for exact password/name/email behavior and produced a scoped implementation/testing plan before approval.

These examples describe the user's actual reported exploration, not measured time savings or guaranteed correctness.

## Overall product assessment

CodeZero helped move from broad onboarding questions to focused code-flow, graph, history and task-planning activities. Its strengths in this exploration were cross-file orientation, visual dependency navigation and the approval-based planning workflow. The experience still depended on human source verification and independent interpretation of graph/history evidence.

The product opportunity is to connect those capabilities: for a selected code change, present likely affected areas, tests and relevant history with citations, evidence type, freshness/coverage status and explicit unknowns. The feature should make investigation more explainable, not claim certainty or replace engineering judgment.

## Evidence boundary

- **Verified from repository source:** Paths and behavior explicitly named in the repository evidence above.
- **Reported by the user:** CodeZero UI observations, graph counts, commit details and local MongoDB availability.
- **Recommendation:** ChangeImpact AI, Smart Onboarding Path, Index Freshness Monitor and their proposed metrics are product ideas, not shipped capabilities or validated demand.


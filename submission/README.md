# Frigga Cloud Labs Product Management Intern Challenge

## Challenge overview

This submission records a hands-on CodeZero exploration using the public [joshuaslate/mern-starter](https://github.com/joshuaslate/mern-starter) repository, develops product opportunities from the reported experiments, compares three feature proposals, and presents a detailed PRD for ChangeImpact AI.

## Repository explored

`mern-starter` is a legacy full-stack starter with a React client and Express/Mongoose server. Repository source includes registration/login, JWT authentication, user models, messaging, billing and contact communication. This project served as the exploration subject; it is not the CodeZero product repository.

## Experiments performed

1. Repository understanding: architecture, technologies, structure, entry points and onboarding friction.
2. Authentication analysis: registration/login from React and Redux through API, controller, Passport, MongoDB and JWT.
3. Code Graph: dependencies and connected-file counts for auth action, authentication controller and router.
4. Git Tree: commit history, diffs, file history and blame, including a reported Socket.IO dependency update.
5. Registration validation: requirements interview, plan approval, source implementation and follow-up test update. Test execution was blocked; this was not a fully verified implementation experiment.

The details, provenance and limits of each experiment are in `Product_Experience_Report.md`.

## Main product opportunity

**ChangeImpact AI — Change Confidence Report** is the recommended proposal. It would combine change scope, dependency evidence, candidate tests and relevant history into a read-only report. It must cite findings, label facts versus inference, show missing information, avoid arbitrary confidence percentages and never imply that generated analysis proves runtime behavior.

## Submission contents

| File | Purpose |
|---|---|
| `Product_Experience_Report.md` | Five reported experiments, evidence boundaries, UX observations and overall assessment |
| `Product_Opportunities.md` | Fourteen opportunities, target users, solutions, benefits, preliminary impact/feasibility scores and priorities |
| `Feature_Proposals.md` | Three proposals, user stories, journeys, risks, metrics, comparison and recommendation |
| `ChangeImpact_AI_PRD.md` | Detailed ChangeImpact AI requirements, diagrams, wireframe, architecture, risks, roadmap and acceptance criteria |
| `Testing_and_Implementation_Report.md` | Registration implementation/test changes and honest verification limitations |
| `README.md` | This package overview and known limitations |

## Known limitations

- CodeZero interface observations and graph/commit figures are reported from the user's exploration; they are not independently remeasured here.
- Opportunity scores are preliminary product judgments, not company metrics or validated customer research.
- MongoDB is not installed locally per the user. An earlier server test attempt also stopped because `mocha` was unavailable. No server test result is claimed as passing.
- `server/tests/spec_helper.js` sets `MONGO_URL`, while `server/index.js` connects using `config.database`; test database selection remains unresolved.
- No screenshots are included or claimed.
- The repository is legacy software; runtime compatibility and external integrations were not revalidated as part of this product challenge.

## Source work

The registration validation changes in three source files are preserved, and `server/tests/loginAndAuthTest.js` was updated to match the validation rules. Other existing worktree changes are not part of this package; see the final worktree status before publishing.


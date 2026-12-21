# API Automation Testing Framework

API automation using **Playwright APIRequestContext + TypeScript**. Includes service clients, reusable fixtures, typed request data, response contract assertions, positive/negative scenarios, smoke/regression tags, HTML reporting and GitHub Actions Continuous Integration (CI).

## API under test

Uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a public fake REST API.

## Setup

```bash
npm install
```

Create .env file (Note to Interviewer/Whomever: I am aware that this should not be exposed, as the source itself is a dummy demo website.)

```bash
API_BASE_URL=https://jsonplaceholder.typicode.com\
API_TIMEOUT=15000
```

## Run

```bash
npm test
npm run test:api
npm run test:smoke
npm run test:regression
npm run typecheck
npm run report
```

Run one suite:

```bash
npx playwright test tests/posts.spec.ts
npx playwright test tests/comments.spec.ts
```

## Structure

```text
.
├── .github/workflows/api-tests.yml
├── src
│   ├── config/env.ts
│   ├── data/posts.data.ts
│   ├── fixtures/api.fixture.ts
│   ├── services/posts.api.ts
│   ├── services/comments.api.ts
│   ├── types/post.types.ts
│   └── utils/assertions.ts
├── tests
│   ├── posts.spec.ts
│   ├── comments.spec.ts
│   └── contracts.spec.ts
├── playwright.config.ts
└── package.json
```

## Coverage

| Area            | Scenarios                                                            |
| --------------- | -------------------------------------------------------------------- |
| Posts           | List, get by ID, unknown ID, create, replace, partial update, delete |
| Comments        | Filter by post ID, get by ID                                         |
| Contract checks | Required fields, data types, non-empty values, JSON content type     |
| CI              | Type-check, API tests, HTML report artifact                          |

## Design decisions

- Service layer keeps endpoint mechanics separate from scenario intent.
- Custom fixtures create and dispose an isolated API request context per test.
- TypeScript interfaces document request payloads.
- Contract assertions validate response shape and data types.
- Environment variables configure base URL and timeout.
- GitHub Actions runs type checking and tests for pushes and pull requests.

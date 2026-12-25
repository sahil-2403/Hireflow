# Frontend Redux Toolkit architecture

Hireflow uses Redux Toolkit for shared application state and asynchronous feature operations. RTK Query is intentionally not used.

## Store

The central store is configured in `src/app/store.js`. React components access it through the Redux Provider in `src/main.jsx`.

Shared hooks are exported from `src/app/hooks.js`:

- `useAppDispatch`
- `useAppSelector`

## Feature state

| Feature | Responsibility |
| --- | --- |
| `auth` | Current user, authentication status, session bootstrap, login/logout, password recovery, email verification and profile-photo removal |
| `jobs` | Homepage latest jobs, public/recommended listings, job details, match data and company-managed jobs |
| `applications` | Candidate applications, summaries, job application submission, company application groups, applicant pipelines and details |
| `candidates` | Candidate profile data and profile save operations |
| `companies` | Company profile, company member profile, recruiter management and company-logo removal |
| `analytics` | Company overview, hiring funnel, top jobs and top applicants |
| `ai` | AI request lifecycle for resume insights, job-resume fit, application review, interview kits, shortlists, candidate comparisons and job-post suggestions |

Each feature keeps its asynchronous operations in `*Thunks.js` and state transitions in `*Slice.js`. Selectors are exported alongside the relevant slice when needed.

## API communication

Existing Axios API modules remain the only HTTP layer. Async thunks call those modules; components dispatch thunks and select state rather than making page-level fetch requests for migrated features.

The existing Axios configuration remains responsible for:

- Cookie-based authentication and `withCredentials`
- CSRF handling
- Request/response interceptors
- Session refresh and retry behavior
- Upload and binary response handling

Authentication tokens are not persisted in localStorage.

## State ownership

Use Redux for shared server data and application-wide state, including the authenticated user, jobs, applications, candidate/company profiles and analytics.

Keep transient presentation state local to components, including modal visibility, mobile navigation, temporary search input, form values, selected files, upload progress and AI panel interaction state. Keep URL-driven filters in React Router search parameters where appropriate.

File objects, Blob values and other non-serializable browser objects must not be stored in Redux. File upload flows and PDF/blob viewing continue to use the Axios API modules directly where passing browser File or Blob objects through Redux actions would be inappropriate. Non-file account recovery, profile deletion, job application submission and other ordinary server mutations use thunks. AI generation requests are dispatched through feature thunks and their request lifecycle is tracked in the `ai` feature slice. Results that are scoped to an individual mounted AI panel, panel-only interaction state, form-derived drafts and temporary presentation state remain local unless they need to be shared across screens.

## Explicit exclusions

- RTK Query / `createApi`
- Redux Saga
- A separate redux-thunk package (RTK includes thunk middleware)
- New automated test infrastructure
- New GitHub Actions or CI/CD workflows

This document describes the current frontend state-management implementation. The Redux Toolkit setup uses the existing Axios API modules and does not introduce a second HTTP/data-fetching layer.

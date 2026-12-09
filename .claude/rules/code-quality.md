# Code Quality

## Scope Discipline

- The diff contains only what the task required. No drive-by cleanups.
- Never reformat code you didn't functionally change. After `npm run format`,
  review `git diff` and revert unrelated hunks.
- Never modify `package-lock.json` by hand; never delete it.

## Rules

- Follow existing codebase patterns. Don't introduce new patterns without discussion.
- Prefer simple, boring code over clever code.
- Don't over-engineer. Build the Route the consumer's flow needs, not the API
  surface around it.
- Add a runtime dependency only when the code needs it: it reaches every
  consumer.

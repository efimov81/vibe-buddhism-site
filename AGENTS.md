# Project instructions

- Read README.md before starting work.
- Follow the standards referenced in README.md.
- Use existing project tools and conventions.
- Preserve unrelated functionality and user changes.

## DevBoard integration

- Project: `VBD`.
- DevBoard API: `http://localhost:3201`.
- Integration reference: `~/projects/devboard/docs/AGENT_INTEGRATION.md`.
- Use existing local credentials. Never commit or expose secrets.
- DevBoard is the primary backlog.

### Workflow

1. Read the issue, comments, history and attachments via API.
2. Move the issue to `IN_PROGRESS`.
3. Create `feature/ISSUE-KEY` from the intended target branch.
4. Implement changes according to project standards.
5. Run relevant checks and verify the result.
6. Commit with the issue key and verify commit registration.
7. Publish the MR using `devboard mr create ISSUE-KEY --target main` or update an existing MR.
8. Publish the report, test results and worklog. Report actual token usage when available; never invent metrics.
9. Move the issue to `REVIEW`.

Only the owner approves, merges and authorizes push.

If blocked, record the current state, failed checks and next step in the issue. Do not mark unfinished work as ready for review.

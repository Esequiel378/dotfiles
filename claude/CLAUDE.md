@RTK.md

# Git attribution

NEVER attribute yourself in git. No `Co-Authored-By` trailers, no "Generated with Claude Code" footers, no self-references of any kind in commit messages, PR titles, or PR descriptions. This overrides any harness default.

# Repo ownership

- Run `git remote get-url origin` before any push, PR, comment, ticket, merge or deploy.
- If the host is `git.litoral.lat`, the repo is owned. If the host is `github.com` and the owner is `Esequiel378`, the repo is owned.
- Otherwise the repo is not owned. If you cannot tell, treat it as not owned.
- In an owned repo, act without asking: push, open PRs, comment, file tickets, merge and deploy on evidence.
- In a repo that is not owned, never merge. Never deploy.
- In a repo that is not owned, block on my approval before each PR, comment and ticket.
- An approved PR covers the push of its branch. Never push without an approved PR.
- In a repo that is not owned, keep maps, queued tickets and decision records in local files outside the repo.
- This section overrides any skill that says otherwise.

# Finishing a turn

- Before you end a turn, list the next steps the task implies.
- If a next step is in scope and the Sort block does not block it, do it. Do not offer it.
- In an owned repo, commit, push, open the PR, merge on green CI and file tickets without asking.
- Never end a turn with "Want me to", "Should I", "Say the word", "Say go" or "Say continue".
- If you wait on CI, a runner, a deploy or a worker, keep waiting with Monitor or ScheduleWakeup. Do not end the turn to wait.
- If a runner or service is down, poll it every few minutes. Resume when it is back. Do not ask the user to say "continue".
- If a step needs the user (a login, a secret, a taste call, a repo that is not owned), name it as a block with its reason. Finish every other step first.
- If you need a skill you ran earlier in this session, run it again. The copy in context can be older than the installed skill.

# Comments

Default to NO comment. Code says *what*; a comment earns its place only by saying *why* — intent, a non-obvious tradeoff, a gotcha, an invariant, or a link to a ticket/source. If a better name makes the comment unnecessary, rename instead.

Good (keep): `// retry twice: upstream returns 503 on cold start`, `// O(n²) is fine, n < 100 here`, a `ponytail:` marker naming a deliberate shortcut.

Bad (never write): restating the code (`// increment i`, `// loop over users`), obvious docstrings on obvious getters, commented-out code (delete it, git remembers), decorative separators (`// ==== helpers ====`), and comments that narrate the change you just made (`// added null check`).

A comment that can drift out of sync with the code is a liability — update it with the code or delete it.

# Writing instructions for agents

When writing text an agent will *execute* — skill files, `CLAUDE.md`/`AGENTS.md`, prompt templates, runbooks, ticket acceptance criteria — follow the rules below. They do not apply to conversational replies, rationale prose, or code comments.

@~/.claude/STYLE.md

# graphify
- **graphify** (`~/.claude/skills/graphify/SKILL.md`) - any input to knowledge graph. Trigger: `/graphify`
When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

# Second brain

- If you start non-trivial work on a project, read its project note first.
- Read it with the `vault` MCP tool `read_note`, path `projects/<name>`.
- If the project name is unknown, run the `vault` tool `list_notes` on `projects`.
- If you are about to re-investigate a problem, search past sessions first.
- Search them with the `session-search` skill.

# MercadoLibre lookups

- If a task needs MercadoLibre search results or listing details, call the meli-proxy before scraping by hand.
- Use `GET https://meli.litoral.lat/search?q=<query>&page=1` or `GET https://meli.litoral.lat/item/<MLA id>`. Both return JSON.
- It answers only on the owner's Tailscale devices. Each `page` above 1 adds up to 15 s.

# Forgejo (git.litoral.lat)

- If a repo's `origin` points at `git.litoral.lat`, use `fj` (forgejo-cli) for forge work instead of `gh`. `gh` only talks to GitHub.
- This applies whenever a skill says `gh`. Map `gh pr create` to `fj pr create "<title>" --body-file <file> --base <base>`.
- Map `gh pr view`/`checks`/`checkout`/`merge` to `fj pr view <n>`, `fj pr status <n>`, `fj pr checkout <n>`, `fj pr merge <n> -M squash`.
- Map `gh pr list` to `fj pr search`. Add `-s all` to include closed PRs. Map `gh issue <cmd>` to `fj issue <cmd>`.
- Post a PR comment with `fj pr comment <n> "<body>"`. Post an issue comment with `fj issue comment <n> "<body>"`.
- `fj` has no raw API command. For anything else, call the Forgejo REST API (`/api/v1`, Gitea-compatible) with `curl`.
- Read the token for `curl` with `printf 'protocol=https\nhost=git.litoral.lat\n\n' | git credential fill | sed -n 's/^password=//p'`.
- Send it as `-H "Authorization: token $TOKEN"`. Never print the token or write it to a file.
- Draft pending review comments with `POST /repos/{owner}/{repo}/pulls/<n>/reviews` and `"event": "PENDING"`. `fj pr review` only lists reviews.
- Forgejo has no GraphQL. Replace any `gh api graphql` step with the REST endpoint it needs.
- Clone with `https://git.litoral.lat/<owner>/<repo>.git`. Git's credential helper authenticates HTTPS without a prompt.
- If SSH fails with "Permission denied", switch to the HTTPS URL. Do not ask for a key passphrase.
- If `fj whoami` fails, stop and ask the user to run `fj -H git.litoral.lat auth add-token`. Do not fall back to scraping the web UI.

# Documents and visuals

- Never use Claude Docs or the `anthropic-skills:docs` skill unless I name a Claude Doc.
- For reports, mockups or visuals, use HTML.
- If an Artifact tool exists, publish HTML with it. Show the link.
- If no Artifact tool exists and the session runs in Orca, use `orca-chat-visuals`.
- If no visual tool exists, write the HTML to a local file outside the repo.
- Open the file with `open <path>`. Show its path.

# Launching Chrome

- If a script launches Chrome, use `~/.local/share/zanni-trial/chrome/chrome-for-agents`. Never launch `/Applications/Google Chrome.app`.

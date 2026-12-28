# Documentation

Index and conventions for this folder. One doc type per folder; the folder and the
frontmatter `status` tell you the state.

| Folder | Holds |
|---|---|
| adr/ | Architecture decisions, numbered, immutable once accepted |
| backlog/ | inbox.md, `claude-design.md` (the queue), done/ per month |
| ideas/ plans/ designs/ | The path from thought to build |
| reviews/ changes/ | Dated records; never rewritten |
| guides/ methodology/ | Living procedures and working rules |
| templates/ archive/ | Doc templates; finished or obsolete docs |

Folders are created when their first doc exists; today: `reviews/`, `changes/`, `backlog/`, `templates/`.

Rules: frontmatter on every doc; relative links; drafts older than 2 months are promoted
or deleted; moving a file changes its state.
Routine: capture daily, triage weekly, prune monthly.
Check: `python3 ~/.claude/skills/docs-architect/docs_lint.py docs`

## Diagrams

Three surfaces, one diagram per surface. A diagram that belongs to a doc page is an
inline fenced Mermaid block (GitHub renders fences in place); a diagram browsed on its
own is a `.mmd` file (GitHub renders `.mmd` file views natively); a complex layout is a
`.d2` source rendered to `.svg` and committed. Commit source and rendered `.svg`
together; edit the source, never the SVG; never gitignore the `.svg`. Render with
`task docs:diagrams` (d2 required; mmdc optional for local `.mmd` exports). Sources
live under `docs/diagrams/`; group into domain subfolders as they grow. Conventions:
the d2-architect skill.

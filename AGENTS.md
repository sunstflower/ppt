# AGENTS.md

## Scope
- This file applies to the entire repository rooted here.

## Repository summary workflow
- When asked to summarize the past 30 days of repository activity, use local git history first.
- Collect commits with `git log --since='30 days ago' --date=short --pretty=format:'%h|%ad|%an|%s'`.
- Collect author counts with `git shortlog -sne --since='30 days ago'`.
- Collect aggregate churn with `git log --since='30 days ago' --shortstat --pretty=tformat:` and summarize changed files, insertions, and deletions.
- Check merge commits with `git log --since='30 days ago' --merges`.

## Pull requests and issues
- Prefer GitHub data only when network access is available.
- If GitHub is unreachable, state clearly that pull request and issue summaries cannot be verified from the local clone alone.
- Do not invent PR or issue counts; mark them as unavailable when remote data cannot be fetched.

## Reporting format
- Report commit totals, active authors, notable commit subjects, and aggregate churn.
- Separate confirmed local facts from unavailable remote metadata.
- Mention if the working tree has uncommitted changes, because they are not part of the 30-day commit summary.

## Maintenance
- Keep this file updated when the repository adopts a new hosting platform, workflow, or reporting requirement.
- Keep instructions concise and operational.

## Animation requirements
- For software engineering knowledge-point modules, use `framer-motion` to build intuitive instructional animations, not just static card entry effects.
- Animations should directly express the concept being explained, such as flow progression, layered decomposition, requirement refinement, or testing defense/feedback loops.
- The four core topics (`需求分析`, `软件过程模型`, `系统设计`, `测试`) should all include visible concept-demo animations that help classroom presentation and understanding.
- Prefer lightweight, readable motion with clear semantic mapping; animations must support comprehension rather than distract from content.

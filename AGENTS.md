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

## UI requirements
- UI must stay concise and should appear only where it is needed.
- Avoid decorative elements that do not help explain the current knowledge point.
- Topic landing pages should focus on title, short context, and subtopic navigation buttons.
- Subtopic detail pages should focus on the current concept, essential navigation, and the animation canvas.
- Controls, legends, labels, and helper text should appear only when they support learning and should not compete with the main animation.
- Prioritize readability and classroom presentation over visual complexity.

## Page design rules
- The home page should serve only as the entry point for the four top-level topics.
- Top-level topic pages should serve only as subtopic navigation hubs.
- Each subtopic page should focus on one knowledge point only.
- Avoid adding sidebars, dashboards, dense text panels, or unrelated content blocks unless the user explicitly asks for them.
- Keep navigation minimal and keep the animation area as the main focus.

## Scope control rules
- Before adding any UI element, ask whether it directly helps explain the current animation concept.
- If an element does not support the teaching goal, do not add it by default.
- Do not add product-oriented features such as auth flows, user systems, comments, favorites, or operations modules unless explicitly required.
- Do not expand the project into a general platform beyond the educational animation use case.

## Delivery rules for subtopic pages
- One page should cover one clear subtopic or one explicit comparison topic.
- Prefer short labels, concise supporting text, and direct interactions.
- The animation should remain the primary content, with supporting UI kept secondary.
- Use the simplest structure that clearly presents the concept.

## Subtopic page spec rules
- For process model pages, focus on model structure, flow, iteration, comparison, or risk progression depending on the subtopic.
- For requirements pages, focus on actor/use-case flow or DFD-style data movement.
- For design pages, focus on class structure/relationships or sequence interaction timing.
- For testing pages, focus on path traversal or test-case derivation logic.
- Keep each page scoped to the minimum elements needed to explain that single concept.

## Subtopic review checklist
- Does the page explain exactly one subtopic?
- Is the animation the main focal area?
- Can any UI element be removed without harming comprehension?
- Are labels and helper texts short enough for classroom presentation?
- Does the page avoid product-style complexity unrelated to the teaching objective?

## Interaction rules
- Prefer simple interactions such as step switching, highlight toggles, play/pause, or branch switching.
- Avoid complex forms, heavy user input, puzzle-like interactions, or deep modal flows.
- If a concept can be explained clearly without user interaction, prefer the simpler non-interactive or lightly interactive approach.
- Keep interaction patterns consistent within the same page.

## Visual language rules
- Use color, motion, and hierarchy to clarify meaning rather than decorate the screen.
- Keep semantic mappings consistent, such as using the same color for the same kind of state or object.
- Ensure the animation area remains visually dominant over supporting UI.
- Preserve enough whitespace for classroom readability.

## Copy rules
- Use concise instructional language, not promotional wording.
- Prefer short labels and short supporting text.
- Keep terminology consistent across routes, page titles, buttons, legends, and explanations.
- Remove text that does not improve understanding of the animation.

## Storyboard guidance
- Before implementing a subtopic page, define a short animation sequence with a clear beginning, progression, and end state.
- Prefer 3 to 4 major animation beats per page.
- Each beat should communicate one visible teaching point.
- For comparison pages, align both sides in time so the differences are easy to observe.
- For flow pages, reveal transitions in the same order that the concept is taught.

## Delivery priority guidance
- When choosing which pages to implement first, prefer pages that establish reusable animation patterns.
- Prioritize one representative page for each major pattern: process flow, data flow, relationship diagram, and testing logic.
- Reuse proven interaction patterns instead of inventing a new interaction system for every page.

## State model rules
- Define the page state model before implementing animations.
- Prefer a minimal state set such as current step, play state, active node, active path, and selected variant.
- Avoid adding state that exists only for decorative motion.
- Keep state names tied to teaching meaning, not vague visual behavior.

## Component design rules
- Prefer reusable teaching-oriented components such as stage containers, step controls, node blocks, links, and comparison layouts.
- Only abstract a component when it is likely to be reused or when it clearly improves structure.
- Do not over-componentize one-off teaching logic.
- Favor component names that reflect instructional purpose.

## Data modeling rules
- Keep steps, nodes, paths, legends, and relationships data-driven when practical.
- Prefer data structures that reflect teaching semantics.
- Keep page-specific data close to the page unless multiple pages truly share the same model.

## Course content requirements
- The project goal is to generate interactive animation pages for software engineering course knowledge points.
- Each top-level topic page should mount buttons for its subtopics.
- Clicking a subtopic button should navigate to a dedicated subtopic route.
- Each subtopic should be implemented as an independent animation page rather than being merged into a single large topic animation.

## Design principle
- The project should focus only on the implementation of the animation functionality.
- The core purpose is to use interactive animations to present software engineering knowledge points clearly and directly.
- Do not over-design features beyond that main purpose.
- Avoid adding product-style capabilities, extra workflows, or unrelated pages unless they directly support the educational animation experience.
- Route design, page structure, and UI choices should all serve the animation-first teaching goal.

## Required topic coverage
- `软件过程模型` must cover: `瀑布模型`、`快速原型模型`、`增量模型`、`螺旋模型`、`喷泉模型`、`敏捷模型`、`统一过程模型`、`瀑布模型 VS 敏捷模型`.
- `需求分析` must cover: `用例图执行流程`、`数据流图（DFD）数据流动`.
- `系统设计` must cover: `类图（类 + 属性 + 方法 + 聚合｜关联｜继承｜依赖四种关系）`、`顺序图（对象交互过程，以登录场景为例演示）`.
- `测试` must cover: `白盒测试路径走查`、`黑盒测试用例生成（等价类划分 + 边界值）`.

## Route planning guidance
- Prefer a two-level routing structure: top-level topic routes plus subtopic detail routes.
- Suggested examples include `/process-model/waterfall`, `/requirements/use-case-flow`, `/design/class-diagram`, `/testing/white-box-path`.
- Topic landing pages should act as navigation hubs for their subtopics before entering the detailed animation pages.

## Structure guidance
- Keep topic definitions centralized when possible, such as using a shared data file for titles, slugs, and descriptions.
- Prefer reusable layout components for topic landing pages and subtopic skeleton pages to keep structure consistent.
- Add new subtopic pages inside the corresponding topic folder under `src/pages/`.

## Implementation constraint
- If the user asks not to change code yet, prioritize updating `README.md`, `AGENTS.md`, route planning, and content structure first.
- Remove outdated animation modules when they no longer match the required per-subtopic page architecture.
- When implementing new pages, prefer the simplest structure that supports the animation scenario without adding unrelated features.

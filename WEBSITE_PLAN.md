# TheOverthoughtGuy Website Plan

Status: Living plan
Version: 0.7
Last updated: 2026-11-30

This document is the working plan for theOverthoughtGuy website. It is intentionally open to change. The core idea should remain stable while the projects, quests, content, visual details, and technical decisions evolve over time.

## Current direction — game-first pivot

The previous Stronghold homepage direction is now archived as design history. The active product direction is a small game website with only three tabs:

```text
HOME    → The playable game
QUESTS  → Projects being worked on or planned
NOTES   → Writing, observations, and field notes
```

The website should open directly into a game rather than an introduction page. The game is the identity of theOverthoughtGuy; the Quests and Notes tabs show the work and thinking behind it.

### Current game concept: The Thought Loop

The player is given a simple decision and must commit before their thoughts multiply into an impossible loop.

Core loop:

```text
Question → Choose a response → Mental noise changes → Next question → Ship or loop
```

The game is intentionally short and replayable. A successful run ends with `SHIPPED`; too much delay ends with `LOOP DETECTED`.

The first version has:

- Four decision rounds
- Four choices per round
- A mental-noise meter
- Action choices that keep noise low
- Delay, scope, and self-doubt choices that increase noise
- A shipped ending and a looped ending
- Play again functionality

Current tab state:

- Home contains the primary playable experience
- Quests contains the first featured territory: The Marauder's Map
- Notes is intentionally empty until writing is ready

Result signal behavior:

- Before and during play, the animated signal displays `?`
- After shipping, it resolves to `✓`
- After a loop is detected, it resolves to `∞`

### Active visual direction

The visual language is a dark editorial game page inspired by old broadsheets and magical newspapers without copying any existing franchise or assets:

- Ink-black background
- Warm paper typography
- Brass and muted-red accents
- Serif headlines
- Editorial rules and issue labels
- Minimal animated signal mark on the game screen

The animation should remain quiet and atmospheric: rotating rings, breathing signal, and subtle movement around the question rather than distracting game effects.

## 1. Vision

The website will be a gamified digital stronghold for ideas, tools, experiments, and future ventures.

It should feel like a combination of:

- A founder's headquarters
- A personal journey map
- A holding company landing page
- A project archive
- A field journal
- A lightly gamified exploration experience

The site should communicate that theOverthoughtGuy is not presenting a finished career. It is documenting an ongoing expedition.

Core statement:

> From a remote place, still travelling — building tools, systems, and ideas along the way.

## 2. Product position

The website is not primarily a résumé, blog, or traditional portfolio. It is the public-facing operating system for a growing personal holding company.

TheOverthoughtGuy is the founder, explorer, and narrator.

The Stronghold is the parent identity and central headquarters.

Projects are territories or outposts that may eventually become independent products, brands, or companies.

Field Notes document the thinking behind the work.

Quests describe current objectives and make progress visible.

## 3. Brand architecture

```text
THEOVERTHOUGHTGUY
Founder, explorer, and narrator
│
└── THE STRONGHOLD
    Parent identity / holding company
    │
    ├── TERRITORIES
    │   ├── Ledgermind
    │   ├── AINPC
    │   └── Small tools and future products
    │
    ├── EXPEDITIONS
    │   └── Career, locations, milestones, and experiments
    │
    ├── FIELD NOTES
    │   └── Writing, observations, and lessons
    │
    └── QUESTS
        └── Current objectives and future ambitions
```

This structure allows future projects to grow into their own identities without disconnecting them from the parent stronghold.

## 4. Primary audience

The first version should serve three audiences:

1. Curious visitors who want to understand who theOverthoughtGuy is.
2. Potential collaborators, clients, or early users who want to understand what is being built.
3. The founder himself, using the site as a public record of progress and direction.

The experience should remain understandable even if a visitor does not understand the game language immediately. Every game-like term should have a clear real-world meaning behind it.

## 5. Experience principles

### 5.1 The world comes before the mechanics

The identity, story, map, and projects should be compelling even before points, badges, or unlocks exist.

### 5.2 Gamification should represent real progress

Achievements, levels, and progress indicators should correspond to meaningful actions such as shipping a tool, completing research, publishing a note, or reaching a milestone.

### 5.3 The site should feel alive

Projects, locations, active quests, and field notes should change over time. The home page should show current status rather than remain a static introduction.

### 5.4 Empty space is part of the story

An empty Projects page is acceptable if it is presented as unexplored territory, not as an unfinished screen.

### 5.5 Serious, not childish

The gamification should feel like an expedition, operating system, or strategy interface rather than a cartoon game.

### 5.6 Mobile is a first-class experience

The map, cards, navigation, and text should work naturally on small screens. The mobile version should not feel like a compressed desktop layout.

## 6. Information architecture

Initial navigation:

```text
Home / Stronghold
├── Journey Map
├── Territories / Projects
├── Quests
├── Field Notes
└── About the Founder
```

Suggested navigation labels:

| User-facing label | Meaning |
| --- | --- |
| Stronghold | Homepage and central headquarters |
| Map | Personal and professional journey |
| Territories | Projects, products, and tools |
| Quests | Current goals and active work |
| Field Notes | Writing and observations |
| Founder | About page and personal context |

The navigation can begin with conventional labels and gradually adopt more world-building language as the site becomes familiar.

## 7. Page plans

### 7.1 Home / Stronghold

Purpose: establish the world, explain the ambition, and direct visitors into the experience.

Recommended sections:

1. Identity and status bar
   - THEOVERTHOUGHTGUY wordmark
   - Current status
   - Current location or stronghold name
   - Navigation

2. Hero statement
   - Origin story
   - Current ambition
   - One primary action: Enter the Stronghold or Explore the Map

3. Expedition snapshot
   - Origin location
   - Current location
   - Years or stages of journey
   - Current focus

4. Active quest
   - The main thing currently being built
   - Progress state
   - Link to the relevant project

5. Featured territory
   - One highlighted project
   - Short description
   - Current status

6. Latest field note
   - Most recent writing or observation

7. Future horizon
   - A small section showing upcoming ambitions or unexplored territory

### 7.2 Journey Map

Purpose: replace a conventional résumé with a visual, story-driven record of the journey.

Working name: The Expedition Map.

Each map node may contain:

- Date or time period
- Geographic location
- Life or career stage
- What happened
- What was learned
- Related skill, project, or quest
- Optional media

The map can use a connected path, coordinate grid, constellation, or stylized geographic view. The visual metaphor should remain flexible until the real journey data is collected.

Initial states:

```text
Origin → Early experiments → Important chapters → Current stronghold → Future horizon
```

### 7.3 Territories / Projects

Purpose: present the holding company's projects as an expanding collection of outposts.

Initial territories:

- Ledgermind
- AINPC
- Small tools
- Future projects

Project card fields:

- Name
- Emblem or visual identifier
- One-line description
- Category
- Status
- Progress
- Current objective
- Last updated date
- Link to details, demo, or repository when available

Project detail fields:

- Why it exists
- Problem being explored
- Current stage
- What has been built
- What is being tested
- Technology or materials used
- Changelog
- Next objective
- Related quests and field notes

Project status vocabulary:

```text
HORIZON   Not started or only an ambition
SCOUTING  Research and exploration
BUILDING  Actively being developed
TESTING   Being validated with real use
DEPLOYED  Available to people
PAUSED    Temporarily inactive
ARCHIVED  Completed, retired, or intentionally closed
```

Empty-state copy for the initial Projects page:

> The first territories are still being mapped. New outposts will appear here as they are claimed.

### 7.4 Quests

Purpose: make current progress visible and give the site a reason to change.

Quest fields:

- Title
- Description
- Related project
- Status
- Progress
- Start date
- Target date, if useful
- Reward or unlocked area
- Completion note

Quest states:

```text
LOCKED → AVAILABLE → ACTIVE → COMPLETED → ARCHIVED
```

Example quests:

- Ship the first Ledgermind prototype
- Publish the first field note
- Complete the first AINPC experiment
- Build three useful small tools
- Add the first chapter to the Expedition Map

The first implementation can show quests as static content. A full user account or live points system is not required.

### 7.5 Field Notes

Purpose: give the stronghold a voice and create a stream of new content.

Possible categories:

- Building
- Thinking
- Technology
- Travel
- Experiments
- Lessons

Each note should be short enough to publish consistently. The writing section should feel like dispatches from the journey, not an obligation to produce polished essays every time.

### 7.6 Founder / About

Purpose: make the person behind the system understandable.

Suggested content:

- Who theOverthoughtGuy is
- Where the journey began
- What he is trying to build
- Why the stronghold exists
- Areas of curiosity
- Working principles
- Contact and social links

Possible heading:

> The person behind the stronghold.

## 8. Gamification model

The first version should use four connected systems.

### 8.1 Rank

Ranks represent the overall stage of the journey.

```text
Observer → Wanderer → Builder → Cartographer → Architect → Founder
```

Ranks should be descriptive, not competitive. There should be no pressure to compare progress with other visitors.

### 8.2 Territories

Projects are the primary visible proof of progress. A new territory is created when a new product, tool, or major experiment begins.

### 8.3 Quests

Quests show what is currently happening. They create a clear “next action” for the founder and a clear story for visitors.

### 8.4 Achievements

Achievements mark meaningful moments.

Possible achievements:

- First Tool Shipped
- First Territory Claimed
- Built in Public
- First Collaborator
- Three Experiments Completed
- Long-Distance Builder
- Still Travelling

Points are optional. If added later, they should be derived from completed work rather than manually inflated.

## 9. Data model for future content

The site should eventually represent content as structured records, even if the first version stores them directly in code.

```text
Project
  id
  name
  slug
  description
  category
  status
  progress
  emblem
  links
  createdAt
  updatedAt

Quest
  id
  title
  description
  status
  progress
  projectId
  startedAt
  completedAt

JourneyNode
  id
  title
  location
  date
  description
  type
  relatedProjectIds

FieldNote
  id
  title
  excerpt
  body
  category
  publishedAt
  relatedProjectIds

Achievement
  id
  title
  description
  unlockedAt
  relatedProjectId
```

This keeps the site ready for a content system later without requiring one immediately.

## 10. Visual system

The existing visual foundation should evolve rather than be discarded.

### Colors

- Deep charcoal or near-black background
- Warm off-white primary text
- Acid lime for active states and calls to action
- Muted gray for supporting information
- Optional amber, blue, or red for status categories

### Typography

- Large editorial headline for the founder's voice
- Compact uppercase labels for system information
- Highly readable body text for notes and project descriptions
- Monospaced or technical-looking text only for metadata and coordinates

### Graphic language

- Thin connecting lines
- Coordinates and timestamps
- Map paths
- Project emblems
- Status indicators
- Numbered sections
- Grids and generous negative space

### Motion

- Introductory fade and slide transitions
- Map nodes appearing along the journey
- Project cards responding subtly on hover
- Progress indicators animating when a page loads
- Reduced-motion support for accessibility

Motion should reinforce exploration and progress, not slow down reading.

## 11. Technical direction

The current project uses React Native, Expo, and React Native Web. The first implementation should preserve that foundation and focus on reusable components.

Suggested component areas:

```text
App shell
├── Header / navigation
├── Status bar
├── Section heading
├── Project card
├── Quest card
├── Journey node
├── Progress indicator
├── Field note card
└── Footer
```

Recommended early technical choices:

- Keep the initial content local and easy to edit
- Use route-like screen separation before introducing a backend
- Create a shared theme for colors, spacing, typography, and status states
- Keep project, quest, and journey data separate from presentation components
- Add a content management system only when frequent updates justify it

## 12. Delivery phases

### Phase 0: Planning and content preparation

- Confirm the brand vocabulary
- Define the origin story
- List the first journey nodes
- Write the first homepage copy
- Define initial project records
- Choose the first active quest

Output: approved content and design direction.

### Phase 1: Stronghold MVP

- Homepage
- Responsive navigation
- About section
- Projects page with intentional empty state
- Initial visual system
- Basic journey map placeholder
- Static active quest

Success condition: a visitor understands who you are, what you are building, and where to explore next.

### Phase 2: Living map and territories

- Interactive journey map
- Project detail pages
- Project status system
- Related quests and field notes
- Better mobile interactions

Success condition: the site can document real progress without redesigning the structure.

### Phase 3: Gamification layer

- Achievements
- Rank or progression display
- Unlockable map areas
- Animated transitions
- Activity and update history

Success condition: the game layer makes progress more understandable and enjoyable.

### Phase 4: Holding company expansion

- Independent project sites or subdomains
- Shared project identity system
- Public changelogs
- Newsletter or dispatch system
- Collaboration and contact workflows
- Optional visitor accounts or community features

Success condition: new ventures can be added without making the stronghold feel cluttered.

## 13. What is intentionally out of scope for the first version

- User accounts
- Public leaderboards
- Complex points economy
- Multiplayer features
- Heavy 3D environments
- A full CMS before content volume requires it
- Overly detailed project case studies before the projects exist

These can be considered later, but they should not delay the first stronghold experience.

## 14. Open decisions

These decisions should remain open until the content and first visual prototype make them easier to answer.

1. What is the exact name of the parent stronghold?
2. Is the stronghold a personal brand, a legal holding company, or a fictional layer over a personal brand?
3. What is the exact origin location and how should it be represented?
4. Should the journey map be geographic, timeline-based, or a hybrid?
5. Should the main navigation use conventional labels or fully immersive terms?
6. Will projects have separate domains in the future?
7. Should visitors be able to interact with the gamification, or is it primarily a visual representation of the founder's progress?
8. What is the first real active quest?
9. Which project should be the first featured territory?
10. How often should the site be updated?

## 15. Initial content checklist

Before implementation, collect:

- One-sentence personal introduction
- Origin location
- Three to six journey milestones
- Current location or current phase
- One clear long-term ambition
- One current quest
- Short descriptions for Ledgermind and AINPC
- List of small tools, even if incomplete
- First three field-note ideas
- Contact and social links

## 16. Update log

### Version 0.6 — 2026-11-30

- Removed the Home subtitle, brief label, and account/scoreboard footnote
- Made Quests and Notes empty tab shells
- Connected the animated signal to game outcomes
- Added `✓` for a shipped result and `∞` for a detected thought loop

### Version 0.7 — 2026-11-30

- Started the UI-only refinement phase with content frozen
- Added clearer typography hierarchy and spacing across the game shell
- Added hover and press feedback to tabs, buttons, and choices
- Added improved responsive layouts for compact screens
- Added minimal empty states for Quests and Notes without adding project or note content
- Added accessibility labels and hints to the main interactive controls
- Refined the animated signal presentation and game panel styling

### Version 0.8 — 2026-12-28

- Added The Marauder's Map as the first live territory in Quests
- Connected the territory card to the deployed map at `unofficial-hp-worldfanmap.theoverthoughtguy.workers.dev`
- Kept The Thought Loop as the parent site's primary Home experience

### Version 0.5 — 2026-11-30

- Pivoted from the Stronghold homepage to a game-first website
- Limited navigation to Home, Quests, and Notes
- Defined `The Thought Loop` as the first playable game
- Implemented the first playable decision loop in `App.js`
- Kept the previous Stronghold direction in this document as archived design history

### Version 0.4 — 2026-11-30

- Shifted the visual direction toward a dark magical broadsheet / newspaper aesthetic
- Replaced the static current-position graphic with an animated astrolabe-style position map
- Added slow rotating rings, a pulsing current marker, signal halo, and compass directions
- Replaced the neon green palette with ink black, warm paper, brass, and muted red tones

### Version 0.3 — 2026-11-30

- Fixed the blank localhost page caused by importing `useRef` from the wrong package
- Reloaded the Expo web page and confirmed the Stronghold homepage renders

### Version 0.2 — 2026-11-30

- Implemented the first Stronghold homepage in `App.js`
- Added responsive navigation with in-page section scrolling
- Added the Stronghold hero and current-position instrument panel
- Added the Expedition Map, active Quest, Territories, and Field Note sections
- Added structured local content arrays for journey nodes and territories
- Added compact mobile layouts for the homepage experience
- Confirmed no workspace diagnostics are reported for the implementation

### Version 0.1 — 2026-11-30

- Defined the website as a gamified digital stronghold
- Established the holding-company and territory metaphor
- Added the Expedition Map, Territories, Quests, and Field Notes concepts
- Added initial page, content, visual, technical, and delivery plans
- Kept the plan intentionally open for future changes


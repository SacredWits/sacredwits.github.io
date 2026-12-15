# Sacred Wits

A fixed, stage-by-stage learning library for homeschooling families, in six languages: English (`en`), Arabic (`ar`), Urdu (`ur`), Roman Urdu (`ur-latn`), Hindi (`hi`) and Bengali (`bn`).

## How visitors move through the site

```
Home ── Islamic Learning ─┬─ For Parents (pregnancy–3) ─ subjects ─ numbered lessons
     │                    ├─ Foundation (4–7)  ─ subjects ─ numbered lessons
     │                    ├─ Primary    (8–11) ─ subjects ─ numbered lessons
     └─ School Subjects   ├─ Middle     (12–14)─ subjects ─ numbered lessons
                          └─ Explore by topic ─ subject ─ all lessons, basics first
                                                          (incl. Teens & adults)
```

Every screen offers at most six choices, shows "You are here" at the top, and every lesson has Previous / Next buttons. There is a search box on the home page. Nothing is sorted by date.

## The map of the site: `src/config/curriculum.ts`

Tracks, stages and subjects (with names in all six languages) are defined in this one file. Add or rename a subject there and every menu and page follows.

**For Parents** (stage `parents`) has its own subjects, written for mothers and fathers:

| Islamic Learning | School Subjects |
|---|---|
| `before-birth` Before Birth & the Newborn | `talk-read` Talking & Reading Together |
| `first-words` First Words of Faith | `play-learn` Learning Through Play |
| `good-habits` Good Habits & Manners | `numbers-shapes` Numbers, Shapes & Patterns |
| `home-of-faith` A Home of Faith | `senses-nature` Senses & Nature |
| `stories` Stories to Tell | `screens` Screens & Little Ones |
| `parent-heart` The Parent's Heart | `healthy` Growing Up Healthy |

Example: `src/content/lessons/islamic/parents/first-words/01-bismillah/en.md`. Parent lessons appear only under For Parents, not under "Explore by topic".

## Adding a lesson

One folder per lesson, one file per language:

```
src/content/lessons/<track>/<stage>/<subject>/<NN-lesson-name>/<lang>.md
```

Example: `src/content/lessons/islamic/primary/beliefs/01-who-is-allah/en.md`

- `<track>`: `islamic` or `academic`
- `<stage>`: `parents` (guidance for mothers and fathers, pregnancy to age 3), `foundation`, `primary`, `middle` or `open` (teens & adults; shown under "Explore by topic")
- `<subject>`: a subject slug from `curriculum.ts` (For Parents uses its own subjects, listed above)
- `<NN-lesson-name>`: the number sets the order; the name becomes the web address
- `<lang>`: `en`, `ar`, `ur`, `ur-latn`, `hi` or `bn`

```yaml
---
title: Who is Allah?
summary: One plain sentence shown in lists.
---
Lesson text in Markdown.
```

Optional: `status: planned` (listed as "Coming soon", no page yet), `cover`, `coverAlt`, `source`.

To move or reorder a lesson, rename its folders. A wrong track, stage or subject stops the build with a clear message.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321/  (search only works after a build)
npm run build    # static site in dist/ plus the search index
npm run check    # type and content checks
```

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`).

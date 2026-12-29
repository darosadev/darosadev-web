# Storyblok Setup

This site reads published content from Storyblok space `286666972130145` at request time. Publishing content in the Storyblok UI requires no code changes or redeployment; responses may be cached for up to five minutes (`max-age=60, s-maxage=300, stale-while-revalidate=600`).

The schema below is already provisioned in the space. The CDN client (`src/lib/server/storyblok.ts`) is the frontend contract for it — keep both in sync when fields change.

## Environment

Set this server-only variable locally and in the production runtime:

```sh
STORYBLOK_DELIVERY_API_TOKEN=your-public-delivery-token
```

Use the **Public** token type (Settings → API-Access). The integration only requests the published CDN API, so this value is never included in browser JavaScript. A **Preview** token can be added later if the visual editor is enabled.

## Content Structure

| Path | Component | Purpose |
| --- | --- | --- |
| `home` | `site` | Homepage singleton |
| `posts/*` | `post` | Blog articles |
| `projects/*` | `project` | Portfolio entries |

The folder names are part of the integration and must remain `posts` and `projects`.

## `site` Component

Root-level `home` story fields:

| Field | Type |
| --- | --- |
| `hero_enabled` | Boolean (hides/shows the hero section) |
| `hero_file_name` | Text |
| `hero_greeting` | Text |
| `hero_description` | Text |
| `hero_interests` | Text |
| `hero_type_speed` | Option: Instant (0ms) / Very fast (15ms) / Fast (25ms) / Normal (35ms) / Slow (60ms) |
| `github_url` | Link |
| `x_url` | Link |
| `linkedin_url` | Link |
| `about_name` | Text |
| `about_role` | Text |
| `about_location` | Text |
| `about_stack` | Text |
| `about_editor` | Text |
| `about_os` | Text |
| `about_bio` | Richtext |
| `contact_text` | Textarea |
| `contact_email` | Text |

## `post` Component

| Field | Type |
| --- | --- |
| `title` | Text, required |
| `excerpt` | Textarea |
| `published_at` | Datetime, date only |
| `tags` | Multi-option |
| `reading_time` | Text |
| `cover_image` | Asset, images only |
| `body` | Richtext, required |
| `seo_title` | Text |
| `seo_description` | Textarea |

Post stories live in the `posts` folder; each story's slug becomes its URL: `/posts/<slug>`.

## `project` Component

Same fields as `post`, except `body` is optional (link-only projects are valid), plus:

| Field | Type |
| --- | --- |
| `external_url` | Link |

Project stories live in the `projects` folder; each story's slug becomes its URL: `/projects/<slug>`.

Rich-text bodies are sanitized server-side (safe tags/attributes only) before rendering, and `seo_title` / `seo_description` override the default title/description metadata on detail pages when set.

Only published stories are served; drafts are intentionally not returned until preview support is added.

# SponsorKit Maintenance Guide

Internal guide for maintaining GitHub Sponsors assets and repository perks across `zoedsoupe`, `zeeetech`, and `taina-labs`.

(Kept separate from `README.md` so it doesn't show up on the public GitHub profile.)

## How it works

- Config: [`sponsor.config.ts`](./sponsor.config.ts)
- Workflow: [`.github/workflows/sponsors.yml`](./.github/workflows/sponsors.yml)
  - Runs daily at `06:00 UTC`, on `workflow_dispatch`, and on pushes to `master` touching the SponsorKit config/workflow.
  - Requires repository secret `SPONSORKIT_GITHUB_TOKEN` (classic GitHub PAT with `read:user` scope).
- Generated assets in `sponsorkit/` (served from `master`):
  - `sponsors.svg` / `sponsors.png` — full sponsor wall (all active tiers + past/one-time sponsors).
  - `sponsors.wide.svg` — wider (`1000px`) version of the full sponsor wall.
  - `sponsors.community.svg` — only `< $100/mo` (Backers, Supporters, Past Sponsors), used below explicit HTML Bronze/Gold blocks so top-tier sponsors aren't duplicated.
  - `sponsors.hero.svg` — only `>= $300/mo` (Gold Production Partners).
  - `sponsors.data.json` — raw sponsor metadata with unescaped URLs (SVG/PNG renders escape `&` to `&amp;` via `onBeforeRenderer` so XML/PNG rendering doesn't break on query params).

Base raw URL:

```text
https://raw.githubusercontent.com/zoedsoupe/zoedsoupe/master/sponsorkit/<file>
```

## What syncs automatically vs. manually

### Automatic (no repo edits needed)
- **Supporters ($10/mo), Backers ($20/mo), Past / one-time sponsors:** the daily GitHub Action regenerates the SVGs and every connected repo updates automatically.
- **Secondary repos** (using `sponsors.svg`): new Bronze/Gold sponsors also show up there automatically.

### Manual steps when a new Bronze ($100/mo) or Gold ($300/mo) joins (or leaves)
GitHub renders `<img src="...svg">` as a static image, so links inside SVGs aren't clickable on GitHub READMEs. Because Bronze and Gold tiers include clickable company links (and optional UTM params), flagship repos use explicit HTML `<a>` blocks above `sponsors.community.svg`:

1. If the sponsor asks for a custom URL or UTM query parameters, add an entry in `onSponsorsReady` inside [`sponsor.config.ts`](./sponsor.config.ts).
2. Update the Bronze (or top-of-README Gold hero) HTML block in the flagship repos + profile README:
   - `zoedsoupe/zoedsoupe` (`README.md`)
   - `zoedsoupe/peri` (`README.md`)
   - `zoedsoupe/anubis-mcp` (`README.md`)
   - `zeeetech/pesque` (`README.md`, `README.pt-BR.md`)
   - `taina-labs/taina` (`README.md`)
   - `zoedsoupe/exlings` (`README.md`, `README.pt-BR.md`)
3. For Elixir packages published to Hex, HexDocs updates on the next `mix hex.publish` / `mix hex.docs`.

## Adding SponsorKit to a new repository

### 1. Add the Sponsors section to `README.md`

Standard repository (auto-syncs all tiers):

```markdown
## Sponsors

<p align="center">
  <a href="https://github.com/sponsors/zoedsoupe">
    <img src="https://raw.githubusercontent.com/zoedsoupe/zoedsoupe/master/sponsorkit/sponsors.svg" alt="Sponsors" />
  </a>
</p>
```

Flagship repository (clickable Bronze logos + auto-synced community SVG):

```markdown
## Sponsors

### Bronze Sponsors

<p align="center">
  <a href="https://www.coderabbit.ai/?utm_source=oss&utm_medium=github&utm_campaign=zoedsoupe">
    <img src="https://avatars.githubusercontent.com/u/132028505?s=200&v=4" alt="CodeRabbit" width="80" height="80" />
    <br />
    <sub><b>CodeRabbit</b></sub>
  </a>
</p>

### Backers & Supporters

<p align="center">
  <a href="https://github.com/sponsors/zoedsoupe">
    <img src="https://raw.githubusercontent.com/zoedsoupe/zoedsoupe/master/sponsorkit/sponsors.community.svg" alt="Sponsors" />
  </a>
</p>
```

### 2. Enable the GitHub "Sponsor" button
Add `.github/FUNDING.yml`:

```yaml
github: zoedsoupe
```

> Tip: creating a `FUNDING.yml` inside a special `.github` repository per account/org (`zoedsoupe/.github`, `zeeetech/.github`, `taina-labs/.github`) applies the Sponsor button automatically to all repos in that account/org that don't define their own.

### 3. Elixir / Hex packages
In `mix.exs`, add the Sponsor link under `package.links`:

```elixir
links: %{
  "GitHub" => @source_url,
  "Sponsor" => "https://github.com/sponsors/zoedsoupe"
}
```

## Currently configured repositories

**Flagships + profile (clickable Bronze + `sponsors.community.svg`):**
- `zoedsoupe/zoedsoupe`
- `zoedsoupe/peri` (Hex)
- `zoedsoupe/anubis-mcp` (Hex)
- `zeeetech/pesque`
- `taina-labs/taina`
- `zoedsoupe/exlings`

**Other public repos (full `sponsors.svg`):**
- `zoedsoupe/lucide_icons` (Hex)
- `zoedsoupe/proto_rune` (Hex)
- `zoedsoupe/nexus` (Hex)
- `zoedsoupe/quintal`
- `zeeetech/farol` (Hex)
- `zeeetech/beam-overlay`

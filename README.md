# Maglane Documentation

The Docusaurus source for the Maglane documentation published at
[maglane.io/docs](https://maglane.io/docs/).

## Reading paths

- [Learn Maglane in an afternoon](docs/learn/index.md) introduces the software
  through diagrams, practical workflows, and checkpoints.
- [Backend internals](docs/backend/index.md) follows a route through the Go
  process, queues, checker, persistence, and rotation, with source links.
- [Documentation maintenance](docs/contributing/docs.md) describes the content
  structure and visual review workflow.

## Requirements

- Node.js `22.12+`
- npm

## Development

```bash
npm ci
npm run start
```

## Validation

```bash
npm run typecheck
npm run build
```

The generated static output is written to `build/`.

[Dependency security review](DEPENDENCY_SECURITY.md) records the build-tool
overrides and the applicability of remaining audit findings.

The build checks internal links and anchors strictly. Run `npm run serve` to
inspect the result. Mermaid diagrams render in the browser and include
accessible descriptions, horizontal scrolling, and an expandable view. Check
changed diagrams in light/dark themes and at desktop/mobile widths.

## Deployment

```bash
npm run deploy
```

The deployment script publishes the generated site beneath `/docs` on the
distribution repository's `gh-pages` branch. The deploy script looks for a
sibling checkout at `../maglane`, then falls back to `../magpie`. Set
`MAGLANE_DISTRIBUTION_REPO` to use another checkout.

Use `MAGLANE_DEPLOY_DRY_RUN=1 npm run deploy` to build and validate without
changing `gh-pages`. Use `MAGLANE_DEPLOY_PUSH=0 npm run deploy` to create the
Pages commit locally without pushing it.

See the [Pages publishing variables](docs/reference/environment-variables.md#pages-publishing)
for the other settings and legacy names.

## Related repositories

- [Distribution and deployment](https://github.com/maglane-io/maglane)
- [Backend](https://github.com/maglane-io/maglane-backend)
- [Frontend](https://github.com/maglane-io/maglane-frontend)
- [Website](https://github.com/maglane-io/maglane-website)

## License

Maglane is distributed under the GNU Affero General Public License v3.0.

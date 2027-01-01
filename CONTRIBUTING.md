# Contributing to Lunder Tools

Lunder Tools is an independent, modified fork of [Nifkit](https://github.com/concaption/nifkit). The original MIT licence and copyright notice must remain intact. See [LICENSE](LICENSE) and the attribution section in [README.md](README.md).

## Development

Requirements: Node.js 20+ and pnpm 10.

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm build
```

The static export is written to `out/`. The GitHub Actions workflow validates the build, the three supported locales and the current Cloudflare Pages Free asset-count and asset-size limits.

## Pull requests

This fork is currently maintained by its owner. Pull requests should explain the user-facing change, include relevant tests, and avoid unrelated formatting or generated-file churn. Never commit API keys, credentials, user files or private data.

## Privacy requirements

- Keep file processing in the browser where the tool's design allows it.
- Clearly label tools that contact external services or use a user-provided API key.
- Do not send visitors' files or text to an unannounced service.
- Keep Arabic layouts right-to-left and use logical CSS properties.
- Preserve keyboard access, mobile usability and clear error handling.

The GitHub issue tracker and direct support channel are not enabled yet. Before public launch, the repository owner should enable the appropriate contact and issue-reporting settings.

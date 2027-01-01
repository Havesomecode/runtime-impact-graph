# Contributing

Please read the [Code of Conduct](CODE_OF_CONDUCT.md) and
[Security policy](SECURITY.md).

Use [Conventional Commits](https://www.conventionalcommits.org/) for commit
messages and pull request titles. Start with a lowercase type, an optional scope
and optional `!`, followed by `: ` and a nonempty subject.

Examples:

- `feat: add graph export`
- `fix: preserve async context`

## Checks

Pull requests and pushes to `main` check every commit message, code and
workflows; pull requests also check the title. Any lint warning fails. Install
dependencies with `npm ci`, then run `npm run verify` before submitting changes;
this includes formatting, lint (`eslint --max-warnings 0`) and types. Workflows
are checked with `uvx --from actionlint-py==1.7.12.25 actionlint`. To check your
commits locally, replace the refs below with the PR base and head:

```sh
npx --yes --package @commitlint/cli@21.3.0 --package @commitlint/config-conventional@21.3.0 commitlint --from BASE --to HEAD --verbose
```

Optionally install [Lefthook](https://lefthook.dev/) and run `lefthook install`.
On commit it checks the message, formats staged files, and runs lint, types and
`actionlint` as relevant; on push it runs the format, lint, type and workflow
checks of CI. The `actionlint` jobs need [uv](https://docs.astral.sh/uv/). Git
hooks are shared between worktrees of the repository.

## Releases

Update the package version and lockfile, then generate and review the changelog
for the new version (replace `VERSION`):

```sh
printf '{"version":"%s"}\n' VERSION > "$TMPDIR/version.json"
npx --yes --package conventional-changelog@8.1.3 --package conventional-changelog-conventionalcommits@10.4.3 conventional-changelog -p conventionalcommits -c "$TMPDIR/version.json" -i CHANGELOG.md -s
```

Merge the version and changelog changes, then run
`gh release create vVERSION --generate-notes`.

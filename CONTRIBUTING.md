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

Pull requests check the title, every commit message, and code. Install
dependencies with `npm ci`, then run `npm run verify` before submitting changes;
this includes `npm run lint`. To check your commits locally, replace the refs
below with the PR base and head:

```sh
npx --yes --package @commitlint/cli@21.3.0 --package @commitlint/config-conventional@21.3.0 commitlint --from BASE --to HEAD --verbose
```

Optionally install [Lefthook](https://lefthook.dev/) and run `lefthook install`
to check commit messages and staged JavaScript/TypeScript files on commit, and
run `npm run lint` on push. Git hooks are shared between worktrees of the
repository.

## Releases

Update the package version and lockfile, then generate and review the changelog
for the new version (replace `VERSION`):

```sh
printf '{"version":"%s"}\n' VERSION > "$TMPDIR/version.json"
npx --yes --package conventional-changelog@8.1.3 --package conventional-changelog-conventionalcommits@10.4.3 conventional-changelog -p conventionalcommits -c "$TMPDIR/version.json" -i CHANGELOG.md -s
```

Merge the version and changelog changes, then run
`gh release create vVERSION --generate-notes`.

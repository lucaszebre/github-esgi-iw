# Pre-commit Hook

This project uses [Husky](https://typicode.github.io/husky/) to manage a
versioned pre-commit hook stored in `.husky/pre-commit` (committed to the repo,
so every contributor gets it automatically).

The hook runs **ESLint** before each commit. If the linter reports any error,
the commit is aborted so no lint-breaking code enters the history.

## Installation

The hook is installed automatically after `npm install` (via the `prepare`
script in `package.json`). No manual step is required.

## Hook content

```sh
echo "Running ESLint before commit..."
npm run lint || {
  echo "❌ Lint failed — commit aborted. Fix the errors above and retry."
  exit 1
}
```

## Behaviour

- **Lint passes** → the commit proceeds normally.
- **Lint fails** → the commit is blocked; fix the reported errors and commit again.

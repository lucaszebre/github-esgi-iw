// Demo file: intentionally contains a lint error to show CI catching it.
export function ciDemo() {
  const unusedVariable = 42 // no-unused-vars → ESLint error
  return 'ci demo'
}

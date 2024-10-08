import { globSync } from 'glob';

export default ({
  dir = process.cwd(),
  pattern = "*",
  nodir = false,
  dot = false,
  ignore,
  absolute = false,
  matchBase = false,
  follow = false
}) => {
  // Converts a single pattern string into an array.
  if (pattern && !Array.isArray(pattern)) pattern = [pattern];
  else pattern = pattern || ["*"];

  // Converts a single ignore pattern string into an array.
  if (ignore && !Array.isArray(ignore)) ignore = [ignore];
  else ignore = ignore || [];

  const options = { cwd: dir, nodir, dot, ignore, absolute, matchBase, follow };

  return globSync(pattern, options);
};
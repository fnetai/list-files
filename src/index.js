import { globSync } from 'glob';

/**
 * Synchronously matches files in a specified directory against a given pattern or patterns, with additional options.
 * 
 * @param {Object} args - The function parameters.
 * @param {string} [args.dir=process.cwd()] - The directory to search in. Defaults to the current working directory.
 * @param {string|string[]} [args.pattern="*"] - The pattern or patterns to match files against. Defaults to '*' to select all files.
 * @param {boolean} [args.nodir=false] - If true, directories are excluded from the results. Defaults to false.
 * @param {boolean} [args.dot=false] - If true, includes hidden files. Defaults to false.
 * @param {string|string[]} [args.ignore] - A pattern or an array of patterns to ignore. Optional.
 * @param {boolean} [args.absolute=false] - If true, returns absolute paths. Defaults to false.
 * @param {boolean} [args.matchBase=false] - If true and the pattern does not contain a slash, matches against the basename of each file or directory. Optional.
 * @returns {string[]} A list of matched file paths.
 */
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
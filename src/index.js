import { globSync } from 'glob';

/**
 * Matches files in a specified directory against a given pattern or patterns (Synchronous).
 * 
 * @param {Object} args - The function parameters.
 * @param {string} [args.dir=process.cwd()] - The directory to search in. Defaults to the current working directory.
 * @param {string|string[]} [args.pattern="*"] - The pattern or patterns to match files against. Defaults to '*' to select all files.
 * @param {boolean} [args.nodir=false] - If true, directories are excluded from the results. Defaults to false.
 * @param {boolean} [args.dot=false] - If true, includes hidden files. Defaults to false.
 * @returns {string[]} A list of matched file paths.
 */
export default ({
  dir = process.cwd(),
  pattern = "*",
  nodir = false,
  dot = false,
}) => {
  // Converts a single pattern string into an array.
  if (!Array.isArray(pattern)) pattern = [pattern];

  const options = { cwd: dir, nodir, dot };

  return globSync(pattern, options);
};
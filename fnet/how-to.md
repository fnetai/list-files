# Developer Guide for @fnet/list-files

## Overview

The `@fnet/list-files` library is designed to help developers list files within a directory based on specified patterns. It offers a simple and flexible API that allows you to search for files using various matching criteria efficiently. With this library, you can quickly gather file paths from directories with options to refine your search by matching patterns, ignoring certain files, and controlling the output format.

## Installation

To use the `@fnet/list-files` library in your project, you can install it using npm or yarn:

```bash
npm install @fnet/list-files
```

or

```bash
yarn add @fnet/list-files
```

## Usage

The core functionality of `@fnet/list-files` is provided through its default export function. Here’s how you can use it to list files in your project:

```javascript
// Import the default function from the @fnet/list-files library
import listFiles from '@fnet/list-files';

// Use the function to list files in the current directory
const files = listFiles({
  dir: '/path/to/directory',  // Directory path
  pattern: '*.js',            // Pattern to match e.g., JavaScript files
  ignore: 'node_modules/**',  // Patterns to ignore
  nodir: true,                // Exclude directories from the results
  absolute: true,             // Return absolute paths
});

// Output the list of files found
console.log(files);
```

## Examples

Here are some example use cases showcasing the core functionality of `@fnet/list-files`:

### Example 1: List all files in a directory

```javascript
// List all files in the current working directory
const allFiles = listFiles();
console.log(allFiles);
```

### Example 2: List files with specific extension

```javascript
// List all .js files in a specified directory
const jsFiles = listFiles({
  dir: '/projects/my-app',
  pattern: '*.js'
});
console.log(jsFiles);
```

### Example 3: Ignore specific directories

```javascript
// List all files except those in the node_modules directory
const filesExcludingNodeModules = listFiles({
  ignore: 'node_modules/**'
});
console.log(filesExcludingNodeModules);
```

### Example 4: Retrieve absolute file paths

```javascript
// Retrieve absolute paths of all files
const absolutePaths = listFiles({
  absolute: true
});
console.log(absolutePaths);
```

## Acknowledgement

This library is built on top of the `glob` package, which provides the core functionality for pattern matching within file systems. We acknowledge the contributions of the maintainers and contributors of the `glob` package.
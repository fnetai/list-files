# @fnet/list-files Development Guide

## Overview

The `@fnet/list-files` library provides a simple way to list files within a directory based on specific patterns. It uses the pattern matching capabilities to filter files, making it easy for developers to locate files that match certain criteria. By utilizing this library, developers can efficiently navigate through directories and retrieve a list of files that meet their specified conditions.

## Installation

To install the `@fnet/list-files` library, use either npm or yarn:

```bash
npm install @fnet/list-files
```

or

```bash
yarn add @fnet/list-files
```

## Usage

To use the `@fnet/list-files` library, import the default function and specify your directory and pattern preferences. The function returns an array of file paths that match the given patterns.

### Example Usage

Below are some typical use cases demonstrating how to use the library:

#### Example 1: List all files in the current directory

```javascript
import listFiles from '@fnet/list-files';

const files = listFiles({ dir: './' });
console.log(files);
```

#### Example 2: List all JavaScript files in a specific directory

```javascript
import listFiles from '@fnet/list-files';

const jsFiles = listFiles({ dir: './src', pattern: '*.js' });
console.log(jsFiles);
```

#### Example 3: Include hidden files in the search

```javascript
import listFiles from '@fnet/list-files';

const allFilesIncludingHidden = listFiles({ dir: './', dot: true });
console.log(allFilesIncludingHidden);
```

#### Example 4: Ignore specific files and directories

```javascript
import listFiles from '@fnet/list-files';

const filteredFiles = listFiles({ dir: './', ignore: ['node_modules', '*.test.js'] });
console.log(filteredFiles);
```

## Acknowledgement

Acknowledgement is not required for this library, as it is an independent project. However, if it uses any external libraries internally, such as the `glob` package, these dependencies are managed automatically when installing `@fnet/list-files`. 

This guide focuses on the practical usage of `@fnet/list-files`, providing clear examples to help you integrate it into your projects effortlessly.
---
tags:
  - list-files
  - reference
  - flownet
  - node
  - glob
  - filesystem

summary: |
  The reference for `@fnet/list-files` (`fnet-list-files`): lists what is in `dir` and matches
  the glob `pattern`, as paths relative to `dir` (or absolute ones), an empty list when nothing
  matches. Shows the call from a flow (`call: npm:@fnet/list-files`), from JavaScript and from
  the terminal, every input with its default, how to leave files out with `ignore`, what
  happens with directories, dotfiles and symbolic links, who uses it, and how to build and
  test it.

queries:
  # Questions
  - "How do I list files by glob patterns in a flow?"
  - "How do I leave files out of the result of @fnet/list-files?"
  - "What does @fnet/list-files return when nothing matches?"
  - "Why are directories in the result of @fnet/list-files?"
  - "Does @fnet/list-files follow symbolic links?"
  - "Which packages use @fnet/list-files?"

  # Noun/keyword phrases
  - "@fnet/list-files input output"
  - "list-files nodir dot ignore absolute matchBase follow"
  - "fnet-list-files CLI"
  - "call: npm:@fnet/list-files"

  # Imperative/task forms
  - "Get the paths of all Markdown files of a folder in a flow"
  - "List files recursively without the ones in a subfolder"
---

# `@fnet/list-files`

## What it is for

Many programs start with the same question: which files are here? A flow that enriches
documents, uploads a folder or checks a project needs that list first. `@fnet/list-files`
answers it with the glob patterns people already know (`*.md`, `**/*.js`), the same way from a
flow, from JavaScript and from the terminal. It reads names only, never the content of a file.

## Call it from a flow

```yaml
# src/index.yml
main:
  params: [dir]
  steps:
    - find:
        call: npm:@fnet/list-files
        args:
          dir: v::dir
          pattern: "**/*.md"
          ignore: "drafts/**"
          nodir: true
        result: files
    - done:
        return: v::files
```

With `a.md`, `b.md` and `drafts/c.md` in the directory, `files` is `["a.md", "b.md"]`. The build
adds the package to the dependencies; nothing is installed by hand.

## Call it from JavaScript

```javascript
import listFiles from '@fnet/list-files';

const files = listFiles({ dir: './docs', pattern: ['*.md', '*.txt'], nodir: true });
```

The function takes one object. All of its fields are optional, the object is not: `listFiles()`
throws, `listFiles({})` lists the current directory.

## Call it from the terminal

```bash
fnet-list-files --dir docs --pattern '**/*.md' --ignore 'drafts/**' --nodir
fnet-list-files --pattern '*.md' --pattern '*.yml'   # a list: the flag again
```

Quote the patterns, or the shell replaces them before the program sees them. `--no-dot` leaves
dotfiles out, `--stdout-format json` prints JSON, `--help` lists every flag. A value that does
not fit the input is refused with exit code 1 (`--nodir: must be true or false`) since 0.1.32.

## Input

| Field | Default | Meaning |
|---|---|---|
| `dir` | the current directory | Where to look. |
| `pattern` | `"*"` | One glob pattern or a list of them; a file is in the result when one of them matches. |
| `nodir` | `false` | `true` leaves directories out. |
| `dot` | `true` | `false` leaves out names that start with a dot. |
| `ignore` | `[]` | One pattern or a list: what they match is left out. |
| `absolute` | `false` | `true` gives absolute paths. |
| `matchBase` | `false` | `true` matches a pattern without a slash against the name at any depth: `d.txt` finds `sub/deep/d.txt`. |
| `follow` | `false` | `true` lets `**` go into directories that are symbolic links. |

## Output

A list of paths (`string[]`), given at once: the function is synchronous. The paths are relative
to `dir` unless `absolute` is `true`. When nothing matches, or `dir` does not exist, the list is
empty; that is not an error. The order is not fixed: sort the list where the order matters.

## What to know about the patterns

- **Directories are in the result.** `*` and `**/*` match them too. Say `nodir: true` for files
  only.
- **Dotfiles are in the result**, unlike in a shell and in `glob` itself. Say `dot: false`.
- **`*` stays in one directory.** `**/*.md` looks in all of them.
- **To leave something out, use `ignore`.** A pattern that starts with `!` leaves nothing out.

## Who uses it

- `@fnet/up-list-files` calls it for a directory and then for each parent, until something
  matches. It is the `up-list-files:` step of a flow and a dependency of the Flownet CLI.
- `@fnet/files-to-gcs` calls it to find the files to upload; the CLI uses that for its `gcs`
  deploy target.

The matching itself is done by the npm package `glob` (`^11.0`).

## Build, test and run

```bash
fnode build                                  # ES module, CommonJS, types and the CLI
bun test test                                # runs against the built files, so build first
fnode cli --dir "$PWD" --pattern 'src/*'     # the built CLI, from the project
```

`fnode cli` runs in `.workspace/bun/`, so give it `--dir`; without it the list is of that
folder. `cjs: true` in `fnode.yml` keeps the CommonJS library, for programs that `require` the
package.

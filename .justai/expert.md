---
tags:
  - list-files
  - flownet
  - index
  - node
  - glob
  - filesystem

summary: |
  The index for `fnetai/list-files` (`@fnet/list-files`, bin `fnet-list-files`): the Flownet
  node that lists the files of one directory that match glob patterns. It reads only names,
  answers at once with a list of paths, and is the part `@fnet/up-list-files` and
  `@fnet/files-to-gcs` are built on.

queries:
  # Questions
  - "What is @fnet/list-files?"
  - "Which Flownet node lists the files of a directory?"
  - "What is the difference between @fnet/list-files and @fnet/up-list-files?"

  # Noun/keyword phrases
  - "@fnet/list-files"
  - "fnet-list-files"
  - "fnetai/list-files"

  # Imperative/task forms
  - "List the files of a folder that match a glob"
---

# `@fnet/list-files`

A Flownet node and CLI (`fnet-list-files`) that lists what is in one directory and matches one
or more glob patterns. It looks in the directory it is given and below it;
`@fnet/up-list-files` uses it to look in the parent directories as well.

| Document | What it answers |
|---|---|
| [reference/list-files.md](expert/reference/list-files.md) | What it is for, how to call it from a flow, from JavaScript and from the terminal, its input and output, what its patterns do, who uses it, and how to build and test it. |

Sources synced with it: `src/` (the node) and `fnet/` (its input schema and how-to).

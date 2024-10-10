# @fnet/list-files

This project is a simple utility designed to help users list files within a specified directory using a flexible pattern matching approach. It provides a straightforward way to search and retrieve file paths, which can be useful in various contexts, such as file management, data processing, or automation tasks.

## How It Works

The utility leverages the 'glob' pattern matching library to search for files within a given directory. Users can specify a directory and a pattern to match against filenames. The tool then processes the directory and returns a list of file paths that meet the criteria, allowing for easy access and usage.

## Key Features

- **Pattern Matching**: Use glob patterns to specify the types of files you are interested in.
- **Directory Specification**: Set a base directory to search within or default to the current working directory.
- **Optional Directory Exclusion**: Choose whether to include or exclude directories from the results.
- **Dotfiles Handling**: Decide whether dotfiles, such as hidden files in Unix-like systems, should be included in the search.
- **Absolute vs Relative Paths**: Choose to receive results as absolute paths or relative to the specified directory.
- **Base Name Matching**: Enable pattern matching based on the basename of each file.
- **Symlinks Following**: Optionally follow symbolic links in the file system during the search.

## Conclusion

The @fnet/list-files utility is a practical and straightforward tool for anyone needing to search and list files based on specific patterns and criteria. Its modest set of configurable options allows users to tailor their file search to specific requirements without overwhelming them with complexity.
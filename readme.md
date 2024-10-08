# @fnet/list-files

This project is a simple utility that helps users list files in a directory based on given patterns and options. It's designed for ease of use, allowing users to specify search patterns and filters to refine their results. The utility leverages the `glob` library to search for files that match specified criteria.

## How It Works

The utility provides a function that takes several parameters, including the directory to search in, the pattern for matching filenames, and options to control various aspects of the search, such as whether to consider dotfiles or directories. The function then returns a list of file paths that match the given pattern and options.

## Key Features

- **Customizable Search Patterns**: Specify custom patterns to match filenames in the target directory.
- **Directory Specification**: Define which directory to search, defaulting to the current working directory.
- **Dotfile Inclusion**: Option to include or exclude dotfiles in the search results.
- **Directory Filtering**: Choose whether to include directories in the search results.
- **Path Customization**: Option to return absolute file paths instead of relative ones.
- **Base Matching**: Enables pattern matching based on the file name regardless of the directory path.
- **Symlink Handling**: Option to follow symbolic links during the search.

## Conclusion

This utility provides a straightforward and flexible way to list files in a directory based on user-defined criteria. It supports various options to refine and customize the search, making it a useful tool for managing file searches in a simple and efficient manner.
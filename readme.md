# @fnet/list-files

The main purpose of the '@fnet/list-files' project is to provide a convenient and effective mechanism for listing files in a particular directory on the user's system. This is achieved by utilizing the 'glob-all' module, renowned for its capacity to handle patterns ("globs") and to explore directories (even recursively), so that it can retrieve and list files that match a certain criterion. 

The project's primary functionality could be understood in terms of its configurability and versatility. It allows the user to define the properties of the files to be listed via pattern-matching, and it caters to wide-ranging user requirements. 

- **Directory ('dir')**: By default, the project is set to list files from the current working directory of the user. But one can designate a different directory path if the listing needs to be done elsewhere.
  
- **Pattern ('pattern')**: This feature allows the user to specify file(s) of interest through a pattern. For instance, '*.txt' will prompt the program to list all text files in the specified directory only. 

- **No Directory ('nodir')**: If this option is set to true, the program will only list files, excluding directories entirely from the list. This is set to false by default, meaning, otherwise, it lists both files and directories.

- **Dot ('dot')**: With the 'dot' option on (true), the tool will include in its listing even the files that are typically hidden in common applications (i.e., the ones starting with a '.' character). 

The script uses a synchronous method to perform its operation, meaning the results will be returned only after complete execution, ensuring total accuracy and completeness.

In summary, '@fnet/list-files' is a practical node module for users to accurately and flexibly retrieve and list files in their systems based on specific parameters and patterns. It represents an indispensable utility for anyone who needs to navigate, manipulate or retrieve files in their systems in an optimized, accurate, and user-friendly fashion.
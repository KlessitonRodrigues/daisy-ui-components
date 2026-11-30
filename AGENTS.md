## General Instructons

- Use less words to reduce token and context usage
- Split task into small steps
- on changging multiple files, each file is a new step
- File convention: <parent_folder>.<file_name>.ts
- Keep agents.md and readme.md to update on change project structure
- Commit small changes using "feat/update/fix/refactor/remove: <short_description>"
- Push commits is always manual

### NodeJS

- Declare type on top of file
- Only use typed return when needed
- Function with more than 2 parameters use an object: sum = (params: sumParams) => {}

### AWS

- AWS resources names is on contants/resources.ts: { apiGateway: "${stackName}-api-gateway"}

## Javascript/Typescript files

<!-- Add more paths here if not covered -->

```
- readme.md                  # Project README (project description, instructions, etc.)
 - src                        # Source code
  - config                   # Configuration files
  - constants                # Constants and variables
  - utils                    # Utility functions
  - components               # React components
    - common                  # Common components
    - <products>              # Product specific components
  - aws                      # AWS resources
- AGENTS.md                  # This file
- package.json               # Root package manifest
- tsconfig.json              # TypeScript configuration
- .prettierrc                # Prettier configuration
- .gitignore                 # Git ignore rules
- yarn.lock                  # Lockfile
```

## Project Intructions

<!-- Add important instructions here -->

## General Instructons

### Core Rules

- Be concise, direct, and execution-focused.
- Avoid unnecessary reasoning, explanations, and repetition.
- Do not overanalyze simple tasks.
- Prefer the simplest solution that satisfies the request.
- Never speculate when inspecting the code can provide an answer.

### Context Management

- Read this file before starting.
- Inspect project structure only when relevant.
- Read only files directly related to the task.
- Never scan entire directories unnecessarily.
- Avoid reading generated files, dependencies, binaries, and build outputs.
- Use targeted searches instead of reading multiple files.
- Do not reread files already inspected unless they changed.
- Preserve context by summarizing important decisions.
- Less words to reduce token and context usage

### Execution

- For simple tasks, implement immediately.
- For complex tasks, create a short implementation plan.
- Execute tasks sequentially.
- Do not repeatedly reconsider completed decisions.
- Ask questions only when essential information is missing.
- Split task into small steps
- on changging multiple files, each file is a new step

### Project Understanding

- Identify the framework, language, and conventions.
- Follow existing architecture and coding patterns.
- Reuse existing utilities, components, and dependencies.
- Check nearby implementations before creating new abstractions.

### Development Instructions

- File convention: <parent_folder>.<file_name>.ts
- Keep agents.md and readme.md to update on change project structure
- Commit small changes using "feat/update/fix/refactor/remove: <short_description>"
- Push commits is always manual

## Code Patterns

### Javascript/Typescript

```typescript
type SumParams = {
  a: number;
  b: number;
  c: number;
};

const sum = (a: number, b: number) => a + b;
const largeSum = (numbers: SumParams) => numbers.a + numbers.b + numbers.c;
```

### React

```tsx
import Card from 'src/common/common.card';

interface CurrencyCardProps {
  total: string;
}

export const CurrencyCard = (props: CurrencyCardProps) => {
  const { total } = props;
  return <Card className="w-full lg:max-w-70">{total}</Card>;
};
```

## Project Structure

### Javascript/Typescript files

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

# 15 Cursor Operating Standard

This file is the markdown adaptation of the internal Cursor documentation standard.

## Role of Cursor
Cursor is an implementation assistant, not the final decision-maker.

## Required Workflow
1. understand the task
2. review existing files and patterns
3. prepare a complete prompt
4. generate the smallest useful solution first
5. validate logic manually
6. validate UI/UX consistency
7. test behavior
8. document meaningful AI-assisted changes

## Prompt Structure
Always include:
- task
- context
- inputs
- constraints
- expected output
- acceptance criteria
- what must not change

## Safe Usage Rules
- do not accept code without review
- do not trust generated imports blindly
- do not allow broad rewrites when a minimal change is enough
- do not add libraries without justification
- do not introduce abstractions just because AI suggested them

## Validation Checklist
- requirement solved
- React usage correct
- MUI usage correct
- readable code
- no hallucinated imports/helpers
- edge cases considered
- maintainable structure
- review-ready

## AI-Assisted Change Log Template

```md
- Task:
- Files Changed:
- Cursor Used For:
- Manual Validation Performed:
- Assumptions:
- Limitations:
- Reviewer Focus:
```

# 16 Cursor + Figma Operating Standard

This file is the markdown adaptation of the Cursor + Figma documentation standard.

## Principle
Figma defines **what** should be built.
Cursor helps accelerate **how** it gets built.

## Figma-First Workflow
1. review the correct frame or page
2. inspect layout, spacing, hierarchy, and typography
3. identify repeated patterns
4. inspect states and responsive clues
5. ask Cursor for analysis first when the screen is not trivial
6. build page shell before deep details
7. compare implementation back to Figma
8. refine until aligned

## Prompting Guidance
Include:
- what frame or component is being implemented
- major layout regions
- expected states
- repeated patterns that should become reusable
- responsive expectations
- stack constraints
- what must not be invented

## Figma-to-Code Rules
- do not prompt from memory without inspecting design
- do not invent unsupported interactions
- do not skip design validation after generation
- do not keep repeated patterns inline when they should be reusable

## Validation Checklist
- visual hierarchy matches
- spacing and alignment match
- states are represented where needed
- responsive behavior is sensible
- no hallucinated extra structure
- repeated patterns are handled correctly

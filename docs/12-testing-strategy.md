# 12 Testing Strategy

## Tooling Direction
- unit tests: Vitest
- component behavior tests: React Testing Library
- e2e tests: Playwright

## Coverage Priority
1. shared utilities
2. shared hooks
3. services
4. critical feature flows
5. route guards and important state transitions

## Test Philosophy
- test behavior, not implementation details
- mock at the service boundary
- cover loading, empty, success, and error states when relevant

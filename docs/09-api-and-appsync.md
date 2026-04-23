# 09 API and AppSync

## Purpose
Track the GraphQL/API surface used by the frontend.

## Sections to Maintain
- queries
- mutations
- subscriptions
- auth requirements
- error contracts

## Initial Rules
- AppSync operations belong in `src/services/appsync/`
- UI components must not import AWS SDK or Amplify directly
- hooks should consume typed service wrappers when possible

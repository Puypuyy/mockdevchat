# 10 Realtime Rules

## Core Rule
Only subscribe to data the current view actually needs.

## Use Realtime For
- incoming messages
- presence updates
- task discussion updates
- approval status changes
- lightweight live indicators

## Avoid
- broad global subscriptions with no view scoping
- unbounded realtime streams
- duplicate subscriptions for the same domain in the same screen

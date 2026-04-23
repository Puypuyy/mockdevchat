# 13 Environment Rules

## Rules
- client-safe env vars must use `VITE_` prefix
- document new vars in `.env.example`
- do not commit actual secret values
- use typed env access where applicable

## Minimum Catalog Template

| Variable | Required | Purpose | Example |
|---|---|---|---|
| `VITE_APP_ENV` | yes | current environment | `local` |
| `VITE_APPSYNC_ENDPOINT` | yes | GraphQL endpoint | `https://example.appsync-api.aws` |
| `VITE_AWS_REGION` | yes | AWS region | `ap-southeast-1` |

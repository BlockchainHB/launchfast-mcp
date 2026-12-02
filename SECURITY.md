# Security

Launch Fast MCP is a hosted remote server at
`https://launchfastlegacyx.com/api/mcp/server`. This repository holds its
public documentation and an old local bridge. It does not contain the Launch
Fast application source code, provider credentials, database schema or Amazon
integration logic.

## Reporting

Please report security issues privately:

- Email: admin@launchfastlegacyx.com
- security.txt: https://launchfastlegacyx.com/.well-known/security.txt
- GitHub Security Advisories: https://github.com/BlockchainHB/launchfast-mcp/security/advisories/new

Do not open public issues for vulnerabilities, leaked credentials, or account
data exposure.

## Secrets

Connect with OAuth sign-in so no secret is stored in your MCP client. If you
use a Launch Fast API key, never commit it. Keep it in your MCP client's secret
storage.

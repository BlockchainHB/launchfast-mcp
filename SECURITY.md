# Security

Launch Fast MCP connects AI clients to a hosted Launch Fast endpoint. This
repository is a public bridge and documentation package. It does not contain
the production Launch Fast application source code, provider credentials,
database schema, or private Amazon integration logic.

## Reporting

Please report security issues privately through:

- Support: https://launchfastlegacyx.com/contact
- GitHub Security Advisories: https://github.com/BlockchainHB/launchfast-mcp/security/advisories/new

Do not open public issues for vulnerabilities, leaked credentials, or account
data exposure.

## Secrets

Never commit Launch Fast API keys or provider credentials. Use environment
variables or your MCP client's secret storage.

Expected local environment variable:

```bash
LAUNCHFAST_API_KEY=lf_your_api_key_here
```

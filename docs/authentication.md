# Authentication

Launch Fast MCP supports two connection styles.

## Remote MCP

Clients with native remote MCP support can connect directly:

```text
https://launchfastlegacyx.com/api/mcp/server
```

Manual clients can authenticate with:

```http
X-LaunchFast-API-Key: lf_your_api_key_here
```

## Local Stdio Bridge

Clients that only support local stdio MCP servers can run this package with
`npx`:

```json
{
  "mcpServers": {
    "launchfast": {
      "command": "npx",
      "args": ["-y", "@launchfast/mcp"],
      "env": {
        "LAUNCHFAST_API_KEY": "lf_your_api_key_here"
      }
    }
  }
}
```

## Account Requirements

Launch Fast MCP access requires an active Launch Fast account with MCP access.
Amazon seller reporting, Brand Analytics, and Amazon Ads tools require the
corresponding Amazon accounts to be connected inside Launch Fast.

## Secret Handling

Do not commit API keys. Use environment variables or your MCP client's secret
storage.

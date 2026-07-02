# Rate Limits

Launch Fast applies account-aware and tool-family-aware rate limits to protect
customer accounts, shared provider APIs, and expensive research workloads.

High-level behavior:

- Product and keyword research may be limited by Launch Fast plan quotas.
- Supplier research may consume supplier-search quota for fresh searches.
- Amazon seller reporting and Amazon Ads tools use read-oriented reporting
  limits.
- Rank Tracker management is limited by account plan and tracked-ASIN slots.
- Invalid authentication attempts are rate-limited.

Tool calls return actionable MCP errors when a limit or account requirement is
hit.

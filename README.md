# store-leads-mcp

MCP server for enriching online store domains with tech stacks, pixels, social links, and MX-verified contacts via Apify.

- Actor page & pricing: [jvon/store-leads-enricher](https://apify.com/jvon/store-leads-enricher)
- Transport: Apify Standby HTTP with async run fallback

## Prerequisites

- Node.js 18+
- `APIFY_TOKEN` from [Apify](https://apify.com?fpr=jvon) (Console -> Settings -> Integrations)

## Installation (Claude Desktop, Cursor, Claude Code)

```json
{
  "mcpServers": {
    "store-leads-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "store-leads-mcp"
      ],
      "env": {
        "APIFY_TOKEN": "<YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

## Remote HTTP MCP Endpoint

Clients supporting remote Streamable HTTP MCP servers can connect directly without local Node execution:

- URL: `https://jvon--store-leads-enricher.apify.actor/mcp`
- Header: `Authorization: Bearer <YOUR_APIFY_TOKEN>`

## Tools

### `enrich_store_lead`

Enrich any online store domain with CMS platform, 40+ installed apps & ad pixels, social handles, Lead Readiness Score, and MX-verified contact email.

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `storeUrl` | `string` | Yes | - | Storefront domain or URL |
| `verifyEmailMx` | `boolean` | No | `true` | Validate DNS MX records on extracted email |

### `qualify_store_leads`

Batch-qualify up to 25 storefronts or discover leads by search query, filtering by requiredApps, excludeApps, platforms, and public email.

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `storeUrls` | `array` | No | - | Store domains or URLs |
| `searchQueries` | `array` | No | - | Optional niche discovery queries |
| `requiredApps` | `array` | No | - | Require these detected app names |
| `excludeApps` | `array` | No | - | Exclude stores running these apps |
| `requireEmail` | `boolean` | No | `false` | Keep only leads with a verified email |

## License

MIT

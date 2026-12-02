export const BRIDGE_TOOLS = [
  {
    name: "enrich_store_lead",
    actorSlug: "jvon~store-leads-enricher",
    standbyToolName: "enrich_store_lead",
    profile: "leads",
    description: "Enrich any online store domain with CMS platform, 40+ installed apps & ad pixels, social handles, Lead Readiness Score, and MX-verified contact email.",
    inputSchema: {
      "type": "object",
      "properties": {
        "storeUrl": {
          "type": "string",
          "description": "Storefront domain or URL"
        },
        "verifyEmailMx": {
          "type": "boolean",
          "default": true,
          "description": "Validate DNS MX records on extracted email"
        }
      },
      "required": [
        "storeUrl"
      ]
    },
    mapArguments: (args) => ({
            storeUrls: [String(args.storeUrl)],
            verifyEmailMx: args.verifyEmailMx !== false,
            maxLeads: 1,
        }),
    canUseStandby: () => true
  },
  {
    name: "qualify_store_leads",
    actorSlug: "jvon~store-leads-enricher",
    standbyToolName: "qualify_store_leads",
    profile: "leads",
    description: "Batch-qualify up to 25 storefronts or discover leads by search query, filtering by requiredApps, excludeApps, platforms, and public email.",
    inputSchema: {
      "type": "object",
      "properties": {
        "storeUrls": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Store domains or URLs"
        },
        "searchQueries": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional niche discovery queries"
        },
        "requiredApps": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Require these detected app names"
        },
        "excludeApps": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Exclude stores running these apps"
        },
        "requireEmail": {
          "type": "boolean",
          "default": false,
          "description": "Keep only leads with a verified email"
        }
      }
    },
    mapArguments: (args) => ({
            storeUrls: Array.isArray(args.storeUrls) ? args.storeUrls : [],
            searchQueries: Array.isArray(args.searchQueries) ? args.searchQueries : [],
            requiredApps: Array.isArray(args.requiredApps) ? args.requiredApps : [],
            excludeApps: Array.isArray(args.excludeApps) ? args.excludeApps : [],
            requireEmail: Boolean(args.requireEmail),
            verifyEmailMx: true,
            maxLeads: 25,
        }),
    canUseStandby: (args) => !Array.isArray(args.searchQueries) || args.searchQueries.length === 0
  }
];

export function filterToolsByProfile() {
  return BRIDGE_TOOLS;
}

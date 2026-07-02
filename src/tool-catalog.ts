import type { Tool } from '@modelcontextprotocol/sdk/types.js'

type JsonSchema = Record<string, unknown>

function objectSchema(
  properties: Record<string, JsonSchema>,
  required: string[] = []
): Tool['inputSchema'] {
  return {
    type: 'object',
    additionalProperties: false,
    properties,
    ...(required.length > 0 ? { required } : {}),
  }
}

const marketplace = {
  type: 'string',
  description: 'Amazon marketplace or marketplace code, such as US, CA, UK, DE, FR, IT, ES, MX, AU, or ATVPDKIKX0DER.',
}

const dateRange = {
  date_from: { type: 'string', description: 'Inclusive start date in YYYY-MM-DD format.' },
  date_to: { type: 'string', description: 'Inclusive end date in YYYY-MM-DD format.' },
}

const productResearchSchema = objectSchema({
  keyword: { type: 'string', description: 'Product idea, niche, or search keyword to research.' },
  focus: {
    type: 'string',
    enum: ['balanced', 'titles', 'images', 'financial'],
    description: 'Optional research lens for the response.',
  },
  product_limit: {
    type: 'number',
    minimum: 1,
    maximum: 50,
    description: 'Maximum number of product examples to return.',
  },
}, ['keyword'])

const keywordResearchSchema = objectSchema({
  asins: {
    type: 'array',
    minItems: 1,
    maxItems: 15,
    items: { type: 'string' },
    description: 'Amazon ASINs to analyze.',
  },
  limit: {
    type: 'number',
    minimum: 1,
    maximum: 200,
    description: 'Number of keyword rows to return.',
  },
  offset: {
    type: 'number',
    minimum: 0,
    description: 'Pagination offset for keyword rows.',
  },
  asin: {
    type: 'string',
    description: 'Optional ASIN filter to return only keywords this ASIN ranks for.',
  },
  rank_max: {
    type: 'number',
    minimum: 1,
    maximum: 300,
    description: 'Optional rank threshold filter.',
  },
  min_search_volume: {
    type: 'number',
    minimum: 0,
    description: 'Optional minimum monthly search volume filter.',
  },
  min_purchase_rate: {
    type: 'number',
    minimum: 0,
    maximum: 1,
    description: 'Optional minimum purchase rate filter.',
  },
  min_relevance_score: {
    type: 'number',
    minimum: 0,
    description: 'Optional minimum relevance score filter.',
  },
}, ['asins'])

const supplierResearchSchema = objectSchema({
  keyword: { type: 'string', description: 'Supplier search keyword.' },
  query: { type: 'string', description: 'Backward-compatible alias for keyword.' },
  limit: {
    type: 'number',
    minimum: 1,
    maximum: 50,
    description: 'Suppliers to return per page.',
  },
  offset: {
    type: 'number',
    minimum: 0,
    description: 'Pagination offset for supplier results.',
  },
  maxResults: {
    type: 'number',
    minimum: 5,
    maximum: 50,
    description: 'Maximum suppliers to search before pagination.',
  },
  goldSupplierOnly: { type: 'boolean', description: 'Only include Gold Supplier listings.' },
  tradeAssuranceOnly: { type: 'boolean', description: 'Only include Trade Assurance listings.' },
  minYearsInBusiness: { type: 'number', minimum: 0, maximum: 100, description: 'Minimum supplier operating history.' },
  minOrderQuantity: { type: 'number', minimum: 1, description: 'Minimum order quantity floor.' },
  maxOrderQuantity: { type: 'number', minimum: 1, description: 'Maximum order quantity ceiling.' },
  location: { type: 'string', description: 'Optional supplier location filter.' },
})

const rankTrackerLookupSchema = objectSchema({
  action: {
    type: 'string',
    enum: ['list', 'get'],
    description: 'Use list to see tracked ASINs or get to inspect one tracked item.',
  },
  asin: { type: 'string', description: 'ASIN to inspect when action is get.' },
  marketplace,
})

const rankTrackerManageSchema = objectSchema({
  action: {
    type: 'string',
    enum: ['track', 'untrack'],
    description: 'Add or remove an ASIN from Launch Fast Rank Tracker.',
  },
  asin: { type: 'string', description: 'ASIN to track or untrack.' },
  customLabel: { type: 'string', description: 'Optional custom label when tracking.' },
  ppcMonthlySpend: { type: 'number', minimum: 0, description: 'Optional monthly PPC spend estimate.' },
}, ['action', 'asin'])

const ipCheckSchema = objectSchema({
  action: {
    type: 'string',
    enum: ['trademark_search', 'trademark_serial_detail', 'patent_search', 'patent_detail', 'ip_conflict_check'],
    description: 'Type of IP risk check to run.',
  },
  keyword: { type: 'string', description: 'Single keyword for trademark, patent, or conflict checks.' },
  keywords: {
    type: 'array',
    items: { type: 'string' },
    description: 'Batch keywords for trademark search.',
  },
  searchType: {
    type: 'string',
    enum: ['single', 'batch', 'availability'],
    description: 'Trademark search mode.',
  },
  statusFilter: {
    type: 'string',
    enum: ['all', 'active'],
    description: 'Trademark status filter.',
  },
  serialNumber: { type: 'string', description: 'Trademark serial number for detail lookup.' },
  appNo: { type: 'string', description: 'Patent application number for detail lookup.' },
  limit: { type: 'number', minimum: 1, maximum: 50, description: 'Optional result limit.' },
}, ['action'])

const amazonAccountSchema = objectSchema({
  action: {
    type: 'string',
    description: 'Lookup action, such as summary, by_asin, by_date, list, or detail depending on the tool.',
  },
  marketplace_code: marketplace,
  ...dateRange,
  asin: { type: 'string', description: 'Optional ASIN filter.' },
  sku: { type: 'string', description: 'Optional seller SKU filter.' },
  seller_id: { type: 'string', description: 'Optional Amazon seller account id filter.' },
  connection_id: { type: 'string', description: 'Optional Launch Fast Amazon connection id filter.' },
  include_orders: { type: 'boolean', description: 'Include a small recent-orders sample when supported.' },
  limit: { type: 'number', minimum: 1, maximum: 500, description: 'Maximum rows to return.' },
})

const brandAnalyticsSchema = objectSchema({
  action: {
    type: 'string',
    description: 'Lookup action for the selected Brand Analytics tool.',
  },
  marketplace_code: marketplace,
  ...dateRange,
  query: { type: 'string', description: 'Optional search query, ASIN, or brand term filter.' },
  asin: { type: 'string', description: 'Optional ASIN filter.' },
  connection_id: { type: 'string', description: 'Optional Launch Fast Amazon connection id filter.' },
  seller_id: { type: 'string', description: 'Optional Amazon seller account id filter.' },
  limit: { type: 'number', minimum: 1, maximum: 500, description: 'Maximum rows to return.' },
})

const amazonAdsSchema = objectSchema({
  action: {
    type: 'string',
    description: 'Lookup action for the selected Amazon Ads performance tool.',
  },
  marketplace_code: marketplace,
  connection_id: { type: 'string', description: 'Optional Launch Fast Amazon Ads connection id filter.' },
  account_id: { type: 'string', description: 'Optional Amazon Ads account id filter.' },
  profile_id: { type: 'string', description: 'Optional Amazon Ads profile id.' },
  campaign_id: { type: 'string', description: 'Optional campaign id filter.' },
  campaign_name: { type: 'string', description: 'Optional campaign name filter.' },
  ad_group_id: { type: 'string', description: 'Optional ad group id filter.' },
  keyword_id: { type: 'string', description: 'Optional keyword id filter.' },
  keyword_text: { type: 'string', description: 'Optional keyword text filter.' },
  keyword_type: { type: 'string', description: 'Optional keyword type filter.' },
  match_type: { type: 'string', description: 'Optional match type filter.' },
  targeting: { type: 'string', description: 'Optional targeting expression filter.' },
  search_term: { type: 'string', description: 'Optional shopper search term filter.' },
  asin: { type: 'string', description: 'Optional ASIN filter.' },
  ...dateRange,
  sort_by: { type: 'string', description: 'Optional sort metric for leaderboard-style actions.' },
  limit: { type: 'number', minimum: 1, maximum: 500, description: 'Maximum rows to return.' },
})

function readTool(
  name: string,
  title: string,
  description: string,
  inputSchema: JsonSchema
): Tool {
  return {
    name,
    title,
    description,
    inputSchema: inputSchema as Tool['inputSchema'],
    annotations: {
      title,
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  }
}

export const LAUNCHFAST_TOOLS: Tool[] = [
  readTool(
    'research_products',
    'Product Research',
    'Analyze an Amazon product idea or keyword with market size, competition, product examples, and trend context.',
    productResearchSchema
  ),
  readTool(
    'amazon_keyword_research',
    'Keyword Research',
    'Research Amazon keyword demand, search volume, ranking opportunities, and competitor gaps for one or more ASINs.',
    keywordResearchSchema
  ),
  readTool(
    'supplier_research',
    'Supplier Research',
    'Find and compare supplier options for a product idea, including pricing, MOQ, and supplier quality signals.',
    supplierResearchSchema
  ),
  readTool(
    'rank_tracker_lookup',
    'Rank Tracker Lookup',
    'Read tracked ASINs and inspect latest keyword ranking data from Launch Fast Rank Tracker.',
    rankTrackerLookupSchema
  ),
  {
    name: 'rank_tracker_manage',
    title: 'Rank Tracker',
    description: 'Add or remove tracked ASINs in Launch Fast Rank Tracker.',
    inputSchema: rankTrackerManageSchema as Tool['inputSchema'],
    annotations: {
      title: 'Rank Tracker',
      readOnlyHint: false,
      destructiveHint: true,
      openWorldHint: false,
    },
  },
  readTool(
    'ip_check_lookup',
    'IP Check',
    'Check trademark and patent risk before launch, or run a combined conflict review for a product keyword.',
    ipCheckSchema
  ),
  readTool(
    'amazon_sales_lookup',
    'Amazon Sales',
    'Inspect connected Amazon seller sales performance, orders, revenue, and product-level sales trends.',
    amazonAccountSchema
  ),
  readTool(
    'amazon_inventory_lookup',
    'Amazon Inventory',
    'Inspect connected Amazon inventory status, FBA stock levels, fulfillment availability, and SKU health.',
    amazonAccountSchema
  ),
  readTool(
    'amazon_finance_lookup',
    'Amazon Finance',
    'Inspect connected Amazon financial events, settlements, fees, refunds, and account-level finance trends.',
    amazonAccountSchema
  ),
  readTool(
    'amazon_brand_query_performance_lookup',
    'Brand Query Performance',
    'Inspect Amazon Brand Analytics query performance for connected seller accounts.',
    brandAnalyticsSchema
  ),
  readTool(
    'amazon_brand_search_terms_lookup',
    'Brand Search Terms Intelligence',
    'Inspect Amazon Brand Analytics search terms, click share, conversion share, and competitive search demand.',
    brandAnalyticsSchema
  ),
  readTool(
    'amazon_brand_search_catalog_performance_lookup',
    'Brand Search Catalog Performance',
    'Inspect Brand Analytics catalog performance by ASIN, search query, clicks, carts, and purchases.',
    brandAnalyticsSchema
  ),
  readTool(
    'amazon_ads_product_performance_lookup',
    'Amazon Ads Product Performance',
    'Analyze Amazon Ads advertised product performance, spend, sales, ACOS, clicks, and conversion metrics.',
    amazonAdsSchema
  ),
  readTool(
    'amazon_ads_targeting_performance_lookup',
    'Amazon Ads Targeting Performance',
    'Analyze Amazon Ads targeting performance by keyword, product target, match type, bid, spend, sales, and ACOS.',
    amazonAdsSchema
  ),
  readTool(
    'amazon_ads_search_term_performance_lookup',
    'Amazon Ads Search Term Performance',
    'Analyze Amazon Ads customer search term performance and identify wasted spend or scaling opportunities.',
    amazonAdsSchema
  ),
  readTool(
    'amazon_ads_campaign_performance_lookup',
    'Amazon Ads Campaign Performance',
    'Analyze Amazon Ads campaign performance across spend, clicks, sales, ACOS, ROAS, and conversion trends.',
    amazonAdsSchema
  ),
  readTool(
    'amazon_ads_entity_graph_lookup',
    'Amazon Ads Entity Graph',
    'Inspect the Amazon Ads account structure across campaigns, ad groups, ads, keywords, targets, and related entities.',
    amazonAdsSchema
  ),
  readTool(
    'amazon_ads_performance_diagnostics',
    'Amazon Ads Diagnostics',
    'Run deterministic Amazon Ads diagnostics to identify budget, bid, targeting, conversion, and wasted-spend issues.',
    amazonAdsSchema
  ),
]

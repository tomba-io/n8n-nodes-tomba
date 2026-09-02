import type { INodeProperties } from 'n8n-workflow';

const includeExcludeFilter = (
	displayName: string,
	name: string,
	includePlaceholder: string,
	excludePlaceholder: string,
): INodeProperties => ({
	displayName,
	name,
	type: 'fixedCollection',
	default: {},
	options: [
		{
			name: 'val',
			displayName,
			values: [
				{
					displayName: 'Include',
					name: 'include',
					type: 'string',
					default: '',
					placeholder: includePlaceholder,
					description: `Comma-separated ${displayName.toLowerCase()} to include (max 50)`,
				},
				{
					displayName: 'Exclude',
					name: 'exclude',
					type: 'string',
					default: '',
					placeholder: excludePlaceholder,
					description: `Comma-separated ${displayName.toLowerCase()} to exclude (max 50)`,
				},
			],
		},
	],
});

export const companyOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['company'] } },
		options: [
			{
				name: 'Search Companies',
				value: 'searchCompanies',
				description:
					'Search for companies using natural language queries or structured filters',
				action: 'Search for companies using natural language queries or structured filters',
			},
		],
		default: 'searchCompanies',
	},
];

export const companyFields: INodeProperties[] = [
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		displayOptions: { show: { resource: ['company'], operation: ['searchCompanies'] } },
		default: '',
		description:
			'Natural language query. AI assistant will select appropriate filters. For example, "Real Estate in France" or "E-commerce companies using Shopify".',
	},
	{
		displayName: 'Page',
		name: 'page',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 1000 },
		displayOptions: { show: { resource: ['company'], operation: ['searchCompanies'] } },
		default: 1,
		description: 'Page number for pagination (1-1000)',
	},
	{
		displayName: 'Webhook URL',
		name: 'webhookUrl',
		type: 'string',
		displayOptions: { show: { resource: ['company'], operation: ['searchCompanies'] } },
		default: '',
		description: 'Optional webhook URL to receive results asynchronously',
	},
	{
		displayName: 'Filters',
		name: 'companyFilters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['company'], operation: ['searchCompanies'] } },
		description:
			'Structured include/exclude filters for company search. Each filter accepts comma-separated values (max 50 each).',
		options: [
			includeExcludeFilter('Company', 'company', 'e.g. Stripe, Airbnb', 'e.g. Google, Meta'),
			includeExcludeFilter('Founded', 'founded', 'e.g. 2010, 2015', 'e.g. 2000, 2001'),
			includeExcludeFilter('Funding', 'funding', 'e.g. Series A, Series B', 'e.g. Seed'),
			includeExcludeFilter('Industry', 'industry', 'e.g. SaaS, Fintech', 'e.g. Gaming'),
			includeExcludeFilter('Keywords', 'keywords', 'e.g. AI, automation', 'e.g. blockchain'),
			includeExcludeFilter(
				'Location City',
				'location_city',
				'e.g. San Francisco, New York',
				'e.g. Austin',
			),
			includeExcludeFilter(
				'Location Country',
				'location_country',
				'e.g. US, CA',
				'e.g. IN, BR',
			),
			includeExcludeFilter(
				'Location State',
				'location_state',
				'e.g. California, Texas',
				'e.g. Florida',
			),
			includeExcludeFilter('NAICS', 'naics', 'e.g. 518210, 541511', 'e.g. 722511'),
			includeExcludeFilter('Revenue', 'revenue', 'e.g. 1M-10M, 10M-50M', 'e.g. <1M'),
			includeExcludeFilter('SIC', 'sic', 'e.g. 7372, 7371', 'e.g. 5812'),
			includeExcludeFilter(
				'Similar',
				'similar',
				'e.g. stripe.com, twilio.com',
				'e.g. paypal.com',
			),
			includeExcludeFilter('Size', 'size', 'e.g. 11-50, 51-200', 'e.g. 1-10'),
			includeExcludeFilter('Technologies', 'technologies', 'e.g. React, AWS', 'e.g. PHP'),
			includeExcludeFilter(
				'Type',
				'type',
				'e.g. privately held, public',
				'e.g. non-profit',
			),
		],
	},
];

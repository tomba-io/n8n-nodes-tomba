import type { INodeProperties } from 'n8n-workflow';

export const domainOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['domain'] } },
		options: [
			{
				name: 'Autocomplete',
				value: 'Autocomplete',
				description: 'Find company names and retrieve logo and domain information',
				action: 'Find company names and retrieve logo and domain information',
			},
			{
				name: 'Domain Search',
				value: 'domainSearch',
				description:
					'Get every email address found on the internet using a given domain name, with sources',
				action:
					'Get every email address found on the internet using a given domain name with sources',
			},
			{
				name: 'Domain Status',
				value: 'DomainStatus',
				description: 'Find domain status if is webmail or disposable',
				action: 'Find domain status if is webmail or disposable',
			},
			{
				name: 'Location',
				value: 'location',
				description: 'Get employees location based on the domain name',
				action: 'Get employees location based on the domain name',
			},
			{
				name: 'Similar',
				value: 'similar',
				description: 'Retrieve similar domains based on a specific domain',
				action: 'Retrieve similar domains based on a specific domain',
			},
			{
				name: 'Technology',
				value: 'technology',
				description: 'Retrieve the technologies used by a specific domain',
				action: 'Retrieve the technologies used by a specific domain',
			},
		],
		default: 'domainSearch',
	},
];

export const domainFields: INodeProperties[] = [
	// ─── Domain Search fields ────────────────────────────────────────────────
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['domainSearch'],
			},
		},
		default: '',
		description:
			'Domain name from which you want to find the email addresses. For example, "stripe.com".',
	},
	{
		displayName: 'Company',
		name: 'company',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['domainSearch'],
			},
		},
		default: '',
		typeOptions: {
			minLength: 3,
			maxLength: 75,
		},
		description:
			'The company name from which you want to find the email addresses. For example, "stripe". Note that providing the domain name gives better results as it removes the conversion from the company name. If you send a request with both the domain and the company name, the domain name will be used. The company name doesn\'t need to be in lowercase.',
	},
	{
		displayName: 'Only Emails',
		name: 'onlyEmails',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['domainSearch'],
			},
		},
		default: true,
		description: 'Whether only the the found emails',
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['domainSearch'],
			},
		},
		default: false,
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['domainSearch'],
			},
		},
		options: [
			{ name: '10', value: '10' },
			{ name: '20', value: '20' },
			{ name: '50', value: '50' },
		],
		default: '10',
		description: 'Specifies the max number of email addresses to return',
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['domainSearch'],
			},
		},
		options: [
			{
				displayName: 'Type',
				name: 'type',
				type: 'options',
				default: 'personal',
				options: [
					{
						name: 'Personal',
						value: 'personal',
					},
					{
						name: 'Generic',
						value: 'generic',
					},
				],
			},
			{
				displayName: 'Department',
				name: 'department',
				type: 'multiOptions',
				default: [],
				options: [
					{ name: 'Accounting', value: 'accounting' },
					{ name: 'Administrative', value: 'administrative' },
					{ name: 'Communication', value: 'communication' },
					{ name: 'Diversity', value: 'diversity' },
					{ name: 'Engineering', value: 'engineering' },
					{ name: 'Executive', value: 'executive' },
					{ name: 'Facilities', value: 'facilities' },
					{ name: 'Finance', value: 'finance' },
					{ name: 'HR', value: 'hr' },
					{ name: 'IT', value: 'it' },
					{ name: 'Legal', value: 'legal' },
					{ name: 'Management', value: 'management' },
					{ name: 'Marketing', value: 'marketing' },
					{ name: 'Operations', value: 'operations' },
					{ name: 'PR', value: 'pr' },
					{ name: 'Sales', value: 'sales' },
					{ name: 'Security', value: 'security' },
					{ name: 'Software', value: 'software' },
					{ name: 'Support', value: 'support' },
					{ name: 'Warehouse', value: 'warehouse' },
				],
			},
			{
				displayName: 'Country',
				name: 'country',
				type: 'string',
				default: '',
			},
		],
	},
	{
		displayName: 'Enrich Mobile',
		name: 'enrichMobile',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['domainSearch'],
			},
		},
		default: false,
		description: 'Whether to get the phone number associated with each email address found',
	},
	{
		displayName: 'Webhook URL',
		name: 'webhookUrl',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['domainSearch'],
			},
		},
		default: '',
		description: 'Optional webhook URL to receive results asynchronously',
	},

	// ─── Domain Status fields ────────────────────────────────────────────────
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['DomainStatus'],
			},
		},
		default: '',
		required: true,
		description: 'Domain name from which you want to check. For example, "gmail.com".',
	},

	// ─── Autocomplete fields ─────────────────────────────────────────────────
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['Autocomplete'],
			},
		},
		default: '',
		required: true,
		description: 'Name of the company or website',
	},

	// ─── Location fields ─────────────────────────────────────────────────────
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['location'],
			},
		},
		default: '',
		required: true,
		description:
			'The domain name from which you want to find the location. For example, "stripe.com".',
	},

	// ─── Similar fields ──────────────────────────────────────────────────────
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['similar'],
			},
		},
		default: '',
		required: true,
		description:
			'Domain name from which you want to find similar domains. For example, "stripe.com".',
	},

	// ─── Technology fields ───────────────────────────────────────────────────
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['domain'],
				operation: ['technology'],
			},
		},
		default: '',
		required: true,
		description:
			'Domain name from which you want to find the technology. For example, "stripe.com".',
	},
];

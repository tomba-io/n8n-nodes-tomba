import type { INodeProperties } from 'n8n-workflow';

export const enrichmentOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['enrichment'] } },
		options: [
			{
				name: 'Combined',
				value: 'combined',
				description: 'Combined person and company enrichment by email',
				action: 'Combined person and company enrichment by email',
			},
			{
				name: 'Company',
				value: 'company',
				description: 'Find company data by domain',
				action: 'Find company data by domain',
			},
			{
				name: 'Person',
				value: 'person',
				description: 'Find person data by email',
				action: 'Find person data by email',
			},
		],
		default: 'person',
	},
];

export const enrichmentFields: INodeProperties[] = [
	// Person
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		placeholder: 'name@email.com',
		displayOptions: { show: { resource: ['enrichment'], operation: ['person'] } },
		default: '',
		required: true,
		description: 'The email address to find person data for',
	},

	// Company
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		displayOptions: { show: { resource: ['enrichment'], operation: ['company'] } },
		default: '',
		required: true,
		description:
			'The domain name to find company data for. For example, "stripe.com".',
	},

	// Combined
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		placeholder: 'name@email.com',
		displayOptions: { show: { resource: ['enrichment'], operation: ['combined'] } },
		default: '',
		required: true,
		description: 'The email address for combined person and company enrichment',
	},
];

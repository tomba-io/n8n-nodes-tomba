import type { INodeProperties } from 'n8n-workflow';

export const phoneOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['phone'] } },
		options: [
			{
				name: 'Phone Finder',
				value: 'phoneFinder',
				description: 'Search for phone numbers based on an email, domain, or LinkedIn URL',
				action: 'Search for phone numbers based on an email domain or linkedin url',
			},
			{
				name: 'Phone Validator',
				value: 'phoneValidator',
				description: 'Validate a phone number and retrieve its associated information',
				action: 'Validate a phone number and retrieve its associated information',
			},
		],
		default: 'phoneFinder',
	},
];

export const phoneFields: INodeProperties[] = [
	// ─── Phone Finder fields ─────────────────────────────────────────────────
	{
		displayName: 'Search Type',
		name: 'phoneSearchType',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['phone'],
				operation: ['phoneFinder'],
			},
		},
		options: [
			{ name: 'Email', value: 'email' },
			{ name: 'Domain', value: 'domain' },
			{ name: 'LinkedIn', value: 'linkedin' },
		],
		default: 'email',
		required: true,
		description: 'Choose the search method for finding phone numbers',
	},
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		placeholder: 'name@email.com',
		displayOptions: {
			show: {
				resource: ['phone'],
				operation: ['phoneFinder'],
				phoneSearchType: ['email'],
			},
		},
		default: '',
		required: true,
		description: 'The email address you want to find phone for',
	},
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['phone'],
				operation: ['phoneFinder'],
				phoneSearchType: ['domain'],
			},
		},
		default: '',
		required: true,
		description:
			'Domain name from which you want to find the phone numbers. For example, "stripe.com".',
	},
	{
		displayName: 'LinkedIn URL',
		name: 'linkedin',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['phone'],
				operation: ['phoneFinder'],
				phoneSearchType: ['linkedin'],
			},
		},
		default: '',
		required: true,
		description:
			'The URL of the LinkedIn profile. For example, "https://www.linkedin.com/in/alex-maccaw-ab592978".',
	},
	{
		displayName: 'Full',
		name: 'full',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['phone'],
				operation: ['phoneFinder'],
			},
		},
		default: false,
		description:
			'Whether to get the array of all phone numbers associated with the email or domain or LinkedIn URL provided',
	},
	{
		displayName: 'Webhook URL',
		name: 'webhookUrl',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['phone'],
				operation: ['phoneFinder'],
			},
		},
		default: '',
		description: 'Optional webhook URL to receive results asynchronously',
	},

	// ─── Phone Validator fields ──────────────────────────────────────────────
	{
		displayName: 'Phone',
		name: 'phone',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['phone'],
				operation: ['phoneValidator'],
			},
		},
		default: '',
		required: true,
		description: 'The phone number you want to validate',
	},
	{
		displayName: 'Country Code',
		name: 'countryCode',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['phone'],
				operation: ['phoneValidator'],
			},
		},
		default: '',
		description: 'Country code of the phone number. For example, "US".',
	},
];

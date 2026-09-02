import type { INodeProperties } from 'n8n-workflow';

export const emailOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['email'] } },
		options: [
			{
				name: 'Email Count',
				value: 'EmailCount',
				description: 'Find total email addresses we have for one domain',
				action: 'Find total email addresses we have for one domain',
			},
			{
				name: 'Email Enrichment',
				value: 'emailEnrichment',
				description: 'Look up person and company data based on an email',
				action: 'Look up person and company data based on an email',
			},
			{
				name: 'Email Finder',
				value: 'emailFinder',
				description:
					'Generate or retrieve the most likely email address from a domain name, a first name and a last name',
				action:
					'Generate or retrieve the most likely email address from a domain name a first name and a last name',
			},
			{
				name: 'Email Format',
				value: 'emailFormat',
				description: 'Retrieve the email format patterns used by a specific domain',
				action: 'Retrieve the email format patterns used by a specific domain',
			},
			{
				name: 'Email Sources',
				value: 'emailSources',
				description: 'Find email address source somewhere on the web',
				action: 'Find email address source somewhere on the web',
			},
			{
				name: 'Email Verifier',
				value: 'emailVerifier',
				description: 'Verify the deliverability of an email address',
				action: 'Verify the deliverability of an email address',
			},
		],
		default: 'emailFinder',
	},
];

export const emailFields: INodeProperties[] = [
	// ─── Email Finder fields ─────────────────────────────────────────────────
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		default: '',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailFinder'],
			},
		},
		description:
			'Domain name from which you want to find the email addresses. For example, "stripe.com".',
	},
	{
		displayName: 'Company',
		name: 'company',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailFinder'],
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
		displayName: 'Full Name',
		name: 'fullName',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailFinder'],
			},
		},
		default: '',
		description: "The person's full name. Alternative to providing first and last name separately.",
	},
	{
		displayName: 'First Name',
		name: 'firstname',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailFinder'],
			},
		},
		default: '',
		description: "The person's first name. Required if full name is not provided.",
	},
	{
		displayName: 'Last Name',
		name: 'lastname',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailFinder'],
			},
		},
		default: '',
		description: "The person's last name. Required if full name is not provided.",
	},
	{
		displayName: 'Enrich Mobile',
		name: 'enrichMobile',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailFinder'],
			},
		},
		default: false,
		description: 'Whether to get the phone number associated with the email address found',
	},
	{
		displayName: 'Webhook URL',
		name: 'webhookUrl',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailFinder'],
			},
		},
		default: '',
		description: 'Optional webhook URL to receive results asynchronously',
	},

	// ─── Email Verifier fields ───────────────────────────────────────────────
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		placeholder: 'name@email.com',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailVerifier'],
			},
		},
		default: '',
		required: true,
		description: 'The email address you want to verify',
	},
	{
		displayName: 'Enrich Mobile',
		name: 'enrichMobile',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailVerifier'],
			},
		},
		default: false,
		description: 'Whether to get the phone number associated with the email address found',
	},
	{
		displayName: 'Webhook URL',
		name: 'webhookUrl',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailVerifier'],
			},
		},
		default: '',
		description: 'Optional webhook URL to receive results asynchronously',
	},

	// ─── Email Sources fields ────────────────────────────────────────────────
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		placeholder: 'name@email.com',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailSources'],
			},
		},
		default: '',
		required: true,
		description: 'The email address you want to find sources',
	},

	// ─── Email Count fields ──────────────────────────────────────────────────
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['EmailCount'],
			},
		},
		default: '',
		required: true,
		description:
			'Domain name from which you want to find the email addresses. For example, "stripe.com".',
	},

	// ─── Email Format fields ─────────────────────────────────────────────────
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailFormat'],
			},
		},
		default: '',
		required: true,
		description:
			'The domain name from which you want to find the email format patterns. For example, "stripe.com".',
	},

	// ─── Email Enrichment fields ─────────────────────────────────────────────
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		placeholder: 'name@email.com',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailEnrichment'],
			},
		},
		default: '',
		required: true,
		description: 'The email address to find data for',
	},
	{
		displayName: 'Enrich Mobile',
		name: 'enrichMobile',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailEnrichment'],
			},
		},
		default: false,
		description: 'Whether to get the phone number associated with the email address found',
	},
	{
		displayName: 'Webhook URL',
		name: 'webhookUrl',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['emailEnrichment'],
			},
		},
		default: '',
		description: 'Optional webhook URL to receive results asynchronously',
	},
];

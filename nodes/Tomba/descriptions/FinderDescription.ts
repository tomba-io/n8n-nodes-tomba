import type { INodeProperties } from 'n8n-workflow';

export const finderOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['finder'] } },
		options: [
			{
				name: 'Author Finder',
				value: 'authorFinder',
				description: 'Generate or retrieve the most likely email address from a blog post URL',
				action: 'Generate or retrieve the most likely email address from a blog post url',
			},
			{
				name: 'LinkedIn Finder',
				value: 'linkedinFinder',
				description: 'Generate or retrieve the most likely email address from a LinkedIn URL',
				action: 'Generate or retrieve the most likely email address from a linkedin url',
			},
		],
		default: 'authorFinder',
	},
];

export const finderFields: INodeProperties[] = [
	// ─── Author Finder fields ────────────────────────────────────────────────
	{
		displayName: 'URL',
		name: 'url',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['finder'],
				operation: ['authorFinder'],
			},
		},
		default: '',
		required: true,
		description:
			'The URL of the article. For example, "https://clearbit.com/blog/company-name-to-domain-api".',
	},
	{
		displayName: 'Webhook URL',
		name: 'webhookUrl',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['finder'],
				operation: ['authorFinder'],
			},
		},
		default: '',
		description: 'Optional webhook URL to receive results asynchronously',
	},

	// ─── LinkedIn Finder fields ──────────────────────────────────────────────
	{
		displayName: 'URL',
		name: 'url',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['finder'],
				operation: ['linkedinFinder'],
			},
		},
		default: '',
		required: true,
		description:
			'The URL of the LinkedIn profile. For example, "https://www.linkedin.com/in/alex-maccaw-ab592978".',
	},
	{
		displayName: 'Enrich Mobile',
		name: 'enrichMobile',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['finder'],
				operation: ['linkedinFinder'],
			},
		},
		default: false,
		description: 'Whether to get the phone number associated with the email address found',
	},
	{
		displayName: 'Full',
		name: 'full',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['finder'],
				operation: ['linkedinFinder'],
			},
		},
		default: false,
		description:
			'Whether to get all emails associated with the LinkedIn URL. By default, only the most likely email is returned.',
	},
	{
		displayName: 'Webhook URL',
		name: 'webhookUrl',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['finder'],
				operation: ['linkedinFinder'],
			},
		},
		default: '',
		description: 'Optional webhook URL to receive results asynchronously',
	},
];

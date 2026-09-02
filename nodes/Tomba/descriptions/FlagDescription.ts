import type { INodeProperties } from 'n8n-workflow';

export const flagOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['flag'] } },
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new flag',
				action: 'Create a new flag',
			},
			{
				name: 'List',
				value: 'list',
				description: 'List all flags',
				action: 'List all flags',
			},
		],
		default: 'list',
	},
];

export const flagFields: INodeProperties[] = [
	// List
	{
		displayName: 'Page',
		name: 'page',
		type: 'number',
		typeOptions: { minValue: 1 },
		displayOptions: { show: { resource: ['flag'], operation: ['list'] } },
		default: 1,
		description: 'Page number for pagination',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 100 },
		displayOptions: { show: { resource: ['flag'], operation: ['list'] } },
		default: 50,
		description: 'Max number of results to return',
	},

	// Create
	{
		displayName: 'Flag Type',
		name: 'flagType',
		type: 'options',
		displayOptions: { show: { resource: ['flag'], operation: ['create'] } },
		options: [
			{ name: 'Author URL', value: 'author_url' },
			{ name: 'Email', value: 'email' },
			{ name: 'Organization', value: 'organization' },
			{ name: 'Phone', value: 'phone' },
			{ name: 'Website', value: 'website' },
		],
		default: 'email',
		required: true,
		description: 'The type of data being flagged',
	},
	{
		displayName: 'Value',
		name: 'value',
		type: 'string',
		displayOptions: { show: { resource: ['flag'], operation: ['create'] } },
		default: '',
		required: true,
		description: 'The flagged item (email address, domain, phone number, or URL). 2-255 characters.',
	},
	{
		displayName: 'Reason',
		name: 'reason',
		type: 'options',
		displayOptions: { show: { resource: ['flag'], operation: ['create'] } },
		options: [
			{ name: 'Broken URL', value: 'broken_url' },
			{ name: 'Hard Bounce', value: 'hard_bounce' },
			{ name: 'Invalid Email', value: 'invalid_email' },
			{ name: 'Other', value: 'other' },
			{ name: 'Outdated', value: 'outdated' },
			{ name: 'Wrong Company', value: 'wrong_company' },
			{ name: 'Wrong Person', value: 'wrong_person' },
			{ name: 'Wrong Phone', value: 'wrong_phone' },
		],
		default: 'hard_bounce',
		required: true,
		description: 'Reason for flagging. Valid reasons depend on flag type: email(hard_bounce, invalid_email, wrong_person, outdated, other), organization(wrong_company, outdated, other), phone(wrong_phone, outdated, other), author_url(broken_url, wrong_person, outdated, other), website(broken_url, wrong_company, outdated, other).',
	},
	{
		displayName: 'Comment',
		name: 'comment',
		type: 'string',
		displayOptions: { show: { resource: ['flag'], operation: ['create'] } },
		default: '',
		description: 'Optional additional details about the issue (max 1000 characters)',
	},
];

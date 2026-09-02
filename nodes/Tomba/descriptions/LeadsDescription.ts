import type { INodeProperties } from 'n8n-workflow';

export const leadsOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['leads'] } },
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new lead',
				action: 'Create a new lead',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a lead',
				action: 'Delete a lead',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a lead by ID',
				action: 'Get a lead by ID',
			},
			{
				name: 'List',
				value: 'list',
				description: 'List all leads',
				action: 'List all leads',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a lead',
				action: 'Update a lead',
			},
		],
		default: 'list',
	},
];

const leadPersonFields: INodeProperties['options'] = [
	{
		displayName: 'Company',
		name: 'company',
		type: 'string',
		default: '',
		description: 'The company of the lead',
	},
	{
		displayName: 'Country',
		name: 'country',
		type: 'string',
		default: '',
		description: 'The country of the lead',
	},
	{
		displayName: 'First Name',
		name: 'first_name',
		type: 'string',
		default: '',
		description: 'The first name of the lead',
	},
	{
		displayName: 'Last Name',
		name: 'last_name',
		type: 'string',
		default: '',
		description: 'The last name of the lead',
	},
	{
		displayName: 'LinkedIn',
		name: 'linkedin',
		type: 'string',
		default: '',
		description: 'The LinkedIn URL of the lead',
	},
	{
		displayName: 'Phone',
		name: 'phone',
		type: 'string',
		default: '',
		description: 'The phone number of the lead',
	},
	{
		displayName: 'Position',
		name: 'position',
		type: 'string',
		default: '',
		description: 'The position/job title of the lead',
	},
	{
		displayName: 'Twitter',
		name: 'twitter',
		type: 'string',
		default: '',
		description: 'The Twitter handle of the lead',
	},
	{
		displayName: 'Website',
		name: 'website',
		type: 'string',
		default: '',
		description: 'The website of the lead',
	},
];

export const leadsFields: INodeProperties[] = [
	// List
	{
		displayName: 'Page',
		name: 'page',
		type: 'number',
		typeOptions: { minValue: 1 },
		displayOptions: { show: { resource: ['leads'], operation: ['list'] } },
		default: 1,
		description: 'Page number for pagination',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 100 },
		displayOptions: { show: { resource: ['leads'], operation: ['list'] } },
		default: 50,
		description: 'Max number of results to return',
	},
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		displayOptions: { show: { resource: ['leads'], operation: ['list'] } },
		default: '',
		description: 'Filter leads by domain',
	},

	// Get
	{
		displayName: 'Lead ID',
		name: 'leadId',
		type: 'string',
		displayOptions: { show: { resource: ['leads'], operation: ['get'] } },
		default: '',
		required: true,
		description: 'The ID of the lead to retrieve',
	},

	// Create
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		placeholder: 'name@email.com',
		displayOptions: { show: { resource: ['leads'], operation: ['create'] } },
		default: '',
		required: true,
		description: 'The email address of the lead',
	},
	{
		displayName: 'List ID',
		name: 'listId',
		type: 'string',
		displayOptions: { show: { resource: ['leads'], operation: ['create'] } },
		default: '',
		required: true,
		description: 'The ID of the lead list to add the lead to',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource: ['leads'], operation: ['create'] } },
		options: leadPersonFields,
	},

	// Update
	{
		displayName: 'Lead ID',
		name: 'leadId',
		type: 'string',
		displayOptions: { show: { resource: ['leads'], operation: ['update'] } },
		default: '',
		required: true,
		description: 'The ID of the lead to update',
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource: ['leads'], operation: ['update'] } },
		options: [
			...leadPersonFields!.map((f) => ({ ...f })),
			{
				displayName: 'Email',
				name: 'email',
				type: 'string' as const,
				placeholder: 'name@email.com',
				default: '',
				description: 'The email address of the lead',
			},
		],
	},

	// Delete
	{
		displayName: 'Lead ID',
		name: 'leadId',
		type: 'string',
		displayOptions: { show: { resource: ['leads'], operation: ['delete'] } },
		default: '',
		required: true,
		description: 'The ID of the lead to delete',
	},
];

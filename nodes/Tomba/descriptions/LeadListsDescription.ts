import type { INodeProperties } from 'n8n-workflow';

export const leadListsOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['leadLists'] } },
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new lead list',
				action: 'Create a new lead list',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a lead list',
				action: 'Delete a lead list',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a lead list by ID',
				action: 'Get a lead list by ID',
			},
			{
				name: 'List',
				value: 'list',
				description: 'List all lead lists',
				action: 'List all lead lists',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a lead list',
				action: 'Update a lead list',
			},
		],
		default: 'list',
	},
];

export const leadListsFields: INodeProperties[] = [
	// Get
	{
		displayName: 'List ID',
		name: 'listId',
		type: 'string',
		displayOptions: { show: { resource: ['leadLists'], operation: ['get'] } },
		default: '',
		required: true,
		description: 'The ID of the lead list to retrieve',
	},

	// Create
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		displayOptions: { show: { resource: ['leadLists'], operation: ['create'] } },
		default: '',
		required: true,
		description: 'The name of the lead list',
	},

	// Update
	{
		displayName: 'List ID',
		name: 'listId',
		type: 'string',
		displayOptions: { show: { resource: ['leadLists'], operation: ['update'] } },
		default: '',
		required: true,
		description: 'The ID of the lead list to update',
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		displayOptions: { show: { resource: ['leadLists'], operation: ['update'] } },
		default: '',
		required: true,
		description: 'The new name for the lead list',
	},

	// Delete
	{
		displayName: 'List ID',
		name: 'listId',
		type: 'string',
		displayOptions: { show: { resource: ['leadLists'], operation: ['delete'] } },
		default: '',
		required: true,
		description: 'The ID of the lead list to delete',
	},
];

import type { INodeProperties } from 'n8n-workflow';

export const leadAttributesOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['leadAttributes'] } },
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new lead attribute',
				action: 'Create a new lead attribute',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a lead attribute',
				action: 'Delete a lead attribute',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a lead attribute by ID',
				action: 'Get a lead attribute by ID',
			},
			{
				name: 'List',
				value: 'list',
				description: 'List all lead attributes',
				action: 'List all lead attributes',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a lead attribute',
				action: 'Update a lead attribute',
			},
		],
		default: 'list',
	},
];

export const leadAttributesFields: INodeProperties[] = [
	// Get
	{
		displayName: 'Attribute ID',
		name: 'attributeId',
		type: 'string',
		displayOptions: { show: { resource: ['leadAttributes'], operation: ['get'] } },
		default: '',
		required: true,
		description: 'The ID of the attribute to retrieve',
	},

	// Create
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		displayOptions: { show: { resource: ['leadAttributes'], operation: ['create'] } },
		default: '',
		required: true,
		description: 'The name of the attribute',
	},
	{
		displayName: 'Type',
		name: 'attributeType',
		type: 'string',
		displayOptions: { show: { resource: ['leadAttributes'], operation: ['create'] } },
		default: '',
		required: true,
		description: 'The type of the attribute',
	},

	// Update
	{
		displayName: 'Attribute ID',
		name: 'attributeId',
		type: 'string',
		displayOptions: { show: { resource: ['leadAttributes'], operation: ['update'] } },
		default: '',
		required: true,
		description: 'The ID of the attribute to update',
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		displayOptions: { show: { resource: ['leadAttributes'], operation: ['update'] } },
		default: '',
		description: 'The new name of the attribute',
	},
	{
		displayName: 'Type',
		name: 'attributeType',
		type: 'string',
		displayOptions: { show: { resource: ['leadAttributes'], operation: ['update'] } },
		default: '',
		description: 'The new type of the attribute',
	},

	// Delete
	{
		displayName: 'Attribute ID',
		name: 'attributeId',
		type: 'string',
		displayOptions: { show: { resource: ['leadAttributes'], operation: ['delete'] } },
		default: '',
		required: true,
		description: 'The ID of the attribute to delete',
	},
];

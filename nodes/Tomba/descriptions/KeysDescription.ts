import type { INodeProperties } from 'n8n-workflow';

export const keysOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['keys'] } },
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new API key',
				action: 'Create a new API key',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete an API key',
				action: 'Delete an API key',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get an API key by ID',
				action: 'Get an API key by ID',
			},
			{
				name: 'List',
				value: 'list',
				description: 'List all API keys',
				action: 'List all API keys',
			},
			{
				name: 'Reset',
				value: 'reset',
				description: 'Reset an API key',
				action: 'Reset an API key',
			},
		],
		default: 'list',
	},
];

export const keysFields: INodeProperties[] = [
	// Get
	{
		displayName: 'Key ID',
		name: 'keyId',
		type: 'string',
		displayOptions: { show: { resource: ['keys'], operation: ['get'] } },
		default: '',
		required: true,
		description: 'The ID of the API key to retrieve',
	},

	// Delete
	{
		displayName: 'Key ID',
		name: 'keyId',
		type: 'string',
		displayOptions: { show: { resource: ['keys'], operation: ['delete'] } },
		default: '',
		required: true,
		description: 'The ID of the API key to delete',
	},

	// Reset
	{
		displayName: 'Key ID',
		name: 'keyId',
		type: 'string',
		displayOptions: { show: { resource: ['keys'], operation: ['reset'] } },
		default: '',
		required: true,
		description: 'The ID of the API key to reset',
	},
];

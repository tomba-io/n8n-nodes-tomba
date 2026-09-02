import type { INodeProperties } from 'n8n-workflow';

export const accountOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['account'] } },
		options: [
			{
				name: 'Account',
				value: 'account',
				description: 'Get account information',
				action: 'Get account information',
			},
			{
				name: 'Logs',
				value: 'logs',
				description: 'Get account logs',
				action: 'Get account logs',
			},
			{
				name: 'Usage',
				value: 'usage',
				description: 'Get account usage',
				action: 'Get account usage',
			},
		],
		default: 'account',
	},
];

export const accountFields: INodeProperties[] = [];

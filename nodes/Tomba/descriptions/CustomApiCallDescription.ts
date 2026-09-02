import type { INodeProperties } from 'n8n-workflow';

export const customApiCallOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['customApiCall'] } },
		options: [
			{
				name: 'Custom API Call',
				value: 'customApiCall',
				description: 'Make an authenticated HTTP request to any Tomba API endpoint',
				action: 'Make a custom authenticated api call to the tomba api',
			},
		],
		default: 'customApiCall',
	},
];

export const customApiCallFields: INodeProperties[] = [
	{
		displayName: 'Method',
		name: 'method',
		type: 'options',
		displayOptions: { show: { resource: ['customApiCall'], operation: ['customApiCall'] } },
		options: [
			{ name: 'DELETE', value: 'DELETE' },
			{ name: 'GET', value: 'GET' },
			{ name: 'PATCH', value: 'PATCH' },
			{ name: 'POST', value: 'POST' },
			{ name: 'PUT', value: 'PUT' },
		],
		default: 'GET',
		description: 'The HTTP method to use for the request',
	},
	{
		displayName: 'Endpoint',
		name: 'endpoint',
		type: 'string',
		displayOptions: { show: { resource: ['customApiCall'], operation: ['customApiCall'] } },
		default: '',
		required: true,
		placeholder: '/domain-search',
		description:
			'The path to call, relative to <code>https://api.tomba.io/v1</code>. For example, <code>/domain-search</code>.',
	},
	{
		displayName: 'Send Query Parameters',
		name: 'sendQueryParameters',
		type: 'boolean',
		displayOptions: { show: { resource: ['customApiCall'], operation: ['customApiCall'] } },
		default: false,
		description: 'Whether to append query parameters to the request URL',
	},
	{
		displayName: 'Query Parameters',
		name: 'queryParameters',
		type: 'fixedCollection',
		typeOptions: { multipleValues: true },
		displayOptions: {
			show: {
				resource: ['customApiCall'],
				operation: ['customApiCall'],
				sendQueryParameters: [true],
			},
		},
		placeholder: 'Add Parameter',
		default: {},
		options: [
			{
				name: 'parameters',
				displayName: 'Parameters',
				values: [
					{
						displayName: 'Name',
						name: 'name',
						type: 'string',
						default: '',
						description: 'Name of the query parameter',
					},
					{
						displayName: 'Value',
						name: 'value',
						type: 'string',
						default: '',
						description: 'Value of the query parameter',
					},
				],
			},
		],
	},
	{
		displayName: 'Send Body',
		name: 'sendBody',
		type: 'boolean',
		displayOptions: { show: { resource: ['customApiCall'], operation: ['customApiCall'] } },
		default: false,
		description: 'Whether to send a JSON body with the request',
	},
	{
		displayName: 'Body (JSON)',
		name: 'body',
		type: 'json',
		displayOptions: {
			show: {
				resource: ['customApiCall'],
				operation: ['customApiCall'],
				sendBody: [true],
			},
		},
		default: '{}',
		description: 'The JSON body to send with the request',
	},
	{
		displayName: 'Send Headers',
		name: 'sendHeaders',
		type: 'boolean',
		displayOptions: { show: { resource: ['customApiCall'], operation: ['customApiCall'] } },
		default: false,
		description: 'Whether to send extra headers with the request',
	},
	{
		displayName: 'Headers',
		name: 'headerParameters',
		type: 'fixedCollection',
		typeOptions: { multipleValues: true },
		displayOptions: {
			show: {
				resource: ['customApiCall'],
				operation: ['customApiCall'],
				sendHeaders: [true],
			},
		},
		placeholder: 'Add Header',
		default: {},
		options: [
			{
				name: 'parameters',
				displayName: 'Parameters',
				values: [
					{
						displayName: 'Name',
						name: 'name',
						type: 'string',
						default: '',
						description: 'Name of the header',
					},
					{
						displayName: 'Value',
						name: 'value',
						type: 'string',
						default: '',
						description: 'Value of the header',
					},
				],
			},
		],
	},
];

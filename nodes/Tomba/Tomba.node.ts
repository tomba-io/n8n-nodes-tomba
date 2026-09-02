import {
	IDataObject,
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import * as domainResource from './resources/domain';
import * as emailResource from './resources/email';
import * as finderResource from './resources/finder';
import * as phoneResource from './resources/phone';
import * as companyResource from './resources/company';
import * as leadsResource from './resources/leads';
import * as leadListsResource from './resources/leadLists';
import * as leadAttributesResource from './resources/leadAttributes';
import * as keysResource from './resources/keys';
import * as accountResource from './resources/account';
import * as flagResource from './resources/flag';
import * as enrichmentResource from './resources/enrichment';
import * as customApiCallResource from './resources/customApiCall';
import {
	domainOperations,
	domainFields,
	emailOperations,
	emailFields,
	finderOperations,
	finderFields,
	phoneOperations,
	phoneFields,
	companyOperations,
	companyFields,
	leadsOperations,
	leadsFields,
	leadListsOperations,
	leadListsFields,
	leadAttributesOperations,
	leadAttributesFields,
	keysOperations,
	keysFields,
	accountOperations,
	accountFields,
	flagOperations,
	flagFields,
	enrichmentOperations,
	enrichmentFields,
	customApiCallOperations,
	customApiCallFields,
} from './descriptions';

export class Tomba implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Tomba',
		name: 'tomba',
		icon: { light: 'file:../../icons/tomba.svg', dark: 'file:../../icons/tomba.dark.svg' },
		group: ['output'],
		version: 1,
		usableAsTool: true,
		subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
		description: 'Consume Tomba API',
		defaults: {
			name: 'Tomba',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'tombaOAuth2Api',
				required: true,
				displayOptions: { show: { authentication: ['oAuth2'] } },
			},
			{
				name: 'tombaApi',
				required: true,
				displayOptions: { show: { authentication: ['apiKey'] } },
			},
		],
		properties: [
			{
				displayName: 'Authentication',
				name: 'authentication',
				type: 'options',
				options: [
					{
						name: 'OAuth2',
						value: 'oAuth2',
					},
					{
						name: 'API Key',
						value: 'apiKey',
					},
				],
				default: 'apiKey',
			},
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Account',
						value: 'account',
						description: 'Get account info, usage, and logs',
					},
					{
						name: 'Company',
						value: 'company',
						description: 'Search for companies using natural language or structured filters',
					},
					{
						name: 'Custom API Call',
						value: 'customApiCall',
						description:
							'Make an authenticated HTTP request to any Tomba API endpoint. Tomba auth is handled automatically.',
					},
					{
						name: 'Domain',
						value: 'domain',
						description: 'Domain search, status, location, similar, technology, autocomplete',
					},
					{
						name: 'Email',
						value: 'email',
						description: 'Email finder, verifier, sources, enrichment, count, format',
					},
					{
						name: 'Enrichment',
						value: 'enrichment',
						description: 'Person, company, and combined enrichment lookups',
					},
					{ name: 'Finder', value: 'finder', description: 'Author finder, LinkedIn finder' },
					{
						name: 'Flag',
						value: 'flag',
						description: 'List and create flags',
					},
					{
						name: 'Key',
						value: 'keys',
						description: 'Manage API keys',
					},
					{
						name: 'Lead',
						value: 'leads',
						description: 'Manage leads',
					},
					{
						name: 'Lead Attribute',
						value: 'leadAttributes',
						description: 'Manage lead attributes',
					},
					{
						name: 'Lead List',
						value: 'leadLists',
						description: 'Manage lead lists',
					},
					{ name: 'Phone', value: 'phone', description: 'Phone finder, phone validator' },
				],
				default: 'domain',
			},

			// Operations
			...domainOperations,
			...emailOperations,
			...finderOperations,
			...phoneOperations,
			...companyOperations,
			...leadsOperations,
			...leadListsOperations,
			...leadAttributesOperations,
			...keysOperations,
			...accountOperations,
			...flagOperations,
			...enrichmentOperations,
			...customApiCallOperations,

			// Fields
			...companyFields,
			...customApiCallFields,
			...domainFields,
			...emailFields,
			...finderFields,
			...phoneFields,
			...leadsFields,
			...leadListsFields,
			...leadAttributesFields,
			...keysFields,
			...flagFields,
			...enrichmentFields,
			...accountFields,
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const length = items.length;
		let responseData;

		const resourceHandlers: Record<string, { execute: typeof domainResource.execute }> = {
			domain: domainResource,
			email: emailResource,
			finder: finderResource,
			phone: phoneResource,
			company: companyResource,
			leads: leadsResource,
			leadLists: leadListsResource,
			leadAttributes: leadAttributesResource,
			keys: keysResource,
			account: accountResource,
			flag: flagResource,
			enrichment: enrichmentResource,
			customApiCall: customApiCallResource,
		};

		for (let i = 0; i < length; i++) {
			try {
				const resource = this.getNodeParameter('resource', 0) as string;
				const operation = this.getNodeParameter('operation', 0) as string;

				const handler = resourceHandlers[resource];
				if (handler) {
					responseData = await handler.execute.call(this, operation, i);
				}

				// Handle responseData and add with proper pairedItem tracking
				if (Array.isArray(responseData)) {
					for (const item of responseData) {
						returnData.push({
							json: item as IDataObject,
							pairedItem: { item: i },
						});
					}
				} else {
					returnData.push({
						json: responseData as IDataObject,
						pairedItem: { item: i },
					});
				}
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: (error as Error).message || error },
						pairedItem: { item: i },
					});
					continue;
				}
				throw error;
			}
		}
		return [returnData];
	}
}

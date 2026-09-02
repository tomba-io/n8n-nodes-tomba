import type {
	IDataObject,
	IExecuteFunctions,
	IHookFunctions,
	IHttpRequestMethods,
	ILoadOptionsFunctions,
	IHttpRequestOptions,
	JsonObject,
} from 'n8n-workflow';
import { NodeApiError, NodeOperationError, sleep } from 'n8n-workflow';

export async function tombaApiRequest(
	this: IHookFunctions | IExecuteFunctions | ILoadOptionsFunctions,
	method: IHttpRequestMethods,
	resource: string,
	body: IDataObject = {},
	qs: IDataObject = {},
	uri?: string,
	option: IDataObject = {},
): Promise<IDataObject> {
	const headers: IDataObject = {
		Accept: 'application/json',
		'Content-Type': 'application/json',
	};

	// Detect auth type and set headers
	const authentication = (this as IExecuteFunctions).getNodeParameter?.('authentication', 0, 'apiKey') as string;

	if (authentication === 'oAuth2') {
		const credentials = await this.getCredentials('tombaOAuth2Api');
		if (!credentials) {
			throw new NodeOperationError(this.getNode(), 'No OAuth2 credentials returned!');
		}
		headers['Authorization'] = `Bearer ${credentials.oauthTokenData && (credentials.oauthTokenData as IDataObject).access_token}`;
	} else {
		const credentials = await this.getCredentials('tombaApi');
		if (!credentials) {
			throw new NodeOperationError(this.getNode(), 'No API credentials returned!');
		}
		headers['X-Tomba-Key'] = credentials.apiKey;
		headers['X-Tomba-Secret'] = credentials.secretKey;
	}

	let options: IHttpRequestOptions = {
		headers,
		method,
		qs,
		body,
		url: uri || `https://api.tomba.io/v1${resource}`,
		json: true,
		timeout: 120000,
	};
	options = Object.assign({}, options, option);
	if (Object.keys(options.body as IDataObject).length === 0) {
		delete options.body;
	}
	// Retry with exponential backoff on 429/5xx
	let lastError: unknown;
	for (let attempt = 0; attempt < 3; attempt++) {
		try {
			return await this.helpers.httpRequest.call(this, options);
		} catch (error) {
			lastError = error;
			const status = (error as { statusCode?: number }).statusCode;
			if (status === 429 || (status && status >= 500)) {
				const delay = Math.pow(2, attempt) * 1000;
				await sleep(delay);
				continue;
			}
			throw new NodeApiError(this.getNode(), error as JsonObject);
		}
	}
	throw new NodeApiError(this.getNode(), lastError as JsonObject);
}

export async function tombaApiRequestAllItems(
	this: IHookFunctions | IExecuteFunctions | ILoadOptionsFunctions,
	propertyName: string,
	method: IHttpRequestMethods,
	resource: string,

	body: IDataObject = {},
	query: IDataObject = {},
): Promise<IDataObject[]> {
	const returnData: IDataObject[] = [];

	let responseData;
	query.page = 0;
	query.limit = 100;

	do {
		responseData = await tombaApiRequest.call(this, method, resource, body, query);
		if (responseData[propertyName]) {
			returnData.push(responseData[propertyName] as IDataObject);
		}
		query.page += query.limit;
		const meta = responseData.meta as IDataObject | undefined;
		if (!meta?.total || !meta?.page) break;
	} while (
		((responseData.meta as IDataObject).page as number) <= ((responseData.meta as IDataObject).total as number)
	);
	return returnData;
}

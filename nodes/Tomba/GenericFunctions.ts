import type {
	IDataObject,
	IExecuteFunctions,
	IHookFunctions,
	IHttpRequestMethods,
	ILoadOptionsFunctions,
	IHttpRequestOptions,
	JsonObject,
} from 'n8n-workflow';
import { NodeApiError, sleep } from 'n8n-workflow';

export async function tombaApiRequest(
	this: IHookFunctions | IExecuteFunctions | ILoadOptionsFunctions,
	method: IHttpRequestMethods,
	resource: string,
	body: IDataObject = {},
	qs: IDataObject = {},
	uri?: string,
	option: IDataObject = {},
): Promise<IDataObject> {
	const url = uri || `https://api.tomba.io/v1${resource}`;
	const authentication = (this as IExecuteFunctions).getNodeParameter?.('authentication', 0, 'apiKey') as string;
	const credentialName = authentication === 'oAuth2' ? 'tombaOAuth2Api' : 'tombaApi';

	const requestOptions: IHttpRequestOptions = {
		method,
		qs,
		body,
		url,
		json: true,
		timeout: 120000,
		...option,
	};

	if (Object.keys(requestOptions.body as IDataObject).length === 0) {
		delete requestOptions.body;
	}

	// Retry with exponential backoff on 429/5xx
	let lastError: unknown;
	for (let attempt = 0; attempt < 3; attempt++) {
		try {
			return await this.helpers.httpRequestWithAuthentication.call(
				this,
				credentialName,
				requestOptions,
			);
		} catch (error) {
			lastError = error;
			const status = (error as { statusCode?: number }).statusCode
				|| (error as { httpCode?: number }).httpCode;
			if (status === 429 || (status && status >= 500)) {
				const delay = Math.pow(2, attempt) * 1000;
				await sleep(delay);
				continue;
			}
			if (error instanceof NodeApiError) {
				throw error;
			}
			throw new NodeApiError(this.getNode(), error as unknown as JsonObject, {
				message: error instanceof Error ? error.message : String(error),
			});
		}
	}
	throw new NodeApiError(this.getNode(), lastError as unknown as JsonObject, {
		message: lastError instanceof Error ? lastError.message : 'Max retries exceeded',
	});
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

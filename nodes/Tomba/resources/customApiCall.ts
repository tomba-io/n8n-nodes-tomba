import type { IExecuteFunctions, IDataObject, IHttpRequestMethods } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	let responseData: IDataObject | IDataObject[] = {};

	if (operation === 'customApiCall') {
		const method = this.getNodeParameter('method', i) as IHttpRequestMethods;
		const endpoint = this.getNodeParameter('endpoint', i) as string;

		// Build query params
		const sendQueryParameters = this.getNodeParameter(
			'sendQueryParameters',
			i,
			false,
		) as boolean;
		const queryParams: IDataObject = {};
		if (sendQueryParameters) {
			const rawQs = this.getNodeParameter('queryParameters.parameters', i, []) as Array<{
				name: string;
				value: string;
			}>;
			for (const param of rawQs) {
				queryParams[param.name] = param.value;
			}
		}

		// Build extra headers
		const sendHeaders = this.getNodeParameter('sendHeaders', i, false) as boolean;
		const extraHeaders: IDataObject = {};
		if (sendHeaders) {
			const rawHeaders = this.getNodeParameter(
				'headerParameters.parameters',
				i,
				[],
			) as Array<{ name: string; value: string }>;
			for (const header of rawHeaders) {
				extraHeaders[header.name] = header.value;
			}
		}

		// Build body
		const sendBody = this.getNodeParameter('sendBody', i, false) as boolean;
		let body: IDataObject | undefined;
		if (sendBody) {
			const rawBody = this.getNodeParameter('body', i, '{}') as string;
			if (typeof rawBody === 'string') {
				try {
					body = JSON.parse(rawBody);
				} catch {
					throw new NodeOperationError(this.getNode(), `Invalid JSON in request body: ${rawBody.substring(0, 100)}`);
				}
			} else {
				body = rawBody;
			}
		}

		responseData = await this.helpers.httpRequestWithAuthentication.call(this, 'tombaApi', {
			method,
			url: `https://api.tomba.io/v1${endpoint}`,
			qs: queryParams,
			headers: extraHeaders,
			body,
			json: true,
		});
	}

	return responseData;
}

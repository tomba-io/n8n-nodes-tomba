import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
): Promise<IDataObject | IDataObject[]> {
	let responseData: IDataObject | IDataObject[] = {};

	if (operation === 'account') {
		responseData = await tombaApiRequest.call(this, 'GET', '/me', {}, {});
	}

	if (operation === 'usage') {
		responseData = await tombaApiRequest.call(this, 'GET', '/usage', {}, {});
	}

	if (operation === 'logs') {
		responseData = await tombaApiRequest.call(this, 'GET', '/logs', {}, {});
	}

	return responseData;
}

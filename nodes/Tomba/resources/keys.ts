import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	let responseData: IDataObject | IDataObject[] = {};

	if (operation === 'list') {
		responseData = await tombaApiRequest.call(this, 'GET', '/keys', {}, {});
	}

	if (operation === 'get') {
		const keyId = this.getNodeParameter('keyId', i) as string;
		responseData = await tombaApiRequest.call(this, 'GET', `/keys/${keyId}`, {}, {});
	}

	if (operation === 'create') {
		responseData = await tombaApiRequest.call(this, 'POST', '/keys', {}, {});
	}

	if (operation === 'delete') {
		const keyId = this.getNodeParameter('keyId', i) as string;
		responseData = await tombaApiRequest.call(this, 'DELETE', `/keys/${keyId}`, {}, {});
	}

	if (operation === 'reset') {
		const keyId = this.getNodeParameter('keyId', i) as string;
		responseData = await tombaApiRequest.call(this, 'PUT', `/keys/${keyId}`, {}, {});
	}

	return responseData;
}

import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	const qs: IDataObject = {};
	let responseData: IDataObject | IDataObject[] = {};

	if (operation === 'person') {
		const email = this.getNodeParameter('email', i) as string;
		qs.email = email;
		responseData = await tombaApiRequest.call(this, 'GET', '/people/find', {}, qs);
	}

	if (operation === 'company') {
		const domain = this.getNodeParameter('domain', i) as string;
		qs.domain = domain;
		responseData = await tombaApiRequest.call(this, 'GET', '/companies/find', {}, qs);
	}

	if (operation === 'combined') {
		const email = this.getNodeParameter('email', i) as string;
		qs.email = email;
		responseData = await tombaApiRequest.call(this, 'GET', '/combined/find', {}, qs);
	}

	return responseData;
}

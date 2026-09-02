import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	const qs: IDataObject = {};
	let responseData: IDataObject | IDataObject[] = {};

	if (operation === 'list') {
		const page = this.getNodeParameter('page', i, 1) as number;
		const limit = this.getNodeParameter('limit', i, 10) as number;
		const domain = this.getNodeParameter('domain', i, '') as string;
		qs.page = page;
		qs.limit = limit;
		if (domain) qs.domain = domain;
		responseData = await tombaApiRequest.call(this, 'GET', '/leads', {}, qs);
	}

	if (operation === 'get') {
		const leadId = this.getNodeParameter('leadId', i) as string;
		responseData = await tombaApiRequest.call(this, 'GET', `/leads/${leadId}`, {}, {});
	}

	if (operation === 'create') {
		const email = this.getNodeParameter('email', i) as string;
		const listId = this.getNodeParameter('listId', i) as string;
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;
		const body: IDataObject = {
			email,
			list_id: listId,
			...additionalFields,
		};
		responseData = await tombaApiRequest.call(this, 'POST', '/leads', body, {});
	}

	if (operation === 'update') {
		const leadId = this.getNodeParameter('leadId', i) as string;
		const updateFields = this.getNodeParameter('updateFields', i, {}) as IDataObject;
		responseData = await tombaApiRequest.call(
			this,
			'PUT',
			`/leads/${leadId}`,
			updateFields,
			{},
		);
	}

	if (operation === 'delete') {
		const leadId = this.getNodeParameter('leadId', i) as string;
		responseData = await tombaApiRequest.call(this, 'DELETE', `/leads/${leadId}`, {}, {});
	}

	return responseData;
}

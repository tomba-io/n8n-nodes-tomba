import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	let responseData: IDataObject | IDataObject[] = {};

	if (operation === 'list') {
		responseData = await tombaApiRequest.call(this, 'GET', '/leads_lists', {}, {});
	}

	if (operation === 'get') {
		const listId = this.getNodeParameter('listId', i) as string;
		responseData = await tombaApiRequest.call(
			this,
			'GET',
			`/leads_lists/${listId}`,
			{},
			{},
		);
	}

	if (operation === 'create') {
		const name = this.getNodeParameter('name', i) as string;
		responseData = await tombaApiRequest.call(
			this,
			'POST',
			'/leads_lists',
			{ name },
			{},
		);
	}

	if (operation === 'update') {
		const listId = this.getNodeParameter('listId', i) as string;
		const name = this.getNodeParameter('name', i) as string;
		responseData = await tombaApiRequest.call(
			this,
			'PUT',
			`/leads_lists/${listId}`,
			{ name },
			{},
		);
	}

	if (operation === 'delete') {
		const listId = this.getNodeParameter('listId', i) as string;
		responseData = await tombaApiRequest.call(
			this,
			'DELETE',
			`/leads_lists/${listId}`,
			{},
			{},
		);
	}

	return responseData;
}

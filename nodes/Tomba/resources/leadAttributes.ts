import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	let responseData: IDataObject | IDataObject[] = {};

	if (operation === 'list') {
		responseData = await tombaApiRequest.call(this, 'GET', '/attributes', {}, {});
	}

	if (operation === 'get') {
		const attributeId = this.getNodeParameter('attributeId', i) as string;
		responseData = await tombaApiRequest.call(
			this,
			'GET',
			`/attributes/${attributeId}`,
			{},
			{},
		);
	}

	if (operation === 'create') {
		const name = this.getNodeParameter('name', i) as string;
		const attributeType = this.getNodeParameter('attributeType', i) as string;
		responseData = await tombaApiRequest.call(
			this,
			'POST',
			'/attributes',
			{ name, type: attributeType },
			{},
		);
	}

	if (operation === 'update') {
		const attributeId = this.getNodeParameter('attributeId', i) as string;
		const body: IDataObject = {};
		const name = this.getNodeParameter('name', i, '') as string;
		const attributeType = this.getNodeParameter('attributeType', i, '') as string;
		if (name) body.name = name;
		if (attributeType) body.type = attributeType;
		responseData = await tombaApiRequest.call(
			this,
			'PUT',
			`/attributes/${attributeId}`,
			body,
			{},
		);
	}

	if (operation === 'delete') {
		const attributeId = this.getNodeParameter('attributeId', i) as string;
		responseData = await tombaApiRequest.call(
			this,
			'DELETE',
			`/attributes/${attributeId}`,
			{},
			{},
		);
	}

	return responseData;
}

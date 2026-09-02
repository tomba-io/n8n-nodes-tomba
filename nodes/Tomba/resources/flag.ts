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
		qs.page = page;
		qs.limit = limit;
		responseData = await tombaApiRequest.call(this, 'GET', '/flag', {}, qs);
	}

	if (operation === 'create') {
		const flagType = this.getNodeParameter('flagType', i) as string;
		const value = this.getNodeParameter('value', i) as string;
		const reason = this.getNodeParameter('reason', i) as string;
		const comment = this.getNodeParameter('comment', i, '') as string;
		const body: IDataObject = {
			flag_type: flagType,
			value,
			reason,
		};
		if (comment) body.comment = comment;
		responseData = await tombaApiRequest.call(this, 'POST', '/flag', body, {});
	}

	return responseData;
}

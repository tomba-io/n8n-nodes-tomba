import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	const qs: IDataObject = {};
	let responseData: IDataObject | IDataObject[] = {};

	// https://docs.tomba.io/api/finder#author-finder
	if (operation === 'authorFinder') {
		const url = this.getNodeParameter('url', i) as string;
		const webhookUrlAuthor = this.getNodeParameter('webhookUrl', i, '') as string;
		qs.url = url;
		if (webhookUrlAuthor) qs.webhook_url = webhookUrlAuthor;
		responseData = await tombaApiRequest.call(this, 'GET', '/author-finder', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	// https://docs.tomba.io/api/finder#linkedin-finder
	if (operation === 'linkedinFinder') {
		const url = this.getNodeParameter('url', i) as string;
		const enrichMobile = this.getNodeParameter('enrichMobile', i, false) as boolean;
		const fullLinkedin = this.getNodeParameter('full', i, false) as boolean;
		const webhookUrlLinkedin = this.getNodeParameter('webhookUrl', i, '') as string;
		qs.url = url;
		if (enrichMobile) qs.enrich_mobile = enrichMobile;
		if (fullLinkedin) qs.full = fullLinkedin;
		if (webhookUrlLinkedin) qs.webhook_url = webhookUrlLinkedin;
		responseData = await tombaApiRequest.call(this, 'GET', '/linkedin', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	return responseData;
}

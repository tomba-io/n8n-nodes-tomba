import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	const qs: IDataObject = {};
	let responseData: IDataObject | IDataObject[] = {};

	// https://docs.tomba.io/api/phone#phone-finder
	if (operation === 'phoneFinder') {
		const searchType = this.getNodeParameter('phoneSearchType', i) as string;
		const full = this.getNodeParameter('full', i, false) as boolean;

		if (searchType === 'email') {
			const email = this.getNodeParameter('email', i) as string;
			qs.email = email;
		} else if (searchType === 'domain') {
			const domain = this.getNodeParameter('domain', i) as string;
			qs.domain = domain;
		} else if (searchType === 'linkedin') {
			const linkedin = this.getNodeParameter('linkedin', i) as string;
			qs.linkedin = linkedin;
		}

		if (full) qs.full = full;
		const webhookUrlPhone = this.getNodeParameter('webhookUrl', i, '') as string;
		if (webhookUrlPhone) qs.webhook_url = webhookUrlPhone;
		responseData = await tombaApiRequest.call(this, 'GET', '/phone-finder', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	// https://docs.tomba.io/api/phone#phone-validator
	if (operation === 'phoneValidator') {
		const phone = this.getNodeParameter('phone', i) as string;
		qs.phone = phone;

		const countryCode = this.getNodeParameter('countryCode', i, '') as string;
		if (countryCode) {
			qs.country_code = countryCode;
		}

		responseData = await tombaApiRequest.call(this, 'GET', '/phone-validator', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	return responseData;
}

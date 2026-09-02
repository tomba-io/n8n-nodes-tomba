import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest, tombaApiRequestAllItems } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	const qs: IDataObject = {};
	let responseData: IDataObject | IDataObject[] = {};

	// https://docs.tomba.io/api/finder#domain-search
	if (operation === 'domainSearch') {
		const returnAll = this.getNodeParameter('returnAll', i);
		const filters = this.getNodeParameter('filters', i);
		const domain = this.getNodeParameter('domain', i) as string;
		const company = this.getNodeParameter('company', i, '') as string;
		const onlyEmails = this.getNodeParameter('onlyEmails', i, false) as boolean;

		if (domain) qs.domain = domain;
		if (company) qs.company = company;
		if (filters.type) {
			qs.type = filters.type;
		}
		if (filters.department) {
			qs.department = filters.department;
		}
		if (filters.country) {
			qs.country = filters.country;
		}
		const enrichMobileDomain = this.getNodeParameter('enrichMobile', i, false) as boolean;
		if (enrichMobileDomain) qs.enrich_mobile = enrichMobileDomain;
		const webhookUrlDomain = this.getNodeParameter('webhookUrl', i, '') as string;
		if (webhookUrlDomain) qs.webhook_url = webhookUrlDomain;
		if (returnAll) {
			qs.limit = 100;
			responseData = await tombaApiRequestAllItems.call(
				this,
				'data',
				'GET',
				'/domain-search',
				{},
				qs,
			);
			// Safety limit to prevent excessive API usage
			if (Array.isArray(responseData) && responseData.length > 1000) {
				responseData = responseData.slice(0, 1000);
			}

			// Make sure that the company information is there only once and
			// the emails are combined underneath it.
			if (!onlyEmails) {
				let tempReturnData: IDataObject = {};

				for (let index = 0; index < responseData.length; index++) {
					if (index === 0) {
						tempReturnData = responseData[index];
						continue;
					}
					(tempReturnData.emails as IDataObject[]).push.apply(
						tempReturnData.emails,
						responseData[index].emails as IDataObject[],
					);
				}

				responseData = tempReturnData;
			}
		} else {
			const limit = this.getNodeParameter('limit', i);
			qs.limit = limit;
			responseData = await tombaApiRequest.call(this, 'GET', '/domain-search', {}, qs);
			responseData = responseData.data as IDataObject;
		}

		if (onlyEmails) {
			let tempReturnData: IDataObject[] = [];

			if (Array.isArray(responseData)) {
				for (const data of responseData) {
					tempReturnData.push.apply(tempReturnData, data.emails as IDataObject[]);
				}
			} else {
				tempReturnData = (responseData as IDataObject).emails as IDataObject[];
			}

			responseData = tempReturnData;
		}
	}

	// https://docs.tomba.io/api/domain#domain-status
	if (operation === 'DomainStatus') {
		const domain = this.getNodeParameter('domain', i) as string;
		qs.domain = domain;
		responseData = await tombaApiRequest.call(this, 'GET', '/domain-status/', {}, qs);
	}

	// https://docs.tomba.io/api/finder#location
	if (operation === 'location') {
		const domain = this.getNodeParameter('domain', i) as string;
		qs.domain = domain;
		responseData = await tombaApiRequest.call(this, 'GET', '/location', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	// https://docs.tomba.io/api/domain#similar
	if (operation === 'similar') {
		const domain = this.getNodeParameter('domain', i) as string;
		qs.domain = domain;
		responseData = await tombaApiRequest.call(this, 'GET', '/similar', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	// https://docs.tomba.io/api/domain#technology
	if (operation === 'technology') {
		const domain = this.getNodeParameter('domain', i) as string;
		qs.domain = domain;
		responseData = await tombaApiRequest.call(this, 'GET', '/technology', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	// https://docs.tomba.io/api/domain-suggestions#get-domain-suggestions
	if (operation === 'Autocomplete') {
		const query = this.getNodeParameter('query', i) as string;
		qs.query = query;
		responseData = await tombaApiRequest.call(this, 'GET', '/domain-suggestions', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	return responseData;
}

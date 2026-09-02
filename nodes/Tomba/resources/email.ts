import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	const qs: IDataObject = {};
	let responseData: IDataObject | IDataObject[] = {};

	// https://docs.tomba.io/api/finder#email-finder
	if (operation === 'emailFinder') {
		const domain = this.getNodeParameter('domain', i) as string;
		const company = this.getNodeParameter('company', i, '') as string;
		const fullName = this.getNodeParameter('fullName', i, '') as string;
		const firstname = this.getNodeParameter('firstname', i, '') as string;
		const lastname = this.getNodeParameter('lastname', i, '') as string;
		const enrichMobile = this.getNodeParameter('enrichMobile', i, false) as boolean;
		const webhookUrlFinder = this.getNodeParameter('webhookUrl', i, '') as string;
		if (domain) qs.domain = domain;
		if (company) qs.company = company;
		if (fullName) {
			qs.full_name = fullName;
		} else {
			if (firstname) qs.first_name = firstname;
			if (lastname) qs.last_name = lastname;
		}
		if (enrichMobile) qs.enrich_mobile = enrichMobile;
		if (webhookUrlFinder) qs.webhook_url = webhookUrlFinder;
		responseData = await tombaApiRequest.call(this, 'GET', '/email-finder', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	// https://docs.tomba.io/api/verifier#email-verifier
	if (operation === 'emailVerifier') {
		const email = this.getNodeParameter('email', i) as string;
		const enrichMobile = this.getNodeParameter('enrichMobile', i, false) as boolean;
		const webhookUrlVerifier = this.getNodeParameter('webhookUrl', i, '') as string;
		qs.email = email;
		if (enrichMobile) qs.enrich_mobile = enrichMobile;
		if (webhookUrlVerifier) qs.webhook_url = webhookUrlVerifier;
		responseData = await tombaApiRequest.call(this, 'GET', `/email-verifier`, {}, qs);
		responseData = responseData.data as IDataObject;
	}

	// https://docs.tomba.io/api/email#email-sources
	if (operation === 'emailSources') {
		const email = this.getNodeParameter('email', i) as string;
		qs.email = email;
		responseData = await tombaApiRequest.call(this, 'GET', `/email-sources`, {}, qs);
		responseData = responseData.data as IDataObject;
	}

	// https://docs.tomba.io/api/finder#email-count
	if (operation === 'EmailCount') {
		const domain = this.getNodeParameter('domain', i) as string;
		qs.domain = domain;
		responseData = await tombaApiRequest.call(this, 'GET', '/email-count/', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	// https://docs.tomba.io/api/finder#email-format
	if (operation === 'emailFormat') {
		const domain = this.getNodeParameter('domain', i) as string;
		qs.domain = domain;
		responseData = await tombaApiRequest.call(this, 'GET', '/email-format', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	// https://docs.tomba.io/api/finder#email-enrichment
	if (operation === 'emailEnrichment') {
		const email = this.getNodeParameter('email', i) as string;
		const enrichMobile = this.getNodeParameter('enrichMobile', i, false) as boolean;
		const webhookUrlEnrich = this.getNodeParameter('webhookUrl', i, '') as string;
		qs.email = email;
		if (enrichMobile) qs.enrich_mobile = enrichMobile;
		if (webhookUrlEnrich) qs.webhook_url = webhookUrlEnrich;
		responseData = await tombaApiRequest.call(this, 'GET', '/enrich', {}, qs);
		responseData = responseData.data as IDataObject;
	}

	return responseData;
}

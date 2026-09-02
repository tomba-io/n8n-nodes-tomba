import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { tombaApiRequest } from '../GenericFunctions';

export async function execute(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	let responseData: IDataObject | IDataObject[] = {};

	// https://api.tomba.io/v1/reveal/search
	if (operation === 'searchCompanies') {
		const page = this.getNodeParameter('page', i, 1) as number;
		const rawFilters = this.getNodeParameter('companyFilters', i, {}) as IDataObject;

		const FILTER_KEYS = [
			'company',
			'founded',
			'funding',
			'industry',
			'keywords',
			'location_city',
			'location_country',
			'location_state',
			'naics',
			'revenue',
			'sic',
			'similar',
			'size',
			'technologies',
			'type',
		];

		const splitValues = (raw: string): string[] =>
			raw
				.split(',')
				.map((v) => v.trim())
				.filter(Boolean)
				.slice(0, 50);

		const filters: IDataObject = {};
		for (const key of FILTER_KEYS) {
			const slot = (rawFilters[key] as IDataObject | undefined)?.val as
				| { include?: string; exclude?: string }
				| undefined;
			if (!slot) continue;
			const entry: { include?: string[]; exclude?: string[] } = {};
			if (slot.include?.trim()) entry.include = splitValues(slot.include);
			if (slot.exclude?.trim()) entry.exclude = splitValues(slot.exclude);
			if (entry.include || entry.exclude) filters[key] = entry;
		}

		const queryText = this.getNodeParameter('query', i, '') as string;
		const webhookUrlReveal = this.getNodeParameter('webhookUrl', i, '') as string;

		const body: IDataObject = { page };
		if (queryText) body.query = queryText;
		if (Object.keys(filters).length) body.filters = filters;
		if (webhookUrlReveal) body.webhook_url = webhookUrlReveal;

		responseData = await tombaApiRequest.call(this, 'POST', '/reveal/search', body, {});
	}

	return responseData;
}

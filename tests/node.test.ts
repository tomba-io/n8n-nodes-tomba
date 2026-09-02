import { Tomba } from '../nodes/Tomba/Tomba.node';

describe('Tomba Node', () => {
	const node = new Tomba();
	const desc = node.description;

	it('should have correct name', () => {
		expect(desc.name).toBe('tomba');
	});

	it('should have correct displayName', () => {
		expect(desc.displayName).toBe('Tomba');
	});

	it('should be usable as tool', () => {
		expect(desc.usableAsTool).toBe(true);
	});

	it('should have version 1', () => {
		expect(desc.version).toBe(1);
	});

	it('should have main input and output', () => {
		expect(desc.inputs).toEqual(['main']);
		expect(desc.outputs).toEqual(['main']);
	});

	describe('Authentication', () => {
		it('should support both OAuth2 and API Key credentials', () => {
			const credNames = desc.credentials?.map((c) => c.name) || [];
			expect(credNames).toContain('tombaOAuth2Api');
			expect(credNames).toContain('tombaApi');
		});

		it('should have authentication selector property', () => {
			const authProp = desc.properties.find((p) => p.name === 'authentication');
			expect(authProp).toBeDefined();
			expect(authProp?.type).toBe('options');
		});

		it('should have oAuth2 and apiKey options', () => {
			const authProp = desc.properties.find((p) => p.name === 'authentication');
			const values = (authProp?.options as Array<{ value: string }>)?.map((o) => o.value);
			expect(values).toContain('oAuth2');
			expect(values).toContain('apiKey');
		});

		it('should default to apiKey', () => {
			const authProp = desc.properties.find((p) => p.name === 'authentication');
			expect(authProp?.default).toBe('apiKey');
		});

		it('should show OAuth2 credentials when oAuth2 selected', () => {
			const oauthCred = desc.credentials?.find((c) => c.name === 'tombaOAuth2Api');
			expect(oauthCred?.displayOptions?.show?.authentication).toEqual(['oAuth2']);
		});

		it('should show API Key credentials when apiKey selected', () => {
			const apiCred = desc.credentials?.find((c) => c.name === 'tombaApi');
			expect(apiCred?.displayOptions?.show?.authentication).toEqual(['apiKey']);
		});
	});

	describe('Resources', () => {
		it('should have resource property', () => {
			const resource = desc.properties.find((p) => p.name === 'resource');
			expect(resource).toBeDefined();
			expect(resource?.type).toBe('options');
		});

		it('should have expected resources', () => {
			const resource = desc.properties.find((p) => p.name === 'resource');
			const values = (resource?.options as Array<{ value: string }>)?.map((o) => o.value);
			expect(values).toContain('domain');
			expect(values).toContain('email');
			expect(values).toContain('finder');
			expect(values).toContain('phone');
			expect(values).toContain('company');
			expect(values).toContain('leads');
			expect(values).toContain('keys');
			expect(values).toContain('account');
		});

		it('should have at least 10 resources', () => {
			const resource = desc.properties.find((p) => p.name === 'resource');
			expect((resource?.options as Array<unknown>)?.length).toBeGreaterThanOrEqual(10);
		});
	});

	describe('Icons', () => {
		it('should have light and dark icons', () => {
			expect(desc.icon).toHaveProperty('light');
			expect(desc.icon).toHaveProperty('dark');
		});
	});
});

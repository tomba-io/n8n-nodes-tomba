import { TombaApi } from '../credentials/TombaApi.credentials';
import { TombaOAuth2Api } from '../credentials/TombaOAuth2Api.credentials';

describe('TombaApi Credentials', () => {
	const cred = new TombaApi();

	it('should have correct name', () => {
		expect(cred.name).toBe('tombaApi');
	});

	it('should have correct displayName', () => {
		expect(cred.displayName).toBe('Tomba API');
	});

	it('should have apiKey and secretKey properties', () => {
		const names = cred.properties.map((p) => p.name);
		expect(names).toContain('apiKey');
		expect(names).toContain('secretKey');
	});

	it('should have password type for apiKey', () => {
		const apiKey = cred.properties.find((p) => p.name === 'apiKey');
		expect(apiKey?.typeOptions?.password).toBe(true);
	});

	it('should have password type for secretKey', () => {
		const secret = cred.properties.find((p) => p.name === 'secretKey');
		expect(secret?.typeOptions?.password).toBe(true);
	});

	it('should authenticate via X-Tomba headers', () => {
		expect(cred.authenticate).toEqual({
			type: 'generic',
			properties: {
				headers: {
					'X-Tomba-Key': '={{$credentials.apiKey}}',
					'X-Tomba-Secret': '={{$credentials.secretKey}}',
				},
			},
		});
	});

	it('should test with GET /me', () => {
		expect(cred.test?.request?.url).toBe('/me');
		expect(cred.test?.request?.method).toBe('GET');
		expect(cred.test?.request?.baseURL).toBe('https://api.tomba.io/v1');
	});

	it('should have icon', () => {
		expect(cred.icon).toBeDefined();
	});
});

describe('TombaOAuth2Api Credentials', () => {
	const cred = new TombaOAuth2Api();

	it('should have correct name with OAuth2', () => {
		expect(cred.name).toBe('tombaOAuth2Api');
		expect(cred.name).toContain('OAuth2');
	});

	it('should extend oAuth2Api', () => {
		expect(cred.extends).toEqual(['oAuth2Api']);
	});

	it('should have correct displayName', () => {
		expect(cred.displayName).toBe('Tomba OAuth2 API');
	});

	it('should have authorization URL', () => {
		const authUrl = cred.properties.find((p) => p.name === 'authUrl');
		expect(authUrl?.default).toBe('https://app.tomba.io/oauth/authorize');
	});

	it('should have access token URL', () => {
		const tokenUrl = cred.properties.find((p) => p.name === 'accessTokenUrl');
		expect(tokenUrl?.default).toBe('https://api.tomba.io/v1/oauth/token');
	});

	it('should have correct scopes', () => {
		const scope = cred.properties.find((p) => p.name === 'scope');
		expect(scope?.default).toBe('read search verify enrich leads account');
	});

	it('should use S256 PKCE', () => {
		const params = cred.properties.find((p) => p.name === 'authQueryParameters');
		expect(params?.default).toContain('S256');
	});

	it('should use body authentication', () => {
		const auth = cred.properties.find((p) => p.name === 'authentication');
		expect(auth?.default).toBe('body');
	});

	it('should use authorization code grant', () => {
		const grant = cred.properties.find((p) => p.name === 'grantType');
		expect(grant?.default).toBe('authorizationCode');
	});

	it('should have icon', () => {
		expect(cred.icon).toBeDefined();
	});
});

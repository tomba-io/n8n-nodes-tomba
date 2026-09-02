/**
 * Tests for GenericFunctions.ts
 * Since the functions use `this` context from n8n, we mock the execution context.
 */

import { tombaApiRequest } from '../nodes/Tomba/GenericFunctions';

function createMockContext(overrides: Record<string, unknown> = {}) {
	return {
		getNodeParameter: jest.fn().mockReturnValue('apiKey'),
		getCredentials: jest.fn().mockResolvedValue({
			apiKey: 'ta_key',
			secretKey: 'ts_secret',
		}),
		getNode: jest.fn().mockReturnValue({ name: 'Tomba' }),
		helpers: {
			httpRequest: jest.fn().mockResolvedValue({ data: {} }),
		},
		...overrides,
	};
}

describe('GenericFunctions', () => {
	describe('tombaApiRequest', () => {
		it('should use API key headers when authentication is apiKey', async () => {
			const ctx = createMockContext({
				getCredentials: jest.fn().mockResolvedValue({
					apiKey: 'ta_test123',
					secretKey: 'ts_test456',
				}),
			});

			await tombaApiRequest.call(ctx as never, 'GET', '/me');

			expect(ctx.getCredentials).toHaveBeenCalledWith('tombaApi');
			const httpCall = ctx.helpers.httpRequest.mock.calls[0][0];
			expect(httpCall.headers['X-Tomba-Key']).toBe('ta_test123');
			expect(httpCall.headers['X-Tomba-Secret']).toBe('ts_test456');
			expect(httpCall.headers['Authorization']).toBeUndefined();
		});

		it('should use Bearer token when authentication is oAuth2', async () => {
			const ctx = createMockContext({
				getNodeParameter: jest.fn().mockReturnValue('oAuth2'),
				getCredentials: jest.fn().mockResolvedValue({
					oauthTokenData: { access_token: 'jwt.token.here' },
				}),
			});

			await tombaApiRequest.call(ctx as never, 'GET', '/me');

			expect(ctx.getCredentials).toHaveBeenCalledWith('tombaOAuth2Api');
			const httpCall = ctx.helpers.httpRequest.mock.calls[0][0];
			expect(httpCall.headers['Authorization']).toBe('Bearer jwt.token.here');
			expect(httpCall.headers['X-Tomba-Key']).toBeUndefined();
			expect(httpCall.headers['X-Tomba-Secret']).toBeUndefined();
		});

		it('should build correct URL with resource path', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/domain-search');

			const httpCall = ctx.helpers.httpRequest.mock.calls[0][0];
			expect(httpCall.url).toBe('https://api.tomba.io/v1/domain-search');
			expect(httpCall.method).toBe('GET');
		});

		it('should use custom URI when provided', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/me', {}, {}, 'https://custom.api.com/endpoint');

			const httpCall = ctx.helpers.httpRequest.mock.calls[0][0];
			expect(httpCall.url).toBe('https://custom.api.com/endpoint');
		});

		it('should pass query string parameters', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/domain-search', {}, { domain: 'tomba.io', limit: 10 });

			const httpCall = ctx.helpers.httpRequest.mock.calls[0][0];
			expect(httpCall.qs).toEqual({ domain: 'tomba.io', limit: 10 });
		});

		it('should remove empty body', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/me', {});

			const httpCall = ctx.helpers.httpRequest.mock.calls[0][0];
			expect(httpCall.body).toBeUndefined();
		});

		it('should keep non-empty body', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'POST', '/reveal/search', { query: 'software' });

			const httpCall = ctx.helpers.httpRequest.mock.calls[0][0];
			expect(httpCall.body).toEqual({ query: 'software' });
		});

		it('should set json: true', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/me');

			const httpCall = ctx.helpers.httpRequest.mock.calls[0][0];
			expect(httpCall.json).toBe(true);
		});

		it('should throw when API key credentials missing', async () => {
			const ctx = createMockContext({
				getCredentials: jest.fn().mockResolvedValue(undefined),
			});

			await expect(tombaApiRequest.call(ctx as never, 'GET', '/me')).rejects.toThrow(
				'No API credentials returned!',
			);
		});

		it('should throw when OAuth2 credentials missing', async () => {
			const ctx = createMockContext({
				getNodeParameter: jest.fn().mockReturnValue('oAuth2'),
				getCredentials: jest.fn().mockResolvedValue(undefined),
			});

			await expect(tombaApiRequest.call(ctx as never, 'GET', '/me')).rejects.toThrow(
				'No OAuth2 credentials returned!',
			);
		});

		it('should retry on 429 status', async () => {
			const ctx = createMockContext({
				helpers: {
					httpRequest: jest.fn()
						.mockRejectedValueOnce({ statusCode: 429 })
						.mockResolvedValueOnce({ data: 'ok' }),
				},
			});

			const result = await tombaApiRequest.call(ctx as never, 'GET', '/me');

			expect(result).toEqual({ data: 'ok' });
			expect(ctx.helpers.httpRequest).toHaveBeenCalledTimes(2);
		});

		it('should retry on 500 status', async () => {
			const ctx = createMockContext({
				helpers: {
					httpRequest: jest.fn()
						.mockRejectedValueOnce({ statusCode: 500 })
						.mockResolvedValueOnce({ data: 'ok' }),
				},
			});

			const result = await tombaApiRequest.call(ctx as never, 'GET', '/me');

			expect(result).toEqual({ data: 'ok' });
		});

		it('should not retry on 400 status', async () => {
			const ctx = createMockContext({
				helpers: {
					httpRequest: jest.fn().mockRejectedValue({ statusCode: 400, message: 'Bad Request' }),
				},
			});

			await expect(tombaApiRequest.call(ctx as never, 'GET', '/me')).rejects.toBeDefined();
			expect(ctx.helpers.httpRequest).toHaveBeenCalledTimes(1);
		});
	});

	describe('tombaApiRequestAllItems', () => {
		it('should handle missing meta gracefully', async () => {
			const { tombaApiRequestAllItems } = await import('../nodes/Tomba/GenericFunctions');

			const ctx = createMockContext({
				helpers: {
					httpRequest: jest.fn().mockResolvedValue({ items: [{ id: 1 }] }),
				},
			});

			const result = await tombaApiRequestAllItems.call(ctx as never, 'items', 'GET', '/test');

			expect(result).toHaveLength(1);
		});

		it('should handle null propertyName gracefully', async () => {
			const { tombaApiRequestAllItems } = await import('../nodes/Tomba/GenericFunctions');

			const ctx = createMockContext({
				helpers: {
					httpRequest: jest.fn().mockResolvedValue({ data: null }),
				},
			});

			const result = await tombaApiRequestAllItems.call(ctx as never, 'missing', 'GET', '/test');

			expect(result).toHaveLength(0);
		});
	});
});

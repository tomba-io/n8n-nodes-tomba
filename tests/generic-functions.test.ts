/**
 * Tests for GenericFunctions.ts
 * Since the functions use `this` context from n8n, we mock the execution context.
 */

import { tombaApiRequest } from '../nodes/Tomba/GenericFunctions';

function createMockContext(overrides: Record<string, unknown> = {}) {
	const mockHttpRequestWithAuth = jest.fn().mockResolvedValue({ data: {} });
	return {
		getNodeParameter: jest.fn().mockReturnValue('apiKey'),
		getNode: jest.fn().mockReturnValue({ name: 'Tomba' }),
		helpers: {
			httpRequestWithAuthentication: mockHttpRequestWithAuth,
		},
		...overrides,
	};
}

describe('GenericFunctions', () => {
	describe('tombaApiRequest', () => {
		it('should use tombaApi credential when authentication is apiKey', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/me');

			expect(ctx.helpers.httpRequestWithAuthentication).toHaveBeenCalledWith(
				'tombaApi',
				expect.objectContaining({ url: 'https://api.tomba.io/v1/me' }),
			);
		});

		it('should use tombaOAuth2Api credential when authentication is oAuth2', async () => {
			const ctx = createMockContext({
				getNodeParameter: jest.fn().mockReturnValue('oAuth2'),
			});

			await tombaApiRequest.call(ctx as never, 'GET', '/me');

			expect(ctx.helpers.httpRequestWithAuthentication).toHaveBeenCalledWith(
				'tombaOAuth2Api',
				expect.objectContaining({ url: 'https://api.tomba.io/v1/me' }),
			);
		});

		it('should build correct URL with resource path', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/domain-search');

			const call = ctx.helpers.httpRequestWithAuthentication.mock.calls[0];
			expect(call[1].url).toBe('https://api.tomba.io/v1/domain-search');
			expect(call[1].method).toBe('GET');
		});

		it('should use custom URI when provided', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/me', {}, {}, 'https://custom.api.com/endpoint');

			const call = ctx.helpers.httpRequestWithAuthentication.mock.calls[0];
			expect(call[1].url).toBe('https://custom.api.com/endpoint');
		});

		it('should pass query string parameters', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/domain-search', {}, { domain: 'tomba.io', limit: 10 });

			const call = ctx.helpers.httpRequestWithAuthentication.mock.calls[0];
			expect(call[1].qs).toEqual({ domain: 'tomba.io', limit: 10 });
		});

		it('should remove empty body', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/me', {});

			const call = ctx.helpers.httpRequestWithAuthentication.mock.calls[0];
			expect(call[1].body).toBeUndefined();
		});

		it('should keep non-empty body', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'POST', '/reveal/search', { query: 'software' });

			const call = ctx.helpers.httpRequestWithAuthentication.mock.calls[0];
			expect(call[1].body).toEqual({ query: 'software' });
		});

		it('should set json: true and timeout: 120000', async () => {
			const ctx = createMockContext();

			await tombaApiRequest.call(ctx as never, 'GET', '/me');

			const call = ctx.helpers.httpRequestWithAuthentication.mock.calls[0];
			expect(call[1].json).toBe(true);
			expect(call[1].timeout).toBe(120000);
		});

		it('should retry on 429 status', async () => {
			const mockFn = jest.fn()
				.mockRejectedValueOnce({ statusCode: 429 })
				.mockResolvedValueOnce({ data: 'ok' });

			const ctx = createMockContext({
				helpers: { httpRequestWithAuthentication: mockFn },
			});

			const result = await tombaApiRequest.call(ctx as never, 'GET', '/me');

			expect(result).toEqual({ data: 'ok' });
			expect(mockFn).toHaveBeenCalledTimes(2);
		});

		it('should retry on 500 status', async () => {
			const mockFn = jest.fn()
				.mockRejectedValueOnce({ statusCode: 500 })
				.mockResolvedValueOnce({ data: 'ok' });

			const ctx = createMockContext({
				helpers: { httpRequestWithAuthentication: mockFn },
			});

			const result = await tombaApiRequest.call(ctx as never, 'GET', '/me');

			expect(result).toEqual({ data: 'ok' });
		});

		it('should not retry on 400 status', async () => {
			const mockFn = jest.fn().mockRejectedValue({ statusCode: 400, message: 'Bad Request' });

			const ctx = createMockContext({
				helpers: { httpRequestWithAuthentication: mockFn },
			});

			await expect(tombaApiRequest.call(ctx as never, 'GET', '/me')).rejects.toBeDefined();
			expect(mockFn).toHaveBeenCalledTimes(1);
		});
	});

	describe('tombaApiRequestAllItems', () => {
		it('should handle missing meta gracefully', async () => {
			const { tombaApiRequestAllItems } = await import('../nodes/Tomba/GenericFunctions');

			const ctx = createMockContext({
				helpers: {
					httpRequestWithAuthentication: jest.fn().mockResolvedValue({ items: [{ id: 1 }] }),
				},
			});

			const result = await tombaApiRequestAllItems.call(ctx as never, 'items', 'GET', '/test');

			expect(result).toHaveLength(1);
		});

		it('should handle null propertyName gracefully', async () => {
			const { tombaApiRequestAllItems } = await import('../nodes/Tomba/GenericFunctions');

			const ctx = createMockContext({
				helpers: {
					httpRequestWithAuthentication: jest.fn().mockResolvedValue({ data: null }),
				},
			});

			const result = await tombaApiRequestAllItems.call(ctx as never, 'missing', 'GET', '/test');

			expect(result).toHaveLength(0);
		});
	});
});

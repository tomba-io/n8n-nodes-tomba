/** @type {import('jest').Config} */
module.exports = {
	preset: 'ts-jest',
	testEnvironment: 'node',
	testMatch: ['**/tests/**/*.test.ts'],
	collectCoverage: true,
	coverageDirectory: 'coverage',
	coverageReporters: ['text', 'lcov'],
	coveragePathIgnorePatterns: ['/node_modules/', '/dist/', '/coverage/'],
	transform: {
		'^.+\\.ts$': ['ts-jest', { diagnostics: { ignoreCodes: [151002] } }],
	},
};

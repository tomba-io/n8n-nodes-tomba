# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [1.1.0] - 2026-08-01

### Added
- OAuth 2.0 authentication support (`TombaOAuth2Api` credential)
- Authentication selector (OAuth2 / API Key) in node settings
- Retry with exponential backoff on 429/5xx responses
- Safety limit (1000) for `returnAll` in domain search
- Jest unit tests (43+ tests with coverage reporting)
- 13 resources: Domain, Email, Finder, Phone, Company, Leads, Lead Lists, Lead Attributes, Keys, Account, Flag, Enrichment, Custom API Call
- API Key + Secret authentication
- Pagination support for domain search and leads
- Webhook URL support for async operations

### Fixed
- JSON.parse crash in Custom API Call with invalid body
- Null check in pagination when API returns no meta
- Error property access (`error.errors` → `error.message`)

### Changed
- TypeScript config updated for TS 5.9 (`module: "node16"`)
- Config file renamed from `.email.json` to `.tomba.json`

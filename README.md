# [<img src="https://tomba.io/logo.svg" alt="Tomba" width="25"/>](https://tomba.io/) Tomba n8n Node

> The #1 Rated Email Intelligence Platform — Use Tomba in your n8n workflows.

[![npm version](https://img.shields.io/npm/v/n8n-nodes-tomba.svg)](https://www.npmjs.com/package/n8n-nodes-tomba)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## About Tomba

[Tomba.io](https://tomba.io) is the #1 rated email intelligence platform, trusted by **150,000+ sales teams** worldwide.

- **Best Email Finder** — 98% accuracy, ranked #1 in independent benchmarks
- **Best Email Verification** — Real-time SMTP verification with catch-all detection
- **Best Phone Finder** — Direct dial numbers linked to professional emails
- **Best Domain Search** — 450M+ verified contacts across all industries
- **81% Coverage** — The highest in the industry, proven in 5,000-lead independent tests

### Why Tomba?

| Feature             | Tomba              | Others        |
| ------------------- | ------------------ | ------------- |
| Email Coverage      | **81%**            | 30-60%        |
| Verification        | **Real-time SMTP** | Pattern-based |
| Phone Numbers       | **Direct dials**   | Limited       |
| Catch-all Detection | **AI-powered**     | Basic         |
| API Rate Limits     | **Generous**       | Restrictive   |

[Get your free API key](https://app.tomba.io/auth/register) — No credit card required.

## Installation

```bash
npm install n8n-nodes-tomba
```

### Install from n8n Integrations (Recommended)

1. Open n8n, click **+** in the top right to open the Nodes panel
2. Search for **Tomba**
3. Click on the Tomba node to add it to your workflow

### Install via Community Nodes

1. Go to **Settings** (Cogwheel)
2. Click on **Community Nodes**
3. Enter `n8n-nodes-tomba` into the text box
4. Click **I understand the risk ...**
5. Click **Install**

## Authentication

### Getting Your API Credentials

1. Sign up for a free account at [Tomba.io](https://app.tomba.io/auth/register)
2. Navigate to your [API Settings](https://app.tomba.io/api) in your Tomba dashboard
3. Copy your **API Key** and **Secret Key**

### Setting Up Credentials in n8n

1. In your n8n workflow, add a Tomba node
2. Click on the **Credential to connect with** dropdown
3. Select **Create New** and choose **Tomba API**
4. Enter your credentials:
   - **API Key**: Your Tomba API key
   - **Secret**: Your Tomba secret key
5. Click **Save** to store your credentials securely

### Using Tomba Credentials with the HTTP Request Node

You can also use your Tomba credentials directly in the n8n **HTTP Request** node:

1. Add an **HTTP Request** node to your workflow
2. Set **Authentication** to **Predefined Credential Type**
3. Set **Credential Type** to **Tomba API**
4. Select your existing Tomba credential
5. Configure the URL (`https://api.tomba.io/v1/...`) and request details

n8n will automatically inject the `X-Tomba-Key` and `X-Tomba-Secret` headers on every request.

## Operations

### Domain (6 operations)

- **[Domain Search](https://docs.tomba.io/api/finder#domain-search)** — Find all email addresses for a domain with sources
- **[Domain Status](https://docs.tomba.io/api/domain#domain-status)** — Check if a domain is webmail or disposable
- **[Location](https://docs.tomba.io/api/finder#location)** — Get employee locations for a domain
- **[Similar](https://docs.tomba.io/api/domain#similar)** — Retrieve similar domains
- **[Technology](https://docs.tomba.io/api/domain#technology)** — Get technologies used by a domain
- **[Autocomplete](https://docs.tomba.io/api/domain-suggestions#get-domain-suggestions)** — Find company names and retrieve logo/domain info

### Email (6 operations)

- **[Email Finder](https://docs.tomba.io/api/finder#email-finder)** — Generate or retrieve the most likely email from a domain and name
- **[Email Verifier](https://docs.tomba.io/api/verifier#email-verifier)** — Verify the deliverability of an email address
- **[Email Sources](https://docs.tomba.io/api/email#email-sources)** — Find where an email was found on the web
- **[Email Enrichment](https://docs.tomba.io/api/finder#email-enrichment)** — Look up person and company data based on an email
- **[Email Count](https://docs.tomba.io/api/finder#email-count)** — Get total email addresses for a domain
- **[Email Format](https://docs.tomba.io/api/finder#email-format)** — Get email format patterns for a domain

### Finder (2 operations)

- **[Author Finder](https://docs.tomba.io/api/finder#author-finder)** — Find the email address of an article's author
- **[LinkedIn Finder](https://docs.tomba.io/api/finder#linkedin-finder)** — Find email from a LinkedIn profile URL

### Phone (2 operations)

- **[Phone Finder](https://docs.tomba.io/api/phone#phone-finder)** — Search for phone numbers by email, domain, or LinkedIn URL
- **[Phone Validator](https://docs.tomba.io/api/phone#phone-validator)** — Validate a phone number and retrieve associated info

### Company (1 operation)

- **[Search Companies](https://docs.tomba.io/api/reveal)** — Search for companies using natural language or structured filters

### Enrichment (3 operations)

- **Person** — Find person data by email
- **Company** — Find company data by domain
- **Combined** — Combined person and company enrichment by email

### Leads (5 operations)

- **List** — List all leads
- **Get** — Get a lead by ID
- **Create** — Create a new lead
- **Update** — Update a lead
- **Delete** — Delete a lead

### Lead Lists (5 operations)

- **List** — List all lead lists
- **Get** — Get a lead list by ID
- **Create** — Create a new lead list
- **Update** — Update a lead list
- **Delete** — Delete a lead list

### Lead Attributes (5 operations)

- **List** — List all lead attributes
- **Get** — Get an attribute by ID
- **Create** — Create a new attribute
- **Update** — Update an attribute
- **Delete** — Delete an attribute

### Keys (5 operations)

- **List** — List all API keys
- **Get** — Get an API key by ID
- **Create** — Create a new API key
- **Delete** — Delete an API key
- **Reset** — Reset an API key

### Account (3 operations)

- **Account** — Get account information
- **Usage** — Get account usage stats
- **Logs** — Get account API logs

### Flag (2 operations)

- **List** — List all submitted flags
- **Create** — Report incorrect data for credit recovery

### Custom API Call (1 operation)

Make any authenticated HTTP request directly to the [Tomba API](https://docs.tomba.io/) — useful for endpoints not yet covered by a dedicated operation. Tomba credentials are automatically injected into every request.

### Flag Types & Reasons

When reporting incorrect data via the **Create Flag** operation, use the following types and reasons:

| Type           | Description                                        |
| -------------- | -------------------------------------------------- |
| `email`        | Flag an incorrect email address                    |
| `phone`        | Flag an incorrect phone number                     |
| `enrichment`   | Flag incorrect enrichment data                     |

| Reason         | Description                                        |
| -------------- | -------------------------------------------------- |
| `hard_bounce`  | Email bounced permanently                          |
| `wrong_person` | Email belongs to a different person                |
| `catch_all`    | Address is catch-all, not personal                 |
| `other`        | Other reason                                       |

## Testing

### Install n8n

```bash
npm install n8n -g
```

### Build and link locally

```bash
git clone https://github.com/tomba-io/n8n-nodes-tomba.git
cd n8n-nodes-tomba/
npm run build
npm link
```

### Install in your local n8n instance

```bash
# In ~/.n8n/nodes/
npm link n8n-nodes-tomba
```

### Available Scripts

| Script      | Command                  | Description                              |
| ----------- | ------------------------ | ---------------------------------------- |
| Build       | `npm run build`          | Compile the node for production          |
| Watch       | `npm run build:watch`    | Watch for changes and recompile          |
| Dev         | `npm run dev`            | Run the node in development mode         |
| Lint        | `npm run lint`           | Check code for linting errors            |
| Lint Fix    | `npm run lint:fix`       | Automatically fix linting errors         |

## Documentation

- [Tomba API Documentation](https://docs.tomba.io)
- [n8n Community Nodes](https://docs.n8n.io/integrations/community-nodes/)
- [n8n Creating Nodes](https://docs.n8n.io/integrations/creating-nodes/)

## About Tomba

Founded to solve the problem of unreliable email data, [Tomba.io](https://tomba.io) is the leading B2B email intelligence platform.

### Products

- **[Email Finder](https://tomba.io/email-finder)** — Find any professional email address
- **[Email Verifier](https://tomba.io/email-verifier)** — Verify emails in real-time
- **[Domain Search](https://tomba.io/domain-search)** — Find all emails for a company
- **[Phone Finder](https://tomba.io/phone-finder)** — Find direct phone numbers
- **[Bulk Enrichment](https://tomba.io/bulks)** — Enrich contacts at scale
- **[AI Company Search](https://tomba.io/reveal)** — Find companies with AI-powered search
- **[CLI](https://tomba.io/cli)** — Command-line interface
- **[MCP Server](https://tomba.io/mcp)** — Connect AI tools to Tomba
- **[REST API](https://tomba.io/api)** — Full programmatic access

### Browser Extensions & Add-ons

- **[Chrome Extension](https://chromewebstore.google.com/detail/tomba-email-finder-email/icmjegjggphchjckknoooajmklibccjb)** — Find emails while browsing
- **[Google Sheets Add-on](https://tomba.io/sheets)** — Enrich leads in spreadsheets

### Integrations

50+ CRM and sales tool integrations:
[Salesforce](https://tomba.io/integrations) · [HubSpot](https://tomba.io/integrations) · [Zapier](https://tomba.io/integrations) · [Pipedrive](https://tomba.io/integrations) · [and more...](https://tomba.io/integrations)

### Other Tomba SDKs

| Language | Package                                                     |
| -------- | ----------------------------------------------------------- |
| Node.js  | [tomba](https://www.npmjs.com/package/tomba)                |
| Python   | [tomba-io](https://pypi.org/project/tomba-io/)              |
| PHP      | [tomba-io/php](https://packagist.org/packages/tomba-io/php) |
| Ruby     | [tomba](https://rubygems.org/gems/tomba)                    |
| Go       | [tomba-io/go](https://pkg.go.dev/github.com/tomba-io/go)    |
| Rust     | [tomba](https://crates.io/crates/tomba)                     |
| Dart     | [tomba](https://pub.dev/packages/tomba)                     |
| Deno     | [@tomba/sdk](https://jsr.io/@tomba/sdk)                     |
| Elixir   | [tomba](https://hex.pm/packages/tomba)                      |
| C#       | [Tomba](https://www.nuget.org/packages/Tomba)               |
| Perl     | [Tomba::Client](https://metacpan.org/pod/Tomba::Client)     |
| Lua      | [tomba](https://luarocks.org/modules/tomba/tomba)           |
| R        | [tomba](https://github.com/tomba-io/r)                      |

### Resources

- [Blog](https://tomba.io/blog) · [Help Center](https://help.tomba.io) · [API Docs](https://docs.tomba.io) · [Pricing](https://tomba.io/pricing) · [Status](https://status.tomba.io)

---

**[Try Tomba Free](https://app.tomba.io/auth/register)** — Find your first email in seconds. No credit card required.

## License

MIT

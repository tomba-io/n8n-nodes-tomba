import type { ICredentialType, INodeProperties, Icon } from 'n8n-workflow';

export class TombaOAuth2Api implements ICredentialType {
	name = 'tombaOAuth2Api';
	extends = ['oAuth2Api'];
	displayName = 'Tomba OAuth2 API';
	icon: Icon = { light: 'file:../icons/tomba.svg', dark: 'file:../icons/tomba.dark.svg' };
	documentationUrl = 'https://docs.tomba.io/integrations/n8n';
	properties: INodeProperties[] = [
		{
			displayName: 'Client ID',
			name: 'clientId',
			type: 'hidden',
			default: 'n8n',
		},
		{
			displayName: 'Client Secret',
			name: 'clientSecret',
			type: 'hidden',
			default: '63c8f16298f3f8fb4db61e486899d235b4442b8cffd7bf2cc4a4b0e8db3d811b',
			typeOptions: { password: true },
		},
		{
			displayName: 'Grant Type',
			name: 'grantType',
			type: 'hidden',
			default: 'authorizationCode',
		},
		{
			displayName: 'Authorization URL',
			name: 'authUrl',
			type: 'hidden',
			default: 'https://app.tomba.io/oauth/authorize',
		},
		{
			displayName: 'Access Token URL',
			name: 'accessTokenUrl',
			type: 'hidden',
			default: 'https://api.tomba.io/v1/oauth/token',
		},
		{
			displayName: 'Scope',
			name: 'scope',
			type: 'hidden',
			default: 'read search verify enrich leads account',
		},
		{
			displayName: 'Auth URI Query Parameters',
			name: 'authQueryParameters',
			type: 'hidden',
			default: 'code_challenge_method=S256',
		},
		{
			displayName: 'Authentication',
			name: 'authentication',
			type: 'hidden',
			default: 'body',
		},
	];
}

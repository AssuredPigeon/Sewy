import { isLegalDraftsEnabled, resolveSiteUrl } from './env.mjs';

export const DISCORD_APP_ID = '1586113752711962767';

export const DISCORD_INVITE_URL =
  'https://discord.com/oauth2/authorize?client_id=1586113752711962767&scope=bot%20applications.commands&permissions=3230720&integration_type=0';

export const GITHUB_BOT_URL = 'https://github.com/AssuredPigeon/musicbot';
export const GITHUB_WEB_URL = 'https://github.com/AssuredPigeon/Sewy';

export const SITE_URL = resolveSiteUrl();
export const SHOW_LEGAL_DRAFTS = isLegalDraftsEnabled();
export const SITE_NAME = 'Sewy';
export const BOT_VERSION = '0.2.0-beta.1';
export const BOT_RELEASE_STAGE = 'Gate 0A Beta';

import { isLegalDraftsEnabled, resolveSiteUrl } from './env.mjs';

export const DISCORD_APP_ID = '1586113752711962767';

export const DISCORD_INVITE_URL =
  'https://discord.com/oauth2/authorize?client_id=1586113752711962767&scope=bot%20applications.commands&permissions=3230720&integration_type=0';

export const DISCORD_COMMUNITY_URL = 'https://discord.gg/734c3vSQrq';

export const SITE_URL = resolveSiteUrl();
export const SHOW_LEGAL_DRAFTS = isLegalDraftsEnabled();
export const SITE_NAME = 'Sewy';
export const BOT_VERSION = '0.2.0-beta.1';

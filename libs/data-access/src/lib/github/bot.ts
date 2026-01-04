/**
 * GitHub Bot Configuration
 */

export const GITHUB_BOT_CONFIG = {
  token: process.env.GITHUB_BOT_TOKEN,
  org: process.env.GITHUB_ORG,
  templateRepo: process.env.GITHUB_TEMPLATE_REPO || 'parish-template',
};

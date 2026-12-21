// The few facts the AI copies of the site (scripts/ai-export.mjs) and the MCP connector (functions/mcp.js) state
// themselves. Everything else comes from the articles. connector/connector.test.mjs checks them against the
// contact article, so a changed phone number or opening time cannot go out of step unnoticed.
export const SITE = 'https://support.movetrics.com';

export const CONTACT = {
  email: 'support@movetrics.com',
  phone: '+49 15678 616 529',
  whatsapp: 'https://wa.me/4915678616529',
  opens: 8, // German time, every day
  closes: 18,
};

export const INTENDED_USE =
  'Movetrics systems measure forces and moments, calculate metrics and display them, for sport, research, education, and practitioner-led training and rehabilitation. They are not medical devices. They do not diagnose, treat, monitor or predict any disease or condition, and their results do not replace professional judgement.';

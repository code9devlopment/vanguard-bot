function getConfig() {
  return {
    LINKS_URL: process.env.LINKS_URL || 'https://links.yourdomain.gg',
    DOCS_URL: process.env.DOCS_URL || 'https://docs.yourdomain.gg',
    STATUS_URL: process.env.STATUS_URL || 'https://status.yourdomain.gg',
    REPORT_URL: process.env.REPORT_URL || 'https://yourdomain.gg/forms/report.html',
    APPEAL_URL: process.env.APPEAL_URL || 'https://yourdomain.gg/forms/appeal.html',
    TRANSPARENCY_URL: process.env.TRANSPARENCY_URL || 'https://yourdomain.gg/public/cases.php',
    AUDIT_API_URL: process.env.AUDIT_API_URL || 'https://yourdomain.gg/api/audit.php',
  };
}
module.exports = { getConfig };

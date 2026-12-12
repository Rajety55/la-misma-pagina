'use strict';

// Fragment data stays in the invitation when the browser requests the page.
function invitation(credit, token, base) {
  const url = new URL('review.html', base);
  url.hash = new URLSearchParams({ name: credit.name, role: credit.role, token }).toString();
  return url.href;
}

function approvalCode(token) {
  return 'LMP-' + token;
}

function acceptsApproval(credit, code) {
  return Boolean(credit.token) && approvalCode(credit.token) === code.trim();
}

function newToken() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
}

if (typeof module !== 'undefined') module.exports = { invitation, approvalCode, acceptsApproval };

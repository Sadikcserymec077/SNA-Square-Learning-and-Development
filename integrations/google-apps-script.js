/**
 * SNA Square Learning & Development — Google Apps Script Webhook
 *
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file and configure TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID
 *    and/or SLACK_WEBHOOK_URL below.
 * 3. Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).
 * 4. Copy the Web App URL into src/data/siteData.js (INQUIRY_ENDPOINT_URL)
 *    OR into public/api/inquiry.php if relaying through Hostinger.
 */

const SHEET_NAME = 'Inquiries';

// Email address that receives an instant copy of every submitted inquiry
const NOTIFICATION_EMAIL = 'mohammedsadiq4850@gmail.com';

// Optional: Instant Telegram alert (leave blank to skip)
const TELEGRAM_BOT_TOKEN = '';
const TELEGRAM_CHAT_ID = '';

// Optional: Instant Slack alert (leave blank to skip)
const SLACK_WEBHOOK_URL = '';

const HEADERS = [
  'Timestamp',
  'Source',
  'Role',
  'Name',
  'Phone',
  'Email',
  'College',
  'Branch / Year',
  'Designation',
  'Student Count',
  'Message',
  'WhatsApp Follow-up',
  'Status',
];

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: 'SNA Square L&D Inquiry Webhook' })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const timestamp = Utilities.formatDate(
      new Date(),
      'Asia/Kolkata',
      'yyyy-MM-dd HH:mm:ss'
    );

    const waLink = data.whatsappFollowUpLink || buildWaLink(data.phone, data.name, data.role);

    sheet.appendRow([
      timestamp,
      data.source || '',
      data.role || '',
      data.name || '',
      data.phone || '',
      data.email || '',
      data.college || '',
      data.branchYear || '',
      data.designation || '',
      data.studentCount || '',
      data.message || '',
      waLink,
      'New',
    ]);

    sendEmailAlert(data, waLink, timestamp);
    sendTelegramAlert(data, waLink, timestamp);
    sendSlackAlert(data, waLink, timestamp);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function buildWaLink(phone, name, role) {
  const digits = String(phone || '').replace(/\D/g, '');
  const normalized = digits.length === 10 ? '91' + digits : digits;
  if (!normalized) return '';
  const text = encodeURIComponent(
    'Hi ' + (name || 'there') + ', thank you for contacting SNA Square Learning & Development (' + (role || 'Inquiry') + ').'
  );
  return 'https://wa.me/' + normalized + '?text=' + text;
}

function sendEmailAlert(data, waLink, timestamp) {
  if (!NOTIFICATION_EMAIL) return;

  const subject =
    '[SNA Square L&D] New ' +
    (data.role || 'Inquiry') +
    ' - ' +
    (data.name || 'Candidate');

  const lines = [
    'New enquiry submitted on SNA Square Learning & Development:',
    '',
    'Time: ' + timestamp + ' IST',
    'Form: ' + (data.source || '-'),
    'Role: ' + (data.role || '-'),
    'Name: ' + (data.name || '-'),
    'College: ' + (data.college || '-'),
    'Phone: ' + (data.phone || '-'),
    'Email: ' + (data.email || '-'),
  ];

  if (data.branchYear) lines.push('Branch / Year: ' + data.branchYear);
  if (data.designation) lines.push('Designation: ' + data.designation);
  if (data.studentCount) lines.push('Approx. Students: ' + data.studentCount);
  if (data.message) lines.push('Message: ' + data.message);
  if (waLink) lines.push('', 'One-Tap WhatsApp Follow-Up:', waLink);

  MailApp.sendEmail({
    to: NOTIFICATION_EMAIL,
    subject: subject,
    body: lines.join('\n'),
  });
}

function sendTelegramAlert(data, waLink, timestamp) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return;

  const lines = [
    'New SNA Square L&D Inquiry',
    'Time: ' + timestamp + ' IST',
    'Role: ' + (data.role || '-'),
    'Name: ' + (data.name || '-'),
    'College: ' + (data.college || '-'),
    'Phone: ' + (data.phone || '-'),
    'Email: ' + (data.email || '-'),
  ];

  if (data.branchYear) lines.push('Branch/Year: ' + data.branchYear);
  if (data.designation) lines.push('Designation: ' + data.designation);
  if (data.studentCount) lines.push('Students: ' + data.studentCount);
  if (data.message) lines.push('Message: ' + data.message);
  if (waLink) lines.push('WhatsApp Follow-up: ' + waLink);

  UrlFetchApp.fetch(
    'https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage',
    {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: lines.join('\n'),
        disable_web_page_preview: true,
      }),
      muteHttpExceptions: true,
    }
  );
}

function sendSlackAlert(data, waLink, timestamp) {
  if (!SLACK_WEBHOOK_URL) return;

  const text = [
    '*New SNA Square L&D Inquiry* (' + (data.role || 'Student') + ')',
    '*Name:* ' + (data.name || '-'),
    '*College:* ' + (data.college || '-'),
    '*Phone:* ' + (data.phone || '-') + ' | *Email:* ' + (data.email || '-'),
    data.message ? '*Message:* ' + data.message : '',
    waLink ? '<' + waLink + '|Open WhatsApp Follow-Up>' : '',
    '_Logged at ' + timestamp + ' IST_',
  ]
    .filter(Boolean)
    .join('\n');

  UrlFetchApp.fetch(SLACK_WEBHOOK_URL, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ text: text }),
    muteHttpExceptions: true,
  });
}

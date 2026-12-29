// Deploy as a web app, execute as yourself, access Anyone.
// Set CONTACT_SCRIPT_SECRET and CONTACT_RECIPIENT in Script properties.
function json_(ok, code) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok, code: code }))
    .setMimeType(ContentService.MimeType.JSON);
}

function sameSecret_(actual, expected) {
  if (typeof actual !== 'string' || !expected || actual.length !== expected.length) return false;
  var mismatch = 0;
  for (var i = 0; i < expected.length; i++) {
    mismatch |= actual.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return mismatch === 0;
}

function doPost(e) {
  var props = PropertiesService.getScriptProperties();
  var token = props.getProperty('CONTACT_SCRIPT_SECRET');
  var recipient = props.getProperty('CONTACT_RECIPIENT');
  if (!token || token.length < 32 || !recipient) return json_(false, 'unavailable');

  var data;
  try {
    if (!e.postData || e.postData.contents.length > 12000) return json_(false, 'invalid');
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_(false, 'invalid');
  }
  if (!data || !sameSecret_(data.token, token)) return json_(false, 'unauthorized');
  if (typeof data.name !== 'string' || typeof data.email !== 'string' ||
      typeof data.message !== 'string') return json_(false, 'invalid');
  var name = data.name.trim();
  var email = data.email.trim();
  var message = data.message.trim();
  if (!name || name.length > 120 || /[\r\n]/.test(name) ||
      email.length > 254 || !/^[^\s,@;<>]+@[^\s,@;<>]+\.[^\s,@;<>]+$/.test(email) ||
      !message || message.length > 4000) return json_(false, 'invalid');

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return json_(false, 'rate_limited');
  try {
    var day = Utilities.formatDate(new Date(), 'Asia/Manila', 'yyyy-MM-dd');
    var used = props.getProperty('CONTACT_DAY') === day
      ? Number(props.getProperty('CONTACT_COUNT') || 0) : 0;
    if (used >= 30 || MailApp.getRemainingDailyQuota() < 1) return json_(false, 'rate_limited');

    var cache = CacheService.getScriptCache();
    var hash = Utilities.base64EncodeWebSafe(Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256, email.toLowerCase()));
    var key = 'contact-' + hash;
    var count = Number(cache.get(key) || 0);
    if (count >= 3) return json_(false, 'rate_limited');

    // Fixed recipient; sender controls only message content and Reply-To.
    // Plain-text mail prevents injection of active HTML.
    MailApp.sendEmail({
      to: recipient,
      subject: 'New portfolio contact message',
      body: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message,
      replyTo: email,
      name: 'Andrei Marin portfolio'
    });
    props.setProperties({ CONTACT_DAY: day, CONTACT_COUNT: String(used + 1) });
    cache.put(key, String(count + 1), 600);
    return json_(true, 'sent');
  } catch (err) {
    return json_(false, 'unavailable');
  } finally {
    lock.releaseLock();
  }
}

// Run this once in the editor to grant ONLY permission to send mail. No email is sent.
function authorizeMail() {
  console.log('Remaining daily recipients: ' + MailApp.getRemainingDailyQuota());
}

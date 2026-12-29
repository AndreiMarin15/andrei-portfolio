# Contact mailer setup (Google Apps Script)
1. Sign in to the Google account receiving portfolio inquiries. Open https://script.google.com and create a project named Portfolio contact mailer. Paste Code.gs. Save.
2. In Project Settings > Script properties, create CONTACT_RECIPIENT with the destination Gmail address and CONTACT_SCRIPT_SECRET with a randomly generated secret of at least 32 characters (e.g. `openssl rand -hex 32`). Keep the secret private.
3. Select authorizeMail in the editor, Run, then grant the MailApp send permission. This checks quota without sending any mail.
4. Deploy > New deployment > Web app. Execute as Me; Who has access: Anyone (anonymous). Copy the deployment URL ending in /exec. The endpoint rejects requests without the shared secret and cannot send to arbitrary recipients.
5. In Vercel project Settings > Environment Variables, set CONTACT_SCRIPT_URL to the /exec URL and CONTACT_SCRIPT_SECRET to the same secret. Use Production scope. Do not prefix either variable NEXT_PUBLIC_. Redeploy.
6. Send a test message from https://andreimar.in/contact to confirm receipt. Reply goes to the submitted email. Never test with an unrelated person's email address.
7. To update the Apps Script code, edit the existing deployment to a new version. No new API subscription needed.

Contact messages are sent through MailApp as plain text. The site validates inputs, uses server-to-server requests and shows failures instead of claiming success. The script caps delivery at 30 messages per Manila day and 3 per sender in a sliding period of approximately ten minutes, within Google account quotas. Direct email remains available. Never commit a real secret to this repository.

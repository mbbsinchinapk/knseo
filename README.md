# knseo

## Contact form on Vercel

The contact form sends enquiries through the `/api/contact` serverless function. Configure these environment variables in Vercel project settings for every deployment environment:

- `GMAIL_USER`: the Gmail account used to send enquiries.
- `GMAIL_APP_PASSWORD`: a Google App Password for that account (not the regular Gmail password).
- `CONTACT_TO_EMAIL`: the inbox that should receive enquiries.

Set `CONTACT_TO_EMAIL` to the desired inbox. Create an App Password in the Google Account security settings after enabling 2-Step Verification. Keep all three values in Vercel environment settings; do not put them in website files or commit them. Redeploy after adding the variables.
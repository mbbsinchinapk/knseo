# knseo

## Contact form on Vercel

The contact form sends enquiries through the `/api/contact` serverless function. Configure these environment variables in Vercel project settings for every deployment environment:

- `GMAIL_USER`: the Gmail account used to send enquiries.
- `GMAIL_APP_PASSWORD`: a Google App Password for that account (not the regular Gmail password).
- `CONTACT_TO_EMAIL`: optional; the inbox that should receive enquiries. It defaults to `knseocomany@gmail.com`.

Create an App Password in the Google Account security settings after enabling 2-Step Verification. Keep `GMAIL_USER` and `GMAIL_APP_PASSWORD` in Vercel environment settings; do not put them in website files or commit them. Redeploy after adding or changing the variables.

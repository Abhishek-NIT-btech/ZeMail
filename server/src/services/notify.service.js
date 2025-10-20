import axios from 'axios';

const SLACK_URL = process.env.SLACK_WEBHOOK_URL;
const WEBHOOK_URL = process.env.WEBHOOK_SITE_URL;

// --- Feature 4: Slack & Webhook ---
export async function sendAlerts(email) {
  // 1. Send to Slack
  try {
    const slackMessage = {
      text: `🚀 New "Interested" Lead!
        *From:* ${email.from}
        *Subject:* ${email.subject}
        *Message ID:* ${email.id}`,
    };
    await axios.post(SLACK_URL, slackMessage);
  } catch (error) {
    console.error('Error sending Slack notification:', error.message);
  }

  // 2. Send to Webhook.site
  try {
    await axios.post(WEBHOOK_URL, email);
  } catch (error) {
    console.error('Error sending to webhook.site:', error.message);
  }
}
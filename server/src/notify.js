// Alerts for new contact messages. Each channel is skipped until its keys are set.

async function post(service, url, body, headers = {}) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`${service} returned ${res.status}`);
}

// Email through Resend's HTTPS API (works on hosts that block SMTP).
async function emailAlert({ name, email, message }) {
  const { RESEND_API_KEY, NOTIFY_EMAIL } = process.env;
  if (!RESEND_API_KEY || !NOTIFY_EMAIL) return false;
  await post(
    'Resend',
    'https://api.resend.com/emails',
    {
      from: 'Portfolio <onboarding@resend.dev>',
      to: [NOTIFY_EMAIL],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    },
    { Authorization: `Bearer ${RESEND_API_KEY}` },
  );
  return true;
}

// Phone notification through your own Telegram bot.
async function telegramAlert({ name, email, message }) {
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return false;
  await post('Telegram', `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    chat_id: TELEGRAM_CHAT_ID,
    text: `New portfolio message\n\nName: ${name}\nEmail: ${email}\n\n${message}`,
  });
  return true;
}

export async function notify(doc) {
  const channels = { email: emailAlert, telegram: telegramAlert };
  await Promise.all(
    Object.entries(channels).map(async ([channel, send]) => {
      try {
        if (await send(doc)) console.log(`Alert sent: ${channel}`);
      } catch (err) {
        console.error(`Alert failed (${channel}):`, err.message);
      }
    }),
  );
}

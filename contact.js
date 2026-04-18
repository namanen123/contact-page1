import { Resend } from 'resend';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, subject, message } = req.body;
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await resend.emails.send({
      from: 'onboarding@resend.dev',   // default sender for testing
      to: 'your-email@gmail.com',      // replace with your receiving email
      subject: `New Inquiry: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      reply_to: email                  // lets you reply directly to the visitor
    });

    return res.status(200).json({ success: true, message: 'Message sent!' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Failed to send message' });
  }
}

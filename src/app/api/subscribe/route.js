import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes('@')) {
      return Response.json({ error: 'Valid email required' }, { status: 400 });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error('EMAIL_USER or EMAIL_PASS not set — subscribe email not sent.');
      return Response.json({ error: 'Email not configured on server.' }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    // Notify you
    await transporter.sendMail({
      from: `"Portfolio Blog" <${process.env.EMAIL_USER}>`,
      to: 'chaurasiyasahil18@gmail.com',
      subject: `New Blog Subscriber: ${email}`,
      html: `
        <div style="font-family: monospace; max-width: 600px; background: #0f0f0f; color: #f0f0f0; padding: 32px; border-radius: 8px; border: 1px solid #1a1a1a;">
          <h2 style="color: #00e5ff; margin: 0 0 16px;">New Blog Subscriber 🎉</h2>
          <p style="color: #888;">Someone just subscribed to your blog:</p>
          <p style="color: #00e5ff; font-size: 18px; margin: 16px 0;">${email}</p>
        </div>
      `,
    });

    // Welcome email to subscriber
    await transporter.sendMail({
      from: `"Sahil Chaurasiya" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `You're subscribed to Sahil's blog!`,
      html: `
        <div style="font-family: monospace; max-width: 600px; background: #0f0f0f; color: #f0f0f0; padding: 32px; border-radius: 8px;">
          <h2 style="color: #00e5ff; margin: 0 0 16px;">You're in! 🚀</h2>
          <p style="color: #888; line-height: 1.6;">Thanks for subscribing. You'll get notified whenever I publish new articles on Next.js, MERN stack, SEO, and full-stack development.</p>
          <p style="color: #888; line-height: 1.6; margin-top: 16px;">Check out my latest posts at <a href="https://sahilchaurasiya.dev/blog" style="color: #00e5ff;">sahilchaurasiya.dev/blog</a></p>
          <p style="color: #555; font-size: 11px; margin-top: 32px;">— Sahil Chaurasiya</p>
        </div>
      `,
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error('Subscribe error:', err);
    return Response.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}

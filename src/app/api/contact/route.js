import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const { name, email, projectType, budget, message } = await req.json();

    if (!name || !email || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error('EMAIL_USER or EMAIL_PASS not set in .env.local — email not sent.');
      return Response.json({ error: 'Email not configured on server.' }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: 'chaurasiyasahil18@gmail.com',
      replyTo: email,
      subject: `New Project Inquiry from ${name}${projectType ? ` — ${projectType}` : ''}`,
      html: `
        <div style="font-family: monospace; max-width: 600px; background: #0f0f0f; color: #f0f0f0; padding: 32px; border-radius: 8px; border: 1px solid #1a1a1a;">
          <h2 style="color: #00e5ff; margin: 0 0 24px;">New Project Inquiry</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="color: #888; padding: 6px 0; width: 120px;">Name</td><td style="color: #f0f0f0;">${name}</td></tr>
            <tr><td style="color: #888; padding: 6px 0;">Email</td><td style="color: #00e5ff;">${email}</td></tr>
            ${projectType ? `<tr><td style="color: #888; padding: 6px 0;">Project Type</td><td style="color: #f0f0f0;">${projectType}</td></tr>` : ''}
            ${budget ? `<tr><td style="color: #888; padding: 6px 0;">Budget</td><td style="color: #7c3aed;">${budget}</td></tr>` : ''}
          </table>
          <hr style="border: none; border-top: 1px solid #1a1a1a; margin: 24px 0;" />
          <p style="color: #888; margin: 0 0 8px;">Message:</p>
          <p style="color: #f0f0f0; line-height: 1.6; white-space: pre-wrap;">${message}</p>
        </div>
      `,
    });

    // Auto-reply to sender
    await transporter.sendMail({
      from: `"Sahil Chaurasiya" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Thanks for reaching out, ${name}!`,
      html: `
        <div style="font-family: monospace; max-width: 600px; background: #0f0f0f; color: #f0f0f0; padding: 32px; border-radius: 8px;">
          <h2 style="color: #00e5ff; margin: 0 0 16px;">Got your message!</h2>
          <p style="color: #888; line-height: 1.6;">Hi ${name},</p>
          <p style="color: #888; line-height: 1.6;">Thanks for reaching out. I've received your message and will get back to you within 24 hours.</p>
          <p style="color: #888; line-height: 1.6;">In the meantime, feel free to check out my work at <a href="https://sahilchaurasiya.dev/project" style="color: #00e5ff;">sahilchaurasiya.dev/project</a>.</p>
          <p style="color: #888; line-height: 1.6; margin-top: 24px;">— Sahil Chaurasiya</p>
        </div>
      `,
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error('Contact form error:', err);
    return Response.json({ error: 'Failed to send message' }, { status: 500 });
  }
}

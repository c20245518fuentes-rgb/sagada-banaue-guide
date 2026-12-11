import { Resend } from 'resend';
import {
  RESEND_API_KEY,
  CONTACT_TO_EMAIL,
  RESEND_FROM_EMAIL,
} from 'astro:env/server';

export const prerender = false;

const resend = new Resend(RESEND_API_KEY);

const redirectTo = (path) =>
  new Response(null, {
    status: 303,
    headers: { Location: path },
  });

export async function POST({ request }) {
  try {
    const formData = await request.formData();

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const website = String(formData.get('website') || '');

    if (website) {
      return redirectTo('/thanks');
    }

    if (!name || !email || !message) {
      return redirectTo('/error');
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      message.length < 10 ||
      message.length > 5000
    ) {
      return redirectTo('/error');
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return redirectTo('/error');
    }

    const { error } = await resend.emails.send({
      from: RESEND_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      replyTo: email,
      subject: `New website message from ${name}`,
      text: `
Name: ${name}
Email: ${email}

Message:
${message}
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return redirectTo('/error');
    }

    return redirectTo('/thanks');
  } catch (error) {
    console.error('Contact form error:', error);
    return redirectTo('/error');
  }
}

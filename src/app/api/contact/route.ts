import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: "Contact service is not configured" },
        { status: 503 },
      );
    }
    const resend = new Resend(apiKey);
    const { name, email, subject, message } = await req.json();

    const data = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',  
      to: 'eliekoyabanda@gmail.com',         
      subject: `Nouveau message de ${name}`,
      text: `Nom: ${name}\nEmail: ${email}\nSujet: ${subject}\n\nMessage: ${message}`,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}

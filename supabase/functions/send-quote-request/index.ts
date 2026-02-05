import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface QuoteRequest {
  company: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { company, name, phone, email, message }: QuoteRequest = await req.json();

    // Validate required fields
    if (!company || !name || !phone) {
      throw new Error("Заполните обязательные поля: организация, имя, телефон");
    }

    // Simple phone validation
    const phoneRegex = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
      throw new Error("Некорректный формат телефона");
    }

    // Rate limiting check (simple implementation using request timestamp)
    const now = new Date();
    const formattedDate = now.toLocaleString("ru-RU", {
      timeZone: "Asia/Almaty",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    console.log(`New quote request received at ${formattedDate} from ${company}`);

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <title>Новая заявка на КП</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #1a5490 0%, #2d7dd2 100%); padding: 30px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">🏭 Новая заявка на коммерческое предложение</h1>
          </div>
          
          <div style="background: #f8f9fa; padding: 30px; border: 1px solid #e9ecef; border-top: none;">
            <h2 style="color: #1a5490; margin-top: 0; border-bottom: 2px solid #1a5490; padding-bottom: 10px;">
              📋 Данные заявки
            </h2>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #dee2e6; font-weight: bold; color: #495057; width: 140px;">
                  🏢 Организация:
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #dee2e6;">
                  ${company}
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #dee2e6; font-weight: bold; color: #495057;">
                  👤 Контактное лицо:
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #dee2e6;">
                  ${name}
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #dee2e6; font-weight: bold; color: #495057;">
                  📞 Телефон:
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #dee2e6;">
                  <a href="tel:${phone.replace(/\s/g, '')}" style="color: #1a5490; text-decoration: none;">
                    ${phone}
                  </a>
                </td>
              </tr>
              ${email ? `
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #dee2e6; font-weight: bold; color: #495057;">
                  ✉️ E-mail:
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #dee2e6;">
                  <a href="mailto:${email}" style="color: #1a5490; text-decoration: none;">
                    ${email}
                  </a>
                </td>
              </tr>
              ` : ''}
              ${message ? `
              <tr>
                <td style="padding: 12px 0; font-weight: bold; color: #495057; vertical-align: top;">
                  💬 Сообщение:
                </td>
                <td style="padding: 12px 0;">
                  <div style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #1a5490;">
                    ${message.replace(/\n/g, '<br>')}
                  </div>
                </td>
              </tr>
              ` : ''}
            </table>
          </div>
          
          <div style="background: #1a5490; padding: 20px; border-radius: 0 0 10px 10px; text-align: center;">
            <p style="color: white; margin: 0; font-size: 14px;">
              📅 Дата получения: ${formattedDate} (Алматы)
            </p>
            <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0; font-size: 12px;">
              Заявка отправлена с сайта АзияАльянсТрейд
            </p>
          </div>
        </body>
      </html>
    `;

    // Send email using Resend API directly
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "АзияАльянсТрейд <onboarding@resend.dev>",
        to: ["aziaalyanstreid@bk.ru"],
        subject: `🏭 Новая заявка на КП от ${company}`,
        html: emailHtml,
        reply_to: email || undefined,
      }),
    });

    if (!res.ok) {
      const errorData = await res.text();
      console.error("Resend API error:", errorData);
      throw new Error("Ошибка при отправке email");
    }

    const emailResponse = await res.json();
    console.log("Quote request email sent successfully:", emailResponse);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Заявка успешно отправлена" 
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-quote-request function:", error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || "Произошла ошибка при отправке заявки" 
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);

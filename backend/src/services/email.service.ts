import nodemailer from 'nodemailer';

const smtpHost = process.env.SMTP_HOST;
const smtpPort = parseInt(process.env.SMTP_PORT || '587');
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const notificationEmail = process.env.NOTIFICATION_EMAIL || 'trustcoreinfra@gmail.com';

let transporter: nodemailer.Transporter | null = null;

// Initialize Transporter if configuration is present
if (smtpHost && smtpUser && smtpPass) {
  transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465, // true for 465, false for other ports
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });
} else {
  console.warn('⚠️  SMTP credentials not fully configured. Email service will run in console-logger fallback mode.');
}

interface LeadEmailPayload {
  name: string;
  phone: string;
  email?: string;
  interestedIn: string;
  developer?: string;
  budget?: string;
  message?: string;
  source: string;
  projectSlug?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  timestamp: string;
}

export async function sendLeadNotification(lead: LeadEmailPayload): Promise<boolean> {
  const mailSubject = `🏠 New Lead from TrustCore Website: ${lead.name}`;
  const mailText = `
🏠 NEW LEAD CAPTURED
=========================================
Received At:  ${lead.timestamp}
Source:       ${lead.source}
Project:      ${lead.projectSlug || 'General'}

CONTACT DETAILS
-----------------------------------------
Name:         ${lead.name}
Phone:        ${lead.phone}
Email:        ${lead.email || 'Not provided'}

INTEREST & PREFERENCES
-----------------------------------------
Interested In: ${lead.interestedIn}
Developer:    ${lead.developer || 'any'}
Budget:       ${lead.budget || 'flexible'}

MESSAGE
-----------------------------------------
${lead.message || 'No message provided.'}

UTM ATTRIBUTION
-----------------------------------------
UTM Source:   ${lead.utmSource || 'direct'}
UTM Medium:   ${lead.utmMedium || 'none'}
UTM Campaign: ${lead.utmCampaign || 'none'}
=========================================
`.trim();

  const mailHtml = `
    <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #E2DDD5; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
      <div style="background-color: #0D1B2A; padding: 24px; text-align: center; border-bottom: 3px solid #B8973A;">
        <h1 style="color: #FAFAF8; margin: 0; font-size: 24px; font-weight: normal; letter-spacing: 1px;">🏠 NEW LEAD CAPTURED</h1>
        <p style="color: #B8973A; margin: 5px 0 0 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">TrustCore Infra Real Estate</p>
      </div>
      <div style="padding: 24px; background-color: #FAFAF8;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; font-weight: bold; width: 150px; color: #3D4A5C;">Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; color: #0D1B2A;">${lead.name}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; font-weight: bold; color: #3D4A5C;">Phone</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; color: #0D1B2A; font-size: 16px; font-weight: bold;">
              <a href="tel:${lead.phone}" style="color: #B8973A; text-decoration: none;">${lead.phone}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; font-weight: bold; color: #3D4A5C;">Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; color: #0D1B2A;">${lead.email ? `<a href="mailto:${lead.email}" style="color: #3D4A5C;">${lead.email}</a>` : 'Not provided'}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; font-weight: bold; color: #3D4A5C;">Interested In</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; color: #0D1B2A; text-transform: capitalize;">${lead.interestedIn}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; font-weight: bold; color: #3D4A5C;">Developer</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; color: #0D1B2A;">${lead.developer || 'any'}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; font-weight: bold; color: #3D4A5C;">Budget</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; color: #0D1B2A;">${lead.budget || 'flexible'}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; font-weight: bold; color: #3D4A5C;">Source</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; color: #0D1B2A; text-transform: uppercase; font-size: 12px; font-family: monospace;">${lead.source}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; font-weight: bold; color: #3D4A5C;">Project Page</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #E2DDD5; color: #0D1B2A;">${lead.projectSlug || 'General Listing'}</td>
          </tr>
        </table>

        <div style="margin-top: 20px; padding: 15px; background-color: #F4F1EB; border-left: 4px solid #B8973A; border-radius: 4px;">
          <h4 style="margin: 0 0 5px 0; color: #0D1B2A;">Message:</h4>
          <p style="margin: 0; color: #3D4A5C; white-space: pre-line;">${lead.message || 'No message provided.'}</p>
        </div>

        <div style="margin-top: 20px; font-size: 11px; color: #7A8799; border-top: 1px solid #E2DDD5; padding-top: 10px;">
          <strong>Attribution Details:</strong> Source: ${lead.utmSource || 'direct'} | Medium: ${lead.utmMedium || 'none'} | Campaign: ${lead.utmCampaign || 'none'}
        </div>
      </div>
      <div style="background-color: #EDEAE2; padding: 15px; text-align: center; font-size: 12px; color: #7A8799;">
        This is an automated notification from the TrustCore Infra Portal.
      </div>
    </div>
  `;

  if (transporter) {
    try {
      await transporter.sendMail({
        from: `"${lead.name}" <${smtpUser}>`,
        to: notificationEmail,
        subject: mailSubject,
        text: mailText,
        html: mailHtml,
      });
      console.log(`📩 Notification email successfully sent to ${notificationEmail}`);
      return true;
    } catch (error) {
      console.error('❌ Failed to send notification email via SMTP:', error);
      // Fallback behavior: log it to console
    }
  }

  // Fallback logging
  console.log('\n======================================================');
  console.log('📬 FALLBACK CONSOLE EMAIL LOG');
  console.log(`To: ${notificationEmail}`);
  console.log(`Subject: ${mailSubject}`);
  console.log(`Body:\n${mailText}`);
  console.log('======================================================\n');
  return true;
}

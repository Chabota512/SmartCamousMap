
import { Resend } from 'resend';
import type { User, Business, Event } from '@shared/schema';

// Initialize Resend with API key from environment
const resend = new Resend(process.env.RESEND_API_KEY || '');

const APP_URL = process.env.APP_URL || 'http://localhost:5000';

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

async function sendEmail({ to, subject, html }: EmailOptions): Promise<boolean> {
  // Skip sending if Resend API key is not configured
  if (!process.env.RESEND_API_KEY) {
    console.log('[Email] Skipping email send - RESEND_API_KEY not configured');
    console.log(`[Email] Would send to: ${to}`);
    console.log(`[Email] Subject: ${subject}`);
    return false;
  }

  try {
    await resend.emails.send({
      from: 'Campus Platform <onboarding@resend.dev>', // Change this to your verified domain
      to,
      subject,
      html,
    });
    console.log(`[Email] Sent to ${to}: ${subject}`);
    return true;
  } catch (error) {
    console.error('[Email] Failed to send:', error);
    return false;
  }
}

export async function sendBusinessApprovedEmail(user: User, business: Business) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #16a34a;">✅ Your Business Listing is Now Live!</h2>
      <p>Hi ${user.firstName || 'there'},</p>
      <p>Great news! Your business listing <strong>"${business.name}"</strong> has been approved and is now visible to all users on the campus platform.</p>
      <p>Your listing is now searchable and students can discover your business.</p>
      <p style="margin-top: 30px;">
        <a href="${APP_URL}/businesses" style="background-color: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
          View Your Business
        </a>
      </p>
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;" />
      <p style="color: #6b7280; font-size: 14px;">
        You can manage your business listing anytime from your dashboard.
      </p>
    </div>
  `;

  await sendEmail({
    to: user.email,
    subject: '🎉 Your Business Listing is Live!',
    html,
  });
}

export async function sendBusinessRejectedEmail(user: User, business: Business) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #dc2626;">❌ Business Listing Not Approved</h2>
      <p>Hi ${user.firstName || 'there'},</p>
      <p>We regret to inform you that your business listing <strong>"${business.name}"</strong> was not approved.</p>
      <p>This could be due to:</p>
      <ul style="color: #4b5563;">
        <li>Incomplete or inaccurate information</li>
        <li>Content that doesn't meet our community guidelines</li>
        <li>Duplicate listing</li>
      </ul>
      <p>If you believe this was a mistake or need more information, please contact our support team.</p>
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;" />
      <p style="color: #6b7280; font-size: 14px;">
        Questions? Reply to this email or contact support at support@campusplatform.com
      </p>
    </div>
  `;

  await sendEmail({
    to: user.email,
    subject: 'Business Listing Update - Action Required',
    html,
  });
}

export async function sendEventApprovedEmail(user: User, event: Event) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #16a34a;">✅ Your Event is Now Live!</h2>
      <p>Hi ${user.firstName || 'there'},</p>
      <p>Excellent news! Your event <strong>"${event.title}"</strong> has been approved and is now visible to all users.</p>
      <div style="background-color: #f3f4f6; padding: 16px; border-radius: 8px; margin: 20px 0;">
        <p style="margin: 4px 0;"><strong>Date:</strong> ${event.date}</p>
        <p style="margin: 4px 0;"><strong>Time:</strong> ${event.time}</p>
        <p style="margin: 4px 0;"><strong>Location:</strong> ${event.location}</p>
      </div>
      <p>Students can now discover and register for your event on the campus platform.</p>
      <p style="margin-top: 30px;">
        <a href="${APP_URL}/events" style="background-color: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
          View Your Event
        </a>
      </p>
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;" />
      <p style="color: #6b7280; font-size: 14px;">
        You can manage your event details anytime from your dashboard.
      </p>
    </div>
  `;

  await sendEmail({
    to: user.email,
    subject: '🎉 Your Event is Live!',
    html,
  });
}

export async function sendEventRejectedEmail(user: User, event: Event) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #dc2626;">❌ Event Not Approved</h2>
      <p>Hi ${user.firstName || 'there'},</p>
      <p>We regret to inform you that your event <strong>"${event.title}"</strong> scheduled for ${event.date} was not approved.</p>
      <p>This could be due to:</p>
      <ul style="color: #4b5563;">
        <li>Event details that don't meet our guidelines</li>
        <li>Incomplete information</li>
        <li>Scheduling conflicts</li>
        <li>Content that doesn't align with campus policies</li>
      </ul>
      <p>If you believe this was a mistake or need clarification, please contact our support team.</p>
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;" />
      <p style="color: #6b7280; font-size: 14px;">
        Questions? Reply to this email or contact support at support@campusplatform.com
      </p>
    </div>
  `;

  await sendEmail({
    to: user.email,
    subject: 'Event Update - Action Required',
    html,
  });
}

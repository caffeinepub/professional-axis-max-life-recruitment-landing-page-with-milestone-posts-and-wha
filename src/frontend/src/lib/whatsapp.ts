/**
 * Utility functions for generating WhatsApp deep links with prefilled messages
 */

const WHATSAPP_NUMBER = '918829921156';

/**
 * Generate a WhatsApp link for a specific milestone application
 */
export function getWhatsAppLinkForMilestone(milestoneName: string): string {
  const message = `Hello! I'm interested in applying for the ${milestoneName} position at Axis Max Life. I would like to schedule a discovery call to learn more about this opportunity.`;
  return generateWhatsAppLink(message);
}

/**
 * Generate a WhatsApp link for general inquiry
 */
export function getWhatsAppLinkForGeneralInquiry(): string {
  const message = `Hello! I'm interested in learning more about the career opportunities at Axis Max Life. Could we schedule a discovery call?`;
  return generateWhatsAppLink(message);
}

/**
 * Generate a WhatsApp wa.me link with encoded message
 */
function generateWhatsAppLink(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

/**
 * Format phone number for display
 */
export function formatPhoneNumber(number: string = WHATSAPP_NUMBER): string {
  // Format as +91 88299 21156
  if (number.startsWith('91')) {
    return `+91 ${number.slice(2, 7)} ${number.slice(7)}`;
  }
  return number;
}

import { Button } from '@/components/ui/button';
import { getWhatsAppLinkForGeneralInquiry, formatPhoneNumber } from '@/lib/whatsapp';
import { MessageCircle, Phone, Heart } from 'lucide-react';

export function FooterContact() {
  const handleWhatsAppClick = () => {
    const whatsappLink = getWhatsAppLinkForGeneralInquiry();
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');
  };

  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'axis-max-life-recruitment'
  );

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Contact Section */}
          <div className="text-center space-y-4">
            <h3 className="text-xl font-bold text-foreground">Get in Touch</h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">{formatPhoneNumber()}</span>
              </div>
              <Button
                onClick={handleWhatsAppClick}
                variant="outline"
                size="lg"
                className="font-semibold"
              >
                <MessageCircle className="mr-2 w-4 h-4" />
                Contact on WhatsApp
              </Button>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border" />

          {/* Attribution */}
          <div className="text-center text-sm text-muted-foreground space-y-2">
            <p>© {currentYear} Axis Max Life Insurance. All rights reserved.</p>
            <p className="flex items-center justify-center gap-1">
              Built with <Heart className="w-4 h-4 text-primary fill-primary" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-foreground hover:text-primary transition-colors underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

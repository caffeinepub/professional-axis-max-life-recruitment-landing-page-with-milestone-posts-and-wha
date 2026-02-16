import { Button } from '@/components/ui/button';
import { getWhatsAppLinkForGeneralInquiry } from '@/lib/whatsapp';
import { MessageCircle, Sparkles } from 'lucide-react';

export function ClosingCtaSection() {
  const handleCtaClick = () => {
    const whatsappLink = getWhatsAppLinkForGeneralInquiry();
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-16 md:py-24 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <blockquote className="text-2xl md:text-3xl font-semibold text-foreground italic">
            "The best way to predict the future is to create it."
          </blockquote>
          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-bold text-foreground">
              Ready to Build Your Agency?
            </h3>
            <p className="text-lg text-muted-foreground">
              Let's schedule a 10-minute discovery call to discuss your path to success.
            </p>
          </div>
          <Button
            onClick={handleCtaClick}
            size="lg"
            className="text-lg px-8 py-6 font-semibold"
          >
            <MessageCircle className="mr-2 w-5 h-5" />
            Schedule Discovery Call
          </Button>
        </div>
      </div>
    </section>
  );
}

import { CheckCircle2 } from 'lucide-react';

const ELIGIBILITY_ITEMS = [
  'Retired Professionals who want to stay active and earn',
  'Business Owners with strong local networks',
  'Go-getters who are motivated by high-performance targets',
];

export function EligibilitySection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-foreground">
            Who We Are Looking For
          </h2>
          <div className="grid md:grid-cols-1 gap-6">
            {ELIGIBILITY_ITEMS.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-lg bg-card border-2 border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <p className="text-lg text-foreground font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { HeaderBrand } from '@/components/branding/HeaderBrand';
import { MilestoneCardsSection } from '@/components/milestones/MilestoneCardsSection';
import { EligibilitySection } from '@/components/sections/EligibilitySection';
import { ClosingCtaSection } from '@/components/sections/ClosingCtaSection';
import { FooterContact } from '@/components/sections/FooterContact';
import { TrendingUp, Award, Users } from 'lucide-react';

export default function RecruitmentLandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 opacity-10"
          style={{
            backgroundImage: 'url(/assets/generated/axis-max-life-hero-bg.dim_1920x1080.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
          <HeaderBrand className="mb-12" />
          
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Turn Your Experience into a Legacy with{' '}
              <span className="text-primary">Axis Max Life</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Are you a retired professional looking for a second innings? Or a businessman looking to diversify your portfolio?
            </p>
            
            <p className="text-lg md:text-xl text-foreground font-medium">
              We are looking for passionate leaders to join us at Axis Max Life.
            </p>

            <div className="pt-4">
              <p className="text-xl md:text-2xl font-semibold text-foreground">
                This isn't just a job; it's a{' '}
                <span className="text-primary">structured path to owning your own agency.</span>
              </p>
            </div>

            {/* Key Benefits */}
            <div className="grid md:grid-cols-3 gap-6 pt-8">
              <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground">Growth Path</h3>
                <p className="text-sm text-muted-foreground">Clear milestones to agency ownership</p>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground">Recognition</h3>
                <p className="text-sm text-muted-foreground">Permanent positions and rewards</p>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground">Support</h3>
                <p className="text-sm text-muted-foreground">Training and platform provided</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <MilestoneCardsSection />

      {/* Eligibility Section */}
      <EligibilitySection />

      {/* Closing CTA Section */}
      <ClosingCtaSection />

      {/* Footer */}
      <FooterContact />
    </div>
  );
}

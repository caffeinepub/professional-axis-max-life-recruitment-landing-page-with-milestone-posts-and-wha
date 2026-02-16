import { MilestoneCard, type MilestoneData } from './MilestoneCard';

const MILESTONES: MilestoneData[] = [
  {
    position: 'Onboarding',
    milestone: '₹1,500 (IRDAI Registration, Training & License)',
    timeline: 'Day 1',
    status: 'Candidate',
  },
  {
    position: 'Activation',
    milestone: '₹1.5 Lacs Business',
    timeline: 'Within 48 Hours',
    status: 'Licensed Agent',
  },
  {
    position: 'AAP',
    milestone: '₹5 Lacs Business',
    timeline: '3 Months',
    status: 'Permanent Role',
  },
  {
    position: 'ADM',
    milestone: '₹8 Lacs Business',
    timeline: '4 Months',
    status: 'Permanent Role',
  },
  {
    position: 'FBA',
    milestone: '₹15 Lacs Business',
    timeline: '6 Months',
    status: 'Agency Owner',
  },
];

export function MilestoneCardsSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            The Roadmap to Success
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A structured path to owning your own agency. We provide the platform; you provide the drive.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {MILESTONES.map((milestone) => (
            <MilestoneCard key={milestone.position} milestone={milestone} />
          ))}
        </div>
      </div>
    </section>
  );
}

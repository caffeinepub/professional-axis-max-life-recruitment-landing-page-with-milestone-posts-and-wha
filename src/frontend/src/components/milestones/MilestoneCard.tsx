import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getWhatsAppLinkForMilestone } from '@/lib/whatsapp';
import { ArrowRight, Target, Clock, TrendingUp } from 'lucide-react';

export interface MilestoneData {
  position: string;
  milestone: string;
  timeline: string;
  status?: string;
}

interface MilestoneCardProps {
  milestone: MilestoneData;
}

export function MilestoneCard({ milestone }: MilestoneCardProps) {
  const handleApplyClick = () => {
    const whatsappLink = getWhatsAppLinkForMilestone(milestone.position);
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50 flex flex-col h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {milestone.position}
          </CardTitle>
          {milestone.status && (
            <Badge variant="secondary" className="shrink-0">
              {milestone.status}
            </Badge>
          )}
        </div>
        <CardDescription className="text-base">
          Your path to {milestone.status || 'success'}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <div className="flex items-center gap-3 text-foreground">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Target</p>
            <p className="font-semibold text-lg">{milestone.milestone}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-foreground">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Timeline</p>
            <p className="font-semibold text-lg">{milestone.timeline}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          onClick={handleApplyClick}
          className="w-full group/btn font-semibold"
          size="lg"
        >
          Apply Now
          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </CardFooter>
    </Card>
  );
}

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MapPin, Star, Mail, Calendar, ArrowRight } from "lucide-react";

interface CandidateCardProps {
  candidate: any;
}

export function CandidateCard({ candidate }: CandidateCardProps) {
  const matchScore = candidate.matchScore || Math.floor(75 + Math.random() * 25);

  return (
    <div className="glass-subtle p-5 group">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <Avatar className="w-11 h-11 border border-white/50">
            <AvatarFallback className="icon-gradient-green text-white text-sm font-semibold">
              {candidate.fullName?.split(' ').map((n: string) => n[0]).join('') || 'XX'}
            </AvatarFallback>
          </Avatar>
          <div>
            <h4 className="font-semibold text-foreground text-sm">{candidate.fullName || "Candidate"}</h4>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3" /> {candidate.location || "India"}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {candidate.experience || 0} years experience
            </p>
          </div>
        </div>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white ${
          matchScore >= 90 ? 'icon-gradient-green' : matchScore >= 80 ? 'icon-gradient-orange' : 'icon-gradient-blue'
        }`}>
          {matchScore}%
        </div>
      </div>

      {/* Skills */}
      {candidate.skills && candidate.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {candidate.skills.slice(0, 5).map((skill: string, i: number) => (
            <span key={i} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
              {skill}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4">
        <Button size="sm" className="bg-gov-blue text-white hover:bg-gov-dark-blue rounded-xl text-xs h-8 flex-1">
          <Mail className="mr-1 w-3 h-3" /> Contact
        </Button>
        <Button size="sm" variant="outline" className="rounded-xl text-xs h-8 flex-1">
          <Calendar className="mr-1 w-3 h-3" /> Schedule
        </Button>
      </div>
    </div>
  );
}

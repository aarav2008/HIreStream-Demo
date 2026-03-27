import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  MapPin, DollarSign, Clock, Star, Bookmark, ArrowRight, Building
} from "lucide-react";

interface JobCardProps {
  job: any;
}

export function JobCard({ job }: JobCardProps) {
  const matchScore = job.matchScore || Math.floor(85 + Math.random() * 15);
  const salary = job.salary || "Competitive";
  const location = job.location || job.country || "International";

  return (
    <div className="glass-subtle p-5 group cursor-pointer hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3">
          <div className="icon-gradient-blue text-white w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground group-hover:text-gov-blue transition-colors">
              {job.title}
            </h4>
            <p className="text-sm text-muted-foreground">{job.company}</p>
          </div>
        </div>
        <button className="text-muted-foreground hover:text-gov-blue transition-colors p-1">
          <Bookmark className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <MapPin className="w-3 h-3" /> {location}
        </span>
        <span className="flex items-center gap-1">
          <DollarSign className="w-3 h-3" /> {salary}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" /> Posted recently
        </span>
      </div>

      {/* Skills */}
      {job.skills && job.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {job.skills.slice(0, 4).map((skill: string, i: number) => (
            <span key={i} className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
            matchScore >= 90 ? 'icon-gradient-green' : matchScore >= 80 ? 'icon-gradient-orange' : 'icon-gradient-blue'
          }`}>
            {matchScore}
          </div>
          <span className="text-xs text-muted-foreground">Match</span>
        </div>
        <Button size="sm" className="bg-gov-blue text-white hover:bg-gov-dark-blue rounded-xl text-xs h-8">
          Apply <ArrowRight className="ml-1 w-3 h-3" />
        </Button>
      </div>
    </div>
  );
}

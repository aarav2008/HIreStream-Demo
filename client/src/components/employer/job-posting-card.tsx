import { Button } from "@/components/ui/button";
import { Users, Eye, CheckCircle, ArrowRight } from "lucide-react";

interface JobPostingCardProps {
  job: any;
}

export function JobPostingCard({ job }: JobPostingCardProps) {
  const applicationsCount = job.applicationsCount || 0;
  const shortlistedCount = job.shortlistedCount || 0;
  const interviewedCount = job.interviewedCount || 0;
  const status = job.status || "active";

  return (
    <div className="glass-subtle p-5 group">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-foreground group-hover:text-gov-blue transition-colors">
            {job.title}
          </h4>
          <p className="text-sm text-muted-foreground">{job.company} • {job.location || job.country}</p>
        </div>
        <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${
          status === "active" ? "bg-gov-green/10 text-gov-green" : 
          status === "paused" ? "bg-gov-amber/10 text-gov-amber" :
          status === "draft" ? "bg-muted text-muted-foreground" : "bg-gov-red/10 text-gov-red"
        }`}>
          {status}
        </span>
      </div>
      
      {/* Mini funnel */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <Users className="w-3.5 h-3.5 text-gov-blue" /> {applicationsCount} Applied
        </span>
        <span className="flex items-center gap-1">
          <Eye className="w-3.5 h-3.5 text-gov-amber" /> {shortlistedCount} Shortlisted
        </span>
        <span className="flex items-center gap-1">
          <CheckCircle className="w-3.5 h-3.5 text-gov-green" /> {interviewedCount} Interviewed
        </span>
      </div>

      {/* Progress bar */}
      <div className="flex gap-1 mb-4">
        <div className="h-1.5 rounded-full bg-gov-blue flex-grow" style={{ flex: applicationsCount }} />
        <div className="h-1.5 rounded-full bg-gov-amber" style={{ flex: shortlistedCount }} />
        <div className="h-1.5 rounded-full bg-gov-green" style={{ flex: interviewedCount }} />
      </div>

      <Button size="sm" variant="ghost" className="w-full text-gov-blue hover:text-gov-dark-blue rounded-xl text-xs">
        Manage Posting <ArrowRight className="ml-1 w-3 h-3" />
      </Button>
    </div>
  );
}

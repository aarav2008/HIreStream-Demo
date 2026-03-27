import { CheckCircle, Clock, CircleDot, FileCheck, XCircle } from "lucide-react";

interface ApplicationStatusProps {
  application: any;
}

const statusConfig: Record<string, { icon: any; color: string; bg: string; label: string }> = {
  submitted: { icon: Clock, color: "text-gov-blue", bg: "bg-gov-blue/10", label: "Submitted" },
  review: { icon: CircleDot, color: "text-gov-amber", bg: "bg-gov-amber/10", label: "Under Review" },
  interview: { icon: FileCheck, color: "text-gov-purple", bg: "bg-gov-purple/10", label: "Interview" },
  offered: { icon: CheckCircle, color: "text-gov-green", bg: "bg-gov-green/10", label: "Offered" },
  rejected: { icon: XCircle, color: "text-gov-red", bg: "bg-gov-red/10", label: "Rejected" },
};

export function ApplicationStatus({ application }: ApplicationStatusProps) {
  const status = application.status || "submitted";
  const config = statusConfig[status] || statusConfig.submitted;
  const Icon = config.icon;
  const stages = ["submitted", "review", "interview", "offered"];
  const currentStageIndex = stages.indexOf(status);

  return (
    <div className="glass-subtle p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="font-semibold text-foreground text-sm">
            {application.jobTitle || "Software Engineer"}
          </h4>
          <p className="text-xs text-muted-foreground mt-0.5">
            {application.company || "TechCorp"} • Applied {application.appliedAt ? new Date(application.appliedAt).toLocaleDateString() : "recently"}
          </p>
        </div>
        <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}>
          <Icon className="w-3 h-3" />
          {config.label}
        </span>
      </div>
      
      {/* Timeline progress */}
      {status !== "rejected" && (
        <div className="flex items-center gap-1 mt-3">
          {stages.map((stage, index) => (
            <div key={stage} className="flex-1 flex items-center gap-1">
              <div className={`h-1.5 w-full rounded-full transition-all ${
                index <= currentStageIndex
                  ? "bg-gov-blue" 
                  : "bg-muted"
              }`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

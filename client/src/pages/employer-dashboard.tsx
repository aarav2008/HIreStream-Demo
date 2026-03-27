import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { 
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from "recharts";
import { 
  Building2, Briefcase, Users, FileText, Plus, Loader2, PlayCircle, BarChart as ChartIcon, CheckCircle, Clock, MapPin, Eye, Edit, ArrowRight
} from "lucide-react";
import {
  MOCK_EMPLOYER_PROFILE, MOCK_APPLICATION_FUNNEL, MOCK_COUNTRY_DISTRIBUTION, MOCK_JOBS, MOCK_APPLICANT_LIST
} from "@/lib/mock-data";

export function EmployerDashboard() {
  const { toast } = useToast();
  const { data: profile, isLoading: profileLoading } = useQuery({ queryKey: ["/api/employers/me"] });
  const [activeTab, setActiveTab] = useState("jobs");
  // local toggle state for jobs
  const [jobStatuses, setJobStatuses] = useState<Record<string, boolean>>(
    MOCK_JOBS.reduce((acc, job) => ({ ...acc, [job.id]: job.status === "active" }), {})
  );

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-mesh-gradient">
        <div className="glass-card p-8 flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-gov-orange" />
          <span className="text-muted-foreground">Loading employer tools...</span>
        </div>
      </div>
    );
  }

  const employer = profile ? (profile as any) : MOCK_EMPLOYER_PROFILE;

  // Filter jobs explicitly for this dashboard
  const employerJobs = MOCK_JOBS.filter(j => j.company === "Spotify" || j.company === "Atlassian" || j.company === "Shopify").slice(0, 4);

  const simulateAction = (title: string, msg: string) => {
    toast({ title, description: msg });
  };

  const toggleJobStatus = (id: string) => {
    const next = !jobStatuses[id];
    setJobStatuses(prev => ({ ...prev, [id]: next }));
    simulateAction(next ? "Job Activated" : "Job Paused", `Job posting is now ${next ? 'visible to' : 'hidden from'} candidates.`);
  };

  return (
    <div className="bg-mesh-gradient min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section */}
        <div className="glass-card p-6 mb-6 animate-fade-in-up">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16 border-2 border-white shadow-md">
                <AvatarFallback className="icon-gradient-orange text-white text-xl font-bold bg-gov-orange">
                  {employer.companyName?.[0] || 'C'}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-foreground">{employer.companyName || "TechNova Global"}</h1>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gov-blue/10 text-gov-blue border border-gov-blue/20">
                    Industry Partner
                  </span>
                </div>
                <p className="text-muted-foreground flex items-center mt-1 text-sm">
                  {employer.industry} <span className="mx-2">•</span> <MapPin className="w-3 h-3 mr-1" /> {employer.location}
                </p>
              </div>
            </div>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-gov-orange text-white hover:bg-orange-600 rounded-xl shadow-lg shadow-gov-orange/20">
                  <Plus className="mr-2 h-4 w-4" /> Post New Job
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-xl rounded-2xl glass-card border-white/20">
                <DialogHeader>
                  <DialogTitle className="text-xl">Create Job Posting</DialogTitle>
                  <DialogDescription>Draft a new requirement that will be broadcasted to verified HP candidates.</DialogDescription>
                </DialogHeader>
                <div className="p-4 bg-muted/30 rounded-xl space-y-4 border border-border/50">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1"><p className="text-xs font-medium">Job Title</p><div className="h-10 bg-white/50 border-white rounded-lg"></div></div>
                    <div className="space-y-1"><p className="text-xs font-medium">Location</p><div className="h-10 bg-white/50 border-white rounded-lg"></div></div>
                    <div className="col-span-2 space-y-1"><p className="text-xs font-medium">Description</p><div className="h-24 bg-white/50 border-white rounded-lg"></div></div>
                  </div>
                  <Button onClick={() => simulateAction("Draft Saved", "Job posting saved to drafts.")} className="w-full bg-gov-orange hover:bg-orange-600 text-white rounded-xl h-11">
                    Save Draft
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Global KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="stat-card p-5 animate-fade-in-up" style={{ animationDelay: '0ms' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="icon-gradient-orange text-white p-2.5 rounded-xl"><Briefcase className="w-5 h-5"/></div>
              <div><p className="text-2xl font-bold text-foreground">{employer.activeJobs}</p><p className="text-xs text-muted-foreground">Active Jobs</p></div>
            </div>
          </div>
          <div className="stat-card p-5 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="icon-gradient-blue text-white p-2.5 rounded-xl"><FileText className="w-5 h-5"/></div>
              <div><p className="text-2xl font-bold text-foreground">{employer.totalApplications}</p><p className="text-xs text-muted-foreground">Applications</p></div>
            </div>
          </div>
          <div className="stat-card p-5 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="icon-gradient-green text-white p-2.5 rounded-xl"><Users className="w-5 h-5"/></div>
              <div><p className="text-2xl font-bold text-foreground">{employer.successfulHires}</p><p className="text-xs text-muted-foreground">Total Hires</p></div>
            </div>
          </div>
          <div className="stat-card p-5 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="icon-gradient-purple text-white p-2.5 rounded-xl"><Clock className="w-5 h-5"/></div>
              <div><p className="text-2xl font-bold text-foreground">{employer.avgHireTime}d</p><p className="text-xs text-muted-foreground">Avg Time to Hire</p></div>
            </div>
          </div>
        </div>

        {/* Analytics Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 animate-fade-in-up delay-100">
          
          {/* Hiring Funnel (Horizontal Bar) */}
          <div className="glass-card p-5 flex flex-col h-[350px]">
            <h3 className="text-base font-bold text-foreground mb-4 flex items-center">
              <ChartIcon className="text-gov-blue mr-2 w-5 h-5" /> Overall Hiring Funnel
            </h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_APPLICATION_FUNNEL} layout="vertical" margin={{ top: 0, right: 30, left: 30, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis dataKey="stage" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: "hsl(var(--foreground))", fontWeight: 500 }} dx={-10} width={80} />
                  <RechartsTooltip 
                    cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                    contentStyle={{ borderRadius: "12px", border: "1px solid rgba(0,0,0,0.1)", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={24}>
                    {MOCK_APPLICATION_FUNNEL.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sourcing Demographics (Pie) */}
          <div className="glass-card p-5 flex flex-col h-[350px]">
            <h3 className="text-base font-bold text-foreground mb-4 flex items-center">
              <MapPin className="text-gov-purple mr-2 w-5 h-5" /> Applicant Demographics
            </h3>
            <div className="flex-1 w-full min-h-0 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MOCK_COUNTRY_DISTRIBUTION.slice(0, 5)}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="candidates"
                  >
                    {MOCK_COUNTRY_DISTRIBUTION.slice(0, 5).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }} />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Database Toggle (Jobs vs Applicants) */}
        <div className="flex gap-2 mb-4 animate-fade-in-up delay-200">
          <Button 
            variant={activeTab === 'jobs' ? 'default' : 'outline'} 
            className={`rounded-full px-6 transition-all ${activeTab === 'jobs' ? 'bg-white text-foreground shadow-sm hover:bg-white' : 'bg-transparent border-white/20 text-white/70 hover:text-white'}`}
            onClick={() => setActiveTab('jobs')}
          >
            Job Postings
          </Button>
          <Button 
            variant={activeTab === 'applicants' ? 'default' : 'outline'} 
            className={`rounded-full px-6 transition-all ${activeTab === 'applicants' ? 'bg-white text-foreground shadow-sm hover:bg-white' : 'bg-transparent border-white/20 text-white/70 hover:text-white'}`}
            onClick={() => setActiveTab('applicants')}
          >
            Recent Applicants
          </Button>
        </div>

        {/* Data Tables */}
        <div className="glass-card p-6 animate-fade-in-up delay-200 overflow-hidden">
          
          {activeTab === 'jobs' ? (
            <div className="rounded-xl border border-border/50 bg-white/40 overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="font-semibold text-foreground">Job Title</TableHead>
                    <TableHead className="font-semibold text-foreground">Analytics</TableHead>
                    <TableHead className="hidden lg:table-cell font-semibold text-foreground text-center">Interviews</TableHead>
                    <TableHead className="font-semibold text-foreground text-center">Status</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employerJobs.map((job: any) => (
                    <TableRow key={job.id} className="hover:bg-white/60 transition-colors">
                      <TableCell>
                        <p className="font-semibold text-foreground text-sm">{job.title}</p>
                        <p className="text-xs text-muted-foreground flex items-center mt-0.5"><MapPin className="w-3 h-3 mr-1" /> {job.location}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="text-sm font-bold text-gov-blue">{job.applicants}</p>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Applied</p>
                          </div>
                          <div className="w-px h-6 bg-border/50"></div>
                          <div className="text-center">
                            <p className="text-sm font-bold text-gov-purple">{Math.floor(job.applicants * 0.4)}</p>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Shortlist</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-center">
                        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gov-orange/10 text-gov-orange font-bold text-sm">
                          {Math.floor(job.applicants * 0.15)}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex justify-center">
                          <Switch 
                            checked={jobStatuses[job.id]} 
                            onCheckedChange={() => toggleJobStatus(job.id)} 
                            className="data-[state=checked]:bg-gov-green"
                          />
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1">{jobStatuses[job.id] ? "Active" : "Paused"}</p>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-gov-blue/10 hover:text-gov-blue mr-1">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-gov-blue/10 hover:text-gov-blue">
                          <ChartIcon className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="rounded-xl border border-border/50 bg-white/40 overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="font-semibold text-foreground">Applicant</TableHead>
                    <TableHead className="font-semibold text-foreground hidden sm:table-cell">Applying For</TableHead>
                    <TableHead className="font-semibold text-foreground text-center">AI Match</TableHead>
                    <TableHead className="font-semibold text-foreground">Status</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_APPLICANT_LIST.map((app) => (
                    <TableRow key={app.id} className="hover:bg-white/60 transition-colors group">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-gov-orange/10 text-gov-orange font-bold text-xs">{app.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-foreground text-sm">{app.name}</p>
                            <p className="text-xs text-muted-foreground">{app.experience}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <p className="font-medium text-sm text-foreground">{app.job}</p>
                        <p className="text-xs text-muted-foreground">{new Date(app.appliedAt).toLocaleDateString()}</p>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className={`px-2 py-1 rounded-md text-xs font-bold border ${app.matchScore >= 90 ? 'bg-gov-green/10 text-gov-green border-gov-green/20' : 'bg-gov-blue/10 text-gov-blue border-gov-blue/20'}`}>
                          {app.matchScore}%
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded ${app.status === 'Shortlisted' ? 'bg-gov-purple/10 text-gov-purple' : app.status === 'Interview' ? 'bg-gov-orange/10 text-gov-orange' : 'bg-muted text-muted-foreground'}`}>
                          {app.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="ghost" className="h-8 rounded-lg font-medium text-xs">Review <ArrowRight className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform"/></Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md rounded-2xl glass-card">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-3">
                                <Avatar><AvatarFallback>{app.name[0]}</AvatarFallback></Avatar>
                                <div>
                                  {app.name}
                                  <DialogDescription className="text-xs font-normal">Candidate for {app.job}</DialogDescription>
                                </div>
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 pt-4 border-t border-border/50">
                              <Button className="w-full bg-white hover:bg-gray-50 text-foreground border border-border/50 rounded-xl justify-start">
                                <FileText className="mr-2 h-4 w-4 text-gov-blue" /> Download Verified CV (HPSEDC format)
                              </Button>
                              <div className="grid grid-cols-2 gap-3">
                                <Button className="bg-gov-green text-white hover:bg-[#0ea569] rounded-xl" onClick={() => simulateAction("Interview Scheduled", "Invite sent to candidate.")}>Schedule Interview</Button>
                                <Button variant="outline" className="border-gov-red/20 text-gov-red hover:bg-gov-red/10 rounded-xl" onClick={() => simulateAction("Rejected", "Candidate notified.")}>Reject</Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

import { useState } from "react";
import { JobCard } from "@/components/candidate/job-card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from "recharts";
import { 
  Briefcase, Eye, Star, Calendar, Edit, FileText, Search, GraduationCap, TrendingUp, CheckCircle, 
  AlertCircle, ArrowRight, ClipboardList, Sparkles, MapPin, Loader2, Download, ExternalLink, Activity, Target
} from "lucide-react";
import {
  MOCK_CANDIDATE_PROFILE, MOCK_JOBS, MOCK_APPLICATIONS, MOCK_INTERVIEWS,
  MOCK_WEEKLY_ACTIVITY, MOCK_SKILL_RADAR
} from "@/lib/mock-data";

export function CandidateDashboard() {
  const { toast } = useToast();
  const { data: profile, isLoading: profileLoading } = useQuery({ queryKey: ["/api/candidates/me"] });
  
  // Sort state for the applications table
  const [sortField, setSortField] = useState<string>("appliedAt");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-mesh-gradient">
        <div className="glass-card p-8 flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-gov-blue" />
          <span className="text-muted-foreground">Loading your dashboard...</span>
        </div>
      </div>
    );
  }

  // Use real profile if available, otherwise MOCK
  const candidate = profile ? (profile as any) : MOCK_CANDIDATE_PROFILE;
  const recommendedJobs = MOCK_JOBS.slice(0, 5);
  
  // Sorting logic for applications
  const sortedApplications = [...MOCK_APPLICATIONS].sort((a: any, b: any) => {
    if (a[sortField] < b[sortField]) return sortDirection === "asc" ? -1 : 1;
    if (a[sortField] > b[sortField]) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const simulateAction = (title: string, msg: string) => {
    toast({ title, description: msg });
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      submitted: "bg-gov-blue/10 text-gov-blue border-gov-blue/20",
      review: "bg-gov-orange/10 text-gov-orange border-gov-orange/20",
      interview: "bg-gov-purple/10 text-gov-purple border-gov-purple/20",
      offered: "bg-gov-green/10 text-gov-green border-gov-green/20",
      rejected: "bg-gov-red/10 text-gov-red border-gov-red/20",
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="bg-mesh-gradient min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Profile Header */}
        <div className="glass-card p-6 mb-6 animate-fade-in-up">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16 border-2 border-white shadow-md">
                <AvatarFallback className="icon-gradient-blue text-white text-xl font-bold">
                  {candidate.fullName.split(' ').map((n: string) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-foreground">{candidate.fullName}</h1>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gov-green/10 text-gov-green">
                    ✓ Verified
                  </span>
                </div>
                <p className="text-muted-foreground flex items-center mt-1 text-sm">
                  {candidate.title} <span className="mx-2">•</span> {candidate.experience} years experience <span className="mx-2">•</span> <MapPin className="w-3 h-3 mr-1"/> {candidate.location}
                </p>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 flex gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="rounded-xl border-border/50 bg-white/50 backdrop-blur-sm">
                    <Download className="mr-2 h-4 w-4" /> Export CV
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md rounded-2xl glass-card border-white/20">
                  <DialogHeader>
                    <DialogTitle>Export Curriculum Vitae</DialogTitle>
                    <DialogDescription>Choose a format to download your generated HPSEDC formatted CV.</DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <Button onClick={() => simulateAction("Exporting PDF", "Your CV is downloading as a PDF.")} className="h-20 bg-muted/50 hover:bg-muted border border-border/50 text-foreground flex-col gap-2 rounded-xl">
                      <FileText className="w-6 h-6 text-gov-red" />
                      PDF Format
                    </Button>
                    <Button onClick={() => simulateAction("Exporting DOCX", "Your CV is downloading as a Word document.")} className="h-20 bg-muted/50 hover:bg-muted border border-border/50 text-foreground flex-col gap-2 rounded-xl">
                      <FileText className="w-6 h-6 text-gov-blue" />
                      Word Format
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gov-blue text-white hover:bg-gov-dark-blue rounded-xl shadow-lg shadow-gov-blue/20">
                    <Edit className="mr-2 h-4 w-4" /> Edit Profile
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-xl rounded-2xl p-0 overflow-hidden border-white/20">
                  <div className="h-32 bg-mesh-hero relative">
                    <div className="absolute -bottom-10 left-6">
                      <Avatar className="w-20 h-20 border-4 border-background shadow-xl">
                        <AvatarFallback className="icon-gradient-blue text-white text-2xl font-bold">
                          RS
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                  <div className="p-6 pt-12 space-y-4">
                    <DialogTitle className="text-xl">Edit Profile (Demo)</DialogTitle>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-muted/50 rounded-xl border border-border/50"><p className="text-xs text-muted-foreground mb-1">Full Name</p><p className="font-medium">{candidate.fullName}</p></div>
                      <div className="p-3 bg-muted/50 rounded-xl border border-border/50"><p className="text-xs text-muted-foreground mb-1">Email</p><p className="font-medium">{candidate.email}</p></div>
                      <div className="p-3 bg-muted/50 rounded-xl border border-border/50"><p className="text-xs text-muted-foreground mb-1">Phone</p><p className="font-medium">{candidate.phone}</p></div>
                      <div className="p-3 bg-muted/50 rounded-xl border border-border/50"><p className="text-xs text-muted-foreground mb-1">Location</p><p className="font-medium">{candidate.location}</p></div>
                    </div>
                    <Button onClick={() => simulateAction("Profile Updated", "Your changes have been saved.")} className="w-full mt-4 bg-gov-blue hover:bg-gov-dark-blue text-white rounded-xl">Save Changes</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="stat-card p-5 animate-fade-in-up" style={{ animationDelay: '0ms' }}>
            <div className="flex items-center gap-3">
              <div className="icon-gradient-blue text-white p-2.5 rounded-xl"><Briefcase className="w-5 h-5"/></div>
              <div><p className="text-2xl font-bold text-foreground">{candidate.applications}</p><p className="text-xs text-muted-foreground">Applications</p></div>
            </div>
          </div>
          <div className="stat-card p-5 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center gap-3">
              <div className="icon-gradient-green text-white p-2.5 rounded-xl"><Eye className="w-5 h-5"/></div>
              <div><p className="text-2xl font-bold text-foreground">{candidate.profileViews}</p><p className="text-xs text-muted-foreground">Profile Views</p></div>
            </div>
          </div>
          <div className="stat-card p-5 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center gap-3">
              <div className="icon-gradient-orange text-white p-2.5 rounded-xl"><Star className="w-5 h-5"/></div>
              <div><p className="text-2xl font-bold text-foreground">{candidate.matchScore}%</p><p className="text-xs text-muted-foreground">Avg. Match Score</p></div>
            </div>
          </div>
          <div className="stat-card p-5 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <div className="flex items-center gap-3">
              <div className="icon-gradient-purple text-white p-2.5 rounded-xl"><Calendar className="w-5 h-5"/></div>
              <div><p className="text-2xl font-bold text-foreground">{candidate.interviews}</p><p className="text-xs text-muted-foreground">Interviews</p></div>
            </div>
          </div>
        </div>

        {/* Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Interactive Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up delay-100">
              
              {/* Area Chart: Application Activity */}
              <div className="glass-card p-5 flex flex-col h-[300px]">
                <h3 className="text-sm font-bold text-foreground flex items-center mb-4">
                  <Activity className="text-gov-blue mr-2 w-4 h-4" /> Application Activity (7 days)
                </h3>
                <div className="flex-1 min-h-0 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOCK_WEEKLY_ACTIVITY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: "rgba(255,255,255,0.9)", backdropFilter: "blur(10px)", borderRadius: "12px", border: "1px solid rgba(0,0,0,0.1)", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
                        cursor={{ stroke: "rgba(59, 130, 246, 0.2)", strokeWidth: 2 }}
                      />
                      <Area type="monotone" dataKey="applications" name="Applications Profile Views" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorApps)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Radar Chart: Skill Match */}
              <div className="glass-card p-5 flex flex-col h-[300px]">
                <h3 className="text-sm font-bold text-foreground flex items-center mb-0">
                  <Target className="text-gov-orange mr-2 w-4 h-4" /> Skill Gap Analysis
                </h3>
                <div className="flex-1 min-h-0 w-full relative -mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="55%" outerRadius="70%" data={MOCK_SKILL_RADAR}>
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis dataKey="skill" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name="Your Skills" dataKey="candidate" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.4} />
                      <Radar name="Market Req." dataKey="required" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.4} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: "rgba(255,255,255,0.9)", borderRadius: "12px", border: "none", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)" }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Application History Table */}
            <div className="glass-card p-6 animate-fade-in-up delay-200 overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-foreground flex items-center">
                  <ClipboardList className="text-gov-purple mr-2 w-5 h-5" />
                  Application History
                </h3>
                <Button variant="outline" size="sm" className="rounded-xl h-8 text-xs">View All</Button>
              </div>
              
              <div className="rounded-xl border border-border/50 bg-white/40 overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="cursor-pointer font-semibold text-foreground" onClick={() => handleSort("jobTitle")}>
                        Job Title {sortField === "jobTitle" && (sortDirection === "asc" ? "↑" : "↓")}
                      </TableHead>
                      <TableHead className="cursor-pointer font-semibold text-foreground hidden sm:table-cell" onClick={() => handleSort("status")}>
                        Status {sortField === "status" && (sortDirection === "asc" ? "↑" : "↓")}
                      </TableHead>
                      <TableHead className="cursor-pointer font-semibold text-foreground text-center" onClick={() => handleSort("matchScore")}>
                        Match {sortField === "matchScore" && (sortDirection === "asc" ? "↑" : "↓")}
                      </TableHead>
                      <TableHead className="font-semibold text-foreground text-right w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedApplications.map((app) => (
                      <TableRow key={app.id} className="hover:bg-muted/30 transition-colors">
                        <TableCell>
                          <p className="font-semibold text-foreground text-sm line-clamp-1">{app.jobTitle}</p>
                          <p className="text-xs text-muted-foreground flex items-center mt-0.5">
                            {app.company} <span className="mx-1">•</span> {app.country}
                          </p>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          {getStatusBadge(app.status)}
                        </TableCell>
                        <TableCell className="text-center">
                          <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full border-2 ${app.matchScore >= 90 ? 'border-gov-green text-gov-green bg-gov-green/10' : 'border-gov-orange text-gov-orange bg-gov-orange/10'} font-bold`}>
                            {app.matchScore}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-gov-blue/10 hover:text-gov-blue">
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md rounded-2xl glass-card border-white/20">
                              <DialogHeader>
                                <DialogTitle className="text-xl">{app.jobTitle}</DialogTitle>
                                <DialogDescription>{app.company} — {app.country}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 pt-4 border-t border-border/50">
                                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-xl">
                                  <span className="text-sm font-medium">Application Status</span>
                                  {getStatusBadge(app.status)}
                                </div>
                                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-xl">
                                  <span className="text-sm font-medium">Applied On</span>
                                  <span className="text-sm text-muted-foreground">{new Date(app.appliedAt).toLocaleDateString()}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-xl">
                                  <span className="text-sm font-medium">AI Match Score</span>
                                  <span className="text-sm font-bold text-gov-green">{app.matchScore}%</span>
                                </div>
                                <Button className="w-full rounded-xl bg-gov-blue hover:bg-gov-dark-blue text-white mt-2" onClick={() => simulateAction("Check messages", "Redirecting to employer chat...")}>
                                  Contact Employer
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="glass-card p-6 animate-fade-in-up delay-300">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-foreground flex items-center">
                  <Sparkles className="text-gov-orange mr-2 w-5 h-5" />
                  AI Job Matches
                </h3>
                <Button variant="ghost" className="text-gov-blue text-sm rounded-xl">
                  View All <ArrowRight className="ml-1 w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-3">
                {recommendedJobs.map((job: any) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (Sidebar) */}
          <div className="space-y-6">
            
            {/* Profile Completion */}
            <div className="glass-card p-6 animate-fade-in-up delay-100">
              <h3 className="text-base font-bold text-foreground mb-4">Profile Strength</h3>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-bold text-gov-blue">{candidate.profileComplete}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-gradient-to-r from-gov-blue to-gov-purple transition-all"
                    style={{ width: `${candidate.profileComplete}%` }}
                  />
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: "Basic Info", completed: true },
                  { name: "Work Experience", completed: true },
                  { name: "Skills Assessment", completed: true },
                  { name: "Passport details", completed: false },
                  { name: "Video Resume", completed: false }
                ].map((section, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{section.name}</span>
                    {section.completed ? (
                      <CheckCircle className="w-4 h-4 text-gov-green" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-gov-amber" />
                    )}
                  </div>
                ))}
              </div>
              <Button onClick={() => simulateAction("Setup Wizard", "Opening profile completion wizard...")} className="w-full bg-gov-blue text-white hover:bg-gov-dark-blue mt-5 rounded-xl">
                Complete Profile
              </Button>
            </div>

            {/* Upcoming Interviews */}
            <div className="glass-card p-6 animate-fade-in-up delay-200">
              <h3 className="text-base font-bold text-foreground mb-4 flex items-center">
                <Calendar className="text-gov-purple mr-2 w-4 h-4" />
                Upcoming Interviews
              </h3>
              <div className="space-y-3">
                {MOCK_INTERVIEWS.slice(0, 2).map((interview, index) => (
                  <div key={index} className="glass-subtle p-4 border border-border/50 hover:bg-white/40 transition-colors">
                    <p className="font-bold text-foreground text-sm">{interview.company}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 mb-2">{interview.role}</p>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center text-xs text-foreground bg-white/50 w-fit px-2 py-1 rounded-md">
                        <Calendar className="w-3 h-3 mr-1.5 text-gov-blue" />
                        {interview.date} at {interview.time}
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gov-purple/10 text-gov-purple border border-gov-purple/20">
                          {interview.type}
                        </span>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="link" size="sm" className="h-4 p-0 text-gov-blue text-xs w-auto">Join</Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md rounded-2xl">
                            <DialogHeader>
                              <DialogTitle>Join Interview</DialogTitle>
                              <DialogDescription>Your interview with {interview.company} opens 5 minutes before schedule.</DialogDescription>
                            </DialogHeader>
                            <div className="p-4 bg-muted/50 rounded-xl text-center">
                              <p className="font-bold text-xl">{interview.date}</p>
                              <p className="text-muted-foreground">{interview.time}</p>
                            </div>
                            <Button onClick={() => simulateAction("Failed to join", "It is not time for this interview yet.")} className="rounded-xl w-full bg-gov-blue text-white hover:bg-gov-dark-blue">
                              Enter Waiting Room
                            </Button>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-card p-6 animate-fade-in-up delay-300">
              <h3 className="text-base font-bold text-foreground mb-4">Quick Links</h3>
              <div className="space-y-2.5">
                {[
                  { icon: <Search className="w-5 h-5"/>, label: "Browse Overseas Jobs", gradient: "icon-gradient-blue" },
                  { icon: <GraduationCap className="w-5 h-5"/>, label: "Language Prep Center", gradient: "icon-gradient-orange" },
                  { icon: <TrendingUp className="w-5 h-5"/>, label: "Salary Insights", gradient: "icon-gradient-green" }
                ].map((action, index) => (
                  <Button
                    key={index}
                    onClick={() => simulateAction("Navigation", `Opening ${action.label}`)}
                    variant="ghost"
                    className="w-full justify-start p-3 rounded-xl hover:bg-white/40 border border-transparent hover:border-border/30 transition-all shadow-sm"
                  >
                    <span className={`${action.gradient} text-white p-1.5 rounded-lg mr-3 shadow-md`}>
                      {action.icon}
                    </span>
                    <span className="text-sm font-medium">{action.label}</span>
                  </Button>
                ))}
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}

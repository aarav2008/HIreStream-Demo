import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from "recharts";
import { 
  Users, Briefcase, TrendingUp, Search, Calendar, MapPin, Loader2, IndianRupee, MessageSquare, 
  ArrowRight, Download, Send, Phone, ArrowUpRight, Target
} from "lucide-react";
import {
  MOCK_AGENT_PROFILE, MOCK_MONTHLY_STATS, MOCK_REVENUE_DATA, MOCK_CANDIDATES_LIST
} from "@/lib/mock-data";

export function AgentDashboard() {
  const { toast } = useToast();
  const { data: profile, isLoading: profileLoading } = useQuery({ queryKey: ["/api/agents/me"] });
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("matchScore");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-mesh-gradient">
        <div className="glass-card p-8 flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-gov-green" />
          <span className="text-muted-foreground">Loading agency tools...</span>
        </div>
      </div>
    );
  }

  const agent = profile ? (profile as any) : MOCK_AGENT_PROFILE;

  // Filter and Sort candidate pipeline
  const filteredCandidates = MOCK_CANDIDATES_LIST
    .filter(c => c.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                 c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())))
    .sort((a: any, b: any) => {
      if (a[sortField] < b[sortField]) return sortDirection === "asc" ? -1 : 1;
      if (a[sortField] > b[sortField]) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

  const handleSort = (field: string) => {
    if (sortField === field) setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDirection("desc"); }
  };

  const simulateAction = (title: string, msg: string) => {
    toast({ title, description: msg });
  };

  return (
    <div className="bg-mesh-gradient min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Agency Header Section */}
        <div className="glass-card p-6 mb-6 animate-fade-in-up">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16 border-2 border-white shadow-md">
                <AvatarFallback className="icon-gradient-green text-white text-xl font-bold">
                  {agent.agencyName?.[0] || 'A'}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-foreground">{agent.agencyName || "Overseas Recruitment Agency"}</h1>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gov-green/10 text-gov-green border border-gov-green/20">
                    ✓ HPSEDC Registered
                  </span>
                </div>
                <p className="text-muted-foreground flex items-center mt-1 text-sm">
                  License: {agent.licenseNumber} <span className="mx-2">•</span> 
                  ⭐ {agent.rating} Rating
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" className="rounded-xl border-border/50 bg-white/50" onClick={() => simulateAction("Report Generated", "Downloading agency performance report.")}>
                <Download className="mr-2 h-4 w-4" /> Export Report
              </Button>
              <Button className="bg-gov-green text-white hover:bg-[#0ea569] rounded-xl shadow-lg shadow-gov-green/20" onClick={() => simulateAction("Send Invites", "Opening candidate invite modal...")}>
                <Send className="mr-2 h-4 w-4" /> Invite Candidates
              </Button>
            </div>
          </div>
        </div>

        {/* Global KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Placements", value: agent.totalPlacements, icon: <Briefcase/>, trend: "+12% this month", color: "icon-gradient-green" },
            { label: "Active Candidates", value: agent.totalCandidates, icon: <Users/>, trend: "+45 this week", color: "icon-gradient-blue" },
            { label: "Open Mandates", value: agent.activeJobs, icon: <Target/>, trend: "8 closing soon", color: "icon-gradient-orange" },
            { label: "YTD Revenue", value: agent.revenue, icon: <IndianRupee/>, trend: "18% above target", color: "icon-gradient-purple" }
          ].map((stat, i) => (
            <div key={i} className="stat-card p-5 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="flex items-center gap-3 mb-2">
                <div className={`${stat.color} text-white p-2.5 rounded-xl [&>svg]:w-5 [&>svg]:h-5`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
              <p className="text-xs font-medium text-gov-green flex items-center pt-2 border-t border-border/50">
                <TrendingUp className="w-3 h-3 mr-1" /> {stat.trend}
              </p>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 animate-fade-in-up delay-100">
          
          {/* Monthly Placements (Bar) */}
          <div className="glass-card p-5 flex flex-col h-[350px]">
            <h3 className="text-base font-bold text-foreground mb-4 flex items-center">
              <Briefcase className="text-gov-green mr-2 w-5 h-5" /> Successful Placements (LTM)
            </h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_MONTHLY_STATS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPlacements" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <RechartsTooltip 
                    cursor={{ fill: 'rgba(16, 185, 129, 0.1)' }}
                    contentStyle={{ borderRadius: "12px", border: "1px solid rgba(0,0,0,0.1)", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
                  />
                  <Bar dataKey="placements" name="Candidates Placed" fill="url(#colorPlacements)" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Revenue vs Target (Line) */}
          <div className="glass-card p-5 flex flex-col h-[350px]">
            <h3 className="text-base font-bold text-foreground mb-4 flex items-center">
              <IndianRupee className="text-gov-purple mr-2 w-5 h-5" /> Commission Revenue vs Target
            </h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MOCK_REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: "12px", border: "1px solid rgba(0,0,0,0.1)", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
                  />
                  <Legend wrapperStyle={{ paddingTop: "20px" }} />
                  <Line type="monotone" dataKey="revenue" name="Actual Revenue (k₹)" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 4, fill: "#8B5CF6" }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="target" name="Target (k₹)" stroke="#F59E0B" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Candidate Pipeline Database */}
        <div className="glass-card p-6 animate-fade-in-up delay-200 shadow-xl overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-bold text-foreground flex items-center">
              <Users className="text-gov-blue mr-3 w-6 h-6" /> Candidate Pipeline
            </h3>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search candidates by name or skill..." 
                className="pl-9 rounded-xl bg-white/50 border-border/50 h-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border/50 bg-white/40 overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-semibold text-foreground cursor-pointer" onClick={() => handleSort("fullName")}>
                    Candidate {sortField === "fullName" && (sortDirection === "asc" ? "↑" : "↓")}
                  </TableHead>
                  <TableHead className="hidden lg:table-cell font-semibold text-foreground">Skills</TableHead>
                  <TableHead className="font-semibold text-foreground text-center cursor-pointer" onClick={() => handleSort("experience")}>
                    Exp {sortField === "experience" && (sortDirection === "asc" ? "↑" : "↓")}
                  </TableHead>
                  <TableHead className="text-center font-semibold text-foreground cursor-pointer" onClick={() => handleSort("matchScore")}>
                    Avg Match {sortField === "matchScore" && (sortDirection === "asc" ? "↑" : "↓")}
                  </TableHead>
                  <TableHead className="hidden md:table-cell font-semibold text-foreground cursor-pointer" onClick={() => handleSort("status")}>
                    Pipeline Status {sortField === "status" && (sortDirection === "asc" ? "↑" : "↓")}
                  </TableHead>
                  <TableHead className="text-right font-semibold text-foreground w-[120px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCandidates.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No candidates found matching "{searchTerm}"
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredCandidates.map((c) => (
                    <TableRow key={c.id} className="hover:bg-muted/30 transition-colors group">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-9 h-9 border border-border">
                            <AvatarFallback className="bg-gov-blue/10 text-gov-blue font-bold text-xs">{c.fullName.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-sm text-foreground">{c.fullName}</p>
                            <p className="text-xs text-muted-foreground flex items-center mt-0.5"><MapPin className="w-3 h-3 mr-0.5" />{c.location}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        <div className="flex flex-wrap gap-1">
                          {c.skills.slice(0, 3).map((s: string) => (
                            <span key={s} className="px-2 py-0.5 rounded-md bg-muted text-[10px] font-medium text-muted-foreground border border-border/50">{s}</span>
                          ))}
                          {c.skills.length > 3 && <span className="px-2 py-0.5 rounded-md text-[10px] text-muted-foreground">+{c.skills.length - 3}</span>}
                        </div>
                      </TableCell>
                      <TableCell className="text-center font-medium text-sm">{c.experience}y</TableCell>
                      <TableCell className="text-center">
                        <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full border-2 ${c.matchScore >= 90 ? 'border-gov-green text-gov-green bg-gov-green/10' : 'border-gov-blue text-gov-blue bg-gov-blue/10'} font-bold text-xs`}>
                          {c.matchScore}
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border
                          ${c.status === 'Available' ? 'bg-gov-blue/10 border-gov-blue/20 text-gov-blue' : 
                            c.status === 'In Process' ? 'bg-gov-orange/10 border-gov-orange/20 text-gov-orange' : 
                            'bg-gov-green/10 border-gov-green/20 text-gov-green'}`}>
                          {c.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 rounded-lg hover:bg-gov-blue/10 hover:text-gov-blue font-medium text-xs">
                              Review <ArrowUpRight className="ml-1 w-3 h-3" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-2xl rounded-2xl glass-card border-white/20 p-0 overflow-hidden">
                            <div className="bg-mesh-gradient p-6 pb-12 relative border-b border-white/10">
                              <h2 className="text-2xl font-bold text-white mb-1">{c.fullName}</h2>
                              <p className="text-white/80">{c.experience} years exp • {c.location}</p>
                              
                              <div className="absolute -bottom-6 right-6 flex gap-2">
                                <Button size="sm" onClick={() => simulateAction("Email Sent", `Message sent to ${c.fullName}`)} className="rounded-full h-12 w-12 p-0 bg-white text-gov-blue shadow-lg hover:bg-gray-100">
                                  <MessageSquare className="w-5 h-5" />
                                </Button>
                                <Button size="sm" onClick={() => simulateAction("Calling", `Initiating VOIP call...`)} className="rounded-full h-12 w-12 p-0 bg-gov-green text-white shadow-lg hover:bg-[#0ea569]">
                                  <Phone className="w-5 h-5" />
                                </Button>
                              </div>
                            </div>
                            
                            <div className="p-6 pt-8 space-y-6">
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div><p className="text-xs text-muted-foreground mb-1">Status</p><p className="font-semibold">{c.status}</p></div>
                                <div><p className="text-xs text-muted-foreground mb-1">Match Rating</p><p className="font-semibold text-gov-green">{c.matchScore}%</p></div>
                                <div><p className="text-xs text-muted-foreground mb-1">Email</p><p className="font-semibold truncate text-sm" title={c.email}>{c.email}</p></div>
                                <div><p className="text-xs text-muted-foreground mb-1">Phone</p><p className="font-semibold text-sm">{c.phone}</p></div>
                              </div>
                              
                              <div>
                                <h4 className="text-sm font-bold mb-3 border-b border-border/50 pb-2">Verified Skills</h4>
                                <div className="flex flex-wrap gap-2">
                                  {c.skills.map((s: string) => (
                                    <span key={s} className="px-3 py-1.5 rounded-lg bg-gov-blue/5 border border-gov-blue/10 text-gov-blue text-sm font-medium">{s}</span>
                                  ))}
                                </div>
                              </div>
                              
                              <div className="pt-2 flex gap-3">
                                <Button className="flex-1 bg-gov-blue hover:bg-gov-dark-blue rounded-xl" onClick={() => simulateAction("Shortlist", "Candidate moved to next round.")}>Shortlist for Employer</Button>
                                <Button variant="outline" className="rounded-xl border-border/50 bg-muted/30" onClick={() => simulateAction("Rejected", "Candidate marked as unsuitable.")}>Decline</Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>

      </div>
    </div>
  );
}

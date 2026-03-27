import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { 
  ComposedChart, Area, Bar, Line, BarChart, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from "recharts";
import { 
  ShieldCheck, Users, Briefcase, Activity, Search, ShieldAlert, Award, Loader2, IndianRupee, MapPin, 
  Target, Globe, PauseCircle, PlayCircle, MoreVertical, ServerCog, ArrowRight
} from "lucide-react";
import {
  MOCK_ADMIN_METRICS, MOCK_MONTHLY_STATS, MOCK_COUNTRY_DISTRIBUTION, MOCK_SKILL_DISTRIBUTION, MOCK_ADMIN_USERS
} from "@/lib/mock-data";

export function AdminDashboard() {
  const { toast } = useToast();
  const { data: profile, isLoading } = useQuery({ queryKey: ["/api/auth/me"] });
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");

  const [users, setUsers] = useState(MOCK_ADMIN_USERS);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-mesh-gradient">
        <div className="glass-card p-8 flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-gov-purple" />
          <span className="text-muted-foreground">Initializing Admin Console...</span>
        </div>
      </div>
    );
  }

  const simulateAction = (title: string, msg: string) => {
    toast({ title, description: msg });
  };

  const toggleUserStatus = (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === "active" ? "suspended" : "active";
    setUsers(users.map(u => u.id === id ? { ...u, status: nextStatus } : u));
    simulateAction(`Account ${nextStatus === 'active' ? 'Reactivated' : 'Suspended'}`, `User account status updated to ${nextStatus}.`);
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.username.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || u.role === filterRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="bg-mesh-gradient min-h-screen">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Admin Header */}
        <div className="glass-card p-6 mb-6 animate-fade-in-up border-l-4 border-l-gov-purple">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="icon-gradient-purple p-4 rounded-2xl shadow-lg border border-white/20">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-tight">System Control Center</h1>
                <p className="text-muted-foreground flex items-center mt-1 text-sm font-medium">
                  <span className="w-2 h-2 rounded-full bg-gov-green mr-2 animate-pulse"></span>
                  All services operational
                </p>
              </div>
            </div>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-gov-purple text-white hover:bg-purple-700 rounded-xl shadow-lg shadow-gov-purple/20 h-10 px-6">
                  <ServerCog className="mr-2 h-4 w-4" /> System Settings
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md rounded-2xl glass-card border-white/20">
                <DialogHeader>
                  <DialogTitle className="text-xl">Platform Configuration</DialogTitle>
                  <DialogDescription>Manage global platform settings and AI engine parameters.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4 border-t border-border/50">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl border border-border/50">
                    <div>
                      <p className="text-sm font-bold">Matching Algorithm</p>
                      <p className="text-xs text-muted-foreground">Strict requirement matching</p>
                    </div>
                    <Button variant="outline" size="sm" className="h-7 text-xs rounded-lg">Configure</Button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl border border-border/50">
                    <div>
                      <p className="text-sm font-bold">Maintenance Mode</p>
                      <p className="text-xs text-muted-foreground">Take portal offline</p>
                    </div>
                    <Button variant="outline" size="sm" className="h-7 text-xs rounded-lg text-gov-red border-gov-red/20 hover:bg-gov-red/10">Activate</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Hero KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          {[
            { label: "Total Users", value: MOCK_ADMIN_METRICS.totalCandidates.toLocaleString(), icon: <Users/>, trend: `+${MOCK_ADMIN_METRICS.growth.candidates}%`, color: "icon-gradient-blue" },
            { label: "Global Jobs", value: MOCK_ADMIN_METRICS.totalJobs.toLocaleString(), icon: <Briefcase/>, trend: `+${MOCK_ADMIN_METRICS.growth.jobs}%`, color: "icon-gradient-orange" },
            { label: "Placements", value: MOCK_ADMIN_METRICS.totalPlacements.toLocaleString(), icon: <Award/>, trend: `+${MOCK_ADMIN_METRICS.growth.placements}%`, color: "icon-gradient-green" },
            { label: "Active Agencies", value: MOCK_ADMIN_METRICS.totalAgents, icon: <ShieldCheck/>, trend: `+${MOCK_ADMIN_METRICS.growth.agents}%`, color: "icon-gradient-purple" },
            { label: "Gross Revenue", value: MOCK_ADMIN_METRICS.totalRevenue, icon: <IndianRupee/>, trend: "Target Met", color: "bg-gradient-to-br from-gray-700 to-gray-900" }
          ].map((stat, i) => (
            <div key={i} className="stat-card p-5 animate-fade-in-up shadow-sm border border-white/20" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className={`${stat.color} text-white p-2 rounded-lg [&>svg]:w-4 [&>svg]:h-4 shadow-sm`}>
                    {stat.icon}
                  </div>
                  <span className="text-[10px] font-bold text-gov-green bg-gov-green/10 px-2 py-0.5 rounded-full">{stat.trend}</span>
                </div>
                <div>
                  <p className="text-2xl font-black text-foreground mt-1 tracking-tight">{stat.value}</p>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-0.5">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 animate-fade-in-up delay-100">
          
          {/* Platform Growth (Composed Chart) */}
          <div className="glass-card p-5 flex flex-col h-[400px] lg:col-span-2 shadow-sm border border-white/20">
            <h3 className="text-base font-bold text-foreground mb-4 flex items-center border-b border-border/50 pb-3">
              <Activity className="text-gov-blue mr-2 w-5 h-5" /> Comprehensive Platform Growth (12M)
            </h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={MOCK_MONTHLY_STATS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPlacementsArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} dy={10} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)", backgroundColor: "rgba(255,255,255,0.95)" }}
                  />
                  <Legend wrapperStyle={{ paddingTop: "20px" }} />
                  <Area yAxisId="left" type="monotone" dataKey="placements" name="Placements (Area)" fill="url(#colorPlacementsArea)" stroke="#10B981" strokeWidth={2} />
                  <Bar yAxisId="left" dataKey="candidates" name="New Candidates" barSize={20} fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="jobs" name="New Jobs" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-1">
            {/* Country Distribution (Donut Chart) */}
            <div className="glass-card p-5 flex flex-col h-[190px] shadow-sm border border-white/20 relative">
              <h3 className="text-sm font-bold text-foreground flex items-center absolute top-5 left-5 z-10">
                <Globe className="text-gov-purple mr-2 w-4 h-4" /> Global Reach
              </h3>
              <div className="flex-1 w-full min-h-0 ml-10">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={MOCK_COUNTRY_DISTRIBUTION}
                      cx="60%"
                      cy="55%"
                      innerRadius={45}
                      outerRadius={65}
                      paddingAngle={2}
                      dataKey="candidates"
                    >
                      {MOCK_COUNTRY_DISTRIBUTION.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)", padding: "4px 8px", fontSize: "12px" }} />
                    <Legend layout="vertical" verticalAlign="middle" align="left" wrapperStyle={{ fontSize: "11px", lineHeight: "16px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Skill Demand (Horizontal Bar) */}
            <div className="glass-card p-5 flex flex-col h-[186px] shadow-sm border border-white/20">
              <h3 className="text-sm font-bold text-foreground mb-2 flex items-center">
                <Target className="text-gov-orange mr-2 w-4 h-4" /> Top Demanded Skills
              </h3>
              <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_SKILL_DISTRIBUTION.slice(0, 5)} layout="vertical" margin={{ top: 0, right: 10, left: 20, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="skill" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(var(--foreground))", fontWeight: 500 }} dx={-5} width={75} />
                    <RechartsTooltip cursor={{ fill: 'rgba(0,0,0,0.02)' }} contentStyle={{ borderRadius: "8px", border: "1px solid rgba(0,0,0,0.1)", padding: "4px 8px", fontSize: "12px" }} />
                    <Bar dataKey="candidates" name="Openings" fill="#F59E0B" radius={[0, 4, 4, 0]} barSize={12} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* User Management Database */}
        <div className="glass-card p-6 animate-fade-in-up delay-200 shadow-xl overflow-hidden border border-white/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-bold text-foreground flex items-center tracking-tight">
              <ShieldAlert className="text-gov-red mr-3 w-6 h-6" /> User Management Console
            </h3>
            
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              {/* Role Filter Buttons */}
              <div className="flex bg-muted/40 p-1 rounded-xl h-10 border border-border/50">
                {['all', 'candidate', 'agent', 'employer'].map(r => (
                  <Button 
                    key={r}
                    variant={filterRole === r ? 'default' : 'ghost'} 
                    onClick={() => setFilterRole(r)}
                    className={`text-xs h-8 px-3 rounded-lg capitalize ${filterRole === r ? 'bg-white text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    {r}
                  </Button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by username or email..." 
                  className="pl-9 rounded-xl bg-white/50 border-border/50 h-10 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border/50 bg-white/60 overflow-hidden shadow-inner">
            <Table>
              <TableHeader className="bg-muted/80 backdrop-blur-md">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-semibold text-foreground py-3">User</TableHead>
                  <TableHead className="font-semibold text-foreground py-3">Role</TableHead>
                  <TableHead className="hidden lg:table-cell font-semibold text-foreground py-3">Registered</TableHead>
                  <TableHead className="font-semibold text-foreground py-3">Status</TableHead>
                  <TableHead className="text-right font-semibold text-foreground py-3">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12 text-muted-foreground bg-white/30">
                      <div className="flex flex-col items-center justify-center">
                        <Users className="w-8 h-8 opacity-20 mb-2"/>
                        <p>No system accounts found matching your criteria.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsers.map((u) => (
                    <TableRow key={u.id} className="hover:bg-white/80 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10 border border-white shadow-sm">
                            <AvatarFallback className={`font-bold text-sm text-white ${
                              u.role === 'admin' ? 'bg-gov-red' : 
                              u.role === 'agent' ? 'bg-gov-green' : 
                              u.role === 'employer' ? 'bg-gov-orange' : 'bg-gov-blue'
                            }`}>
                              {u.username[0].toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-bold text-foreground text-sm tracking-tight">{u.username}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{u.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider
                          ${u.role === 'admin' ? 'bg-gov-red/10 text-gov-red' : 
                            u.role === 'agent' ? 'bg-gov-green/10 text-gov-green' : 
                            u.role === 'employer' ? 'bg-gov-orange/10 text-gov-orange' : 
                            'bg-gov-blue/10 text-gov-blue'}`}>
                          {u.role}
                        </span>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-xs text-muted-foreground font-medium">
                        {new Date(u.registeredAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          <div className={`w-2 h-2 rounded-full ${
                            u.status === 'active' ? 'bg-gov-green shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 
                            u.status === 'suspended' ? 'bg-gov-red' : 'bg-gov-amber animate-pulse'
                          }`}></div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{u.status}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 rounded-lg hover:bg-gov-purple/10 hover:text-gov-purple text-xs font-semibold">
                              Inspect <ArrowRight className="ml-1 w-3 h-3"/>
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md rounded-2xl glass-card border-white/20 p-0 overflow-hidden">
                            <div className="bg-mesh-gradient p-6 pb-12 relative">
                              <h2 className="text-xl font-bold text-white mb-1">Account Inspection</h2>
                              <p className="text-white/80 text-sm">System ID: {u.id}</p>
                            </div>
                            
                            <div className="p-6 pt-6 space-y-4">
                              <div className="flex items-center gap-4 bg-muted/40 p-4 rounded-xl border border-border/50 -mt-10 backdrop-blur-md relative z-10 shadow-lg">
                                 <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                                  <AvatarFallback className={`font-bold text-lg text-white ${u.role === 'candidate' ? 'bg-gov-blue' : 'bg-gov-green'}`}>
                                    {u.username[0].toUpperCase()}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-bold text-lg leading-none">{u.username}</p>
                                  <p className="text-sm text-muted-foreground">{u.email}</p>
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-3 mt-4">
                                <div className="p-3 bg-muted/30 rounded-xl border border-border/50"><p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Account Role</p><p className="font-bold capitalize">{u.role}</p></div>
                                <div className="p-3 bg-muted/30 rounded-xl border border-border/50"><p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Status</p><p className={`font-bold uppercase tracking-wide text-sm ${u.status === 'active' ? 'text-gov-green' : 'text-gov-red'}`}>{u.status}</p></div>
                              </div>
                              
                              <div className="pt-4 border-t border-border/50 flex gap-3">
                                <Button 
                                  className={`flex-1 rounded-xl shadow-lg shadow-black/5 ${u.status === 'active' ? 'bg-gov-red hover:bg-red-700 text-white' : 'bg-gov-green hover:bg-[#0ea569] text-white'}`} 
                                  onClick={() => toggleUserStatus(u.id, u.status)}
                                >
                                  {u.status === 'active' ? <><PauseCircle className="w-4 h-4 mr-2"/> Suspend Account</> : <><PlayCircle className="w-4 h-4 mr-2"/> Reactivate Account</>}
                                </Button>
                                <Button variant="outline" className="rounded-xl border-border/50 bg-white shadow-sm px-3">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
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

import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Shield, Globe, Sparkles, Users, ArrowRight, Eye, EyeOff, Landmark } from "lucide-react";

export function AuthPage() {
  const [_, setLocation] = useLocation();
  const { user, loginMutation, registerMutation } = useAuth();
  
  if (user) {
    setLocation(`/${user.role}-dashboard`);
    return null;
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex relative overflow-hidden">
      {/* Left side - Branding panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-mesh-hero text-white relative p-12 flex-col justify-between">
        {/* Floating orbs */}
        <div className="orb orb-blue w-72 h-72 -top-10 -left-10" />
        <div className="orb orb-purple w-56 h-56 bottom-20 right-10" />
        <div className="orb orb-cyan w-48 h-48 top-1/3 left-1/2" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="icon-gradient-blue text-white h-10 w-10 rounded-xl flex items-center justify-center">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-lg font-bold leading-tight">HP Overseas Job Portal</span>
              <span className="text-xs text-white/60">Government of Himachal Pradesh</span>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold mb-4 leading-tight">
            Your Gateway to{" "}
            <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
              Global Careers
            </span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed mb-12">
            Connect with verified employers and recruitment agents across 40+ countries. AI-powered matching ensures you find the perfect opportunity.
          </p>
          
          <div className="space-y-4">
            {[
              { icon: <Sparkles className="w-5 h-5" />, title: "AI-Powered Matching", desc: "94.2% accuracy in job-candidate matching" },
              { icon: <Shield className="w-5 h-5" />, title: "Government Verified", desc: "All agents verified under HPSEDC guidelines" },
              { icon: <Globe className="w-5 h-5" />, title: "Global Reach", desc: "Opportunities in 40+ countries worldwide" },
              { icon: <Users className="w-5 h-5" />, title: "15,000+ Candidates", desc: "Join India's fastest growing overseas job platform" },
            ].map((feature, index) => (
              <div key={index} className="flex items-start gap-4 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="icon-gradient-blue text-white w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{feature.title}</p>
                  <p className="text-white/50 text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative z-10 text-white/40 text-sm">
          © {new Date().getFullYear()} Government of Himachal Pradesh. All rights reserved.
        </div>
      </div>

      {/* Right side - Auth form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-mesh-gradient">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="icon-gradient-blue text-white h-9 w-9 rounded-xl flex items-center justify-center">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-lg font-bold text-foreground">HP Overseas Job Portal</span>
              <span className="text-xs text-muted-foreground">Government of Himachal Pradesh</span>
            </div>
          </div>

          <div className="glass-card-strong p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">Welcome</h2>
              <p className="text-muted-foreground text-sm mt-1">Sign in to your account or create a new one</p>
            </div>
            
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 rounded-xl bg-muted/50 p-1">
                <TabsTrigger value="login" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Login</TabsTrigger>
                <TabsTrigger value="register" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Register</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login">
                <LoginForm loginMutation={loginMutation} />
              </TabsContent>
              
              <TabsContent value="register">
                <RegisterForm registerMutation={registerMutation} />
              </TabsContent>
            </Tabs>
            
            <DevBypass />
          </div>
        </div>
      </div>
    </div>
  );
}

function LoginForm({ loginMutation }: { loginMutation: any }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ username, password });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="login-username" className="text-sm font-medium">Username</Label>
        <Input 
          id="login-username" 
          value={username} 
          onChange={e => setUsername(e.target.value)} 
          required 
          disabled={loginMutation.isPending}
          className="rounded-xl bg-muted/30 border-border/50 focus:border-gov-blue focus:ring-gov-blue/20 h-11"
          placeholder="Enter your username"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="login-password" className="text-sm font-medium">Password</Label>
        <div className="relative">
          <Input 
            id="login-password" 
            type={showPassword ? "text" : "password"} 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
            disabled={loginMutation.isPending}
            className="rounded-xl bg-muted/30 border-border/50 focus:border-gov-blue focus:ring-gov-blue/20 h-11 pr-10"
            placeholder="Enter your password"
          />
          <button 
            type="button" 
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>
      <Button type="submit" className="w-full bg-gov-blue hover:bg-gov-dark-blue text-white rounded-xl h-11 font-semibold" disabled={loginMutation.isPending}>
        {loginMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Sign In
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </form>
  );
}

function RegisterForm({ registerMutation }: { registerMutation: any }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<string>("candidate");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate({ username, password, email, role });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="reg-username" className="text-sm font-medium">Username</Label>
        <Input 
          id="reg-username" 
          value={username} 
          onChange={e => setUsername(e.target.value)} 
          required 
          disabled={registerMutation.isPending}
          className="rounded-xl bg-muted/30 border-border/50 focus:border-gov-blue h-11"
          placeholder="Choose a username"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="reg-email" className="text-sm font-medium">Email</Label>
        <Input 
          id="reg-email" 
          type="email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          required 
          disabled={registerMutation.isPending}
          className="rounded-xl bg-muted/30 border-border/50 focus:border-gov-blue h-11"
          placeholder="your@email.com"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="reg-password" className="text-sm font-medium">Password</Label>
        <div className="relative">
          <Input 
            id="reg-password" 
            type={showPassword ? "text" : "password"} 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
            disabled={registerMutation.isPending}
            className="rounded-xl bg-muted/30 border-border/50 focus:border-gov-blue h-11 pr-10"
            placeholder="Min 8 characters"
          />
          <button 
            type="button" 
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="reg-role" className="text-sm font-medium">I am a</Label>
        <Select value={role} onValueChange={setRole} disabled={registerMutation.isPending}>
          <SelectTrigger id="reg-role" className="rounded-xl bg-muted/30 border-border/50 h-11">
            <SelectValue placeholder="Select a role" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="candidate">🧑‍💼 Job Seeker (Candidate)</SelectItem>
            <SelectItem value="agent">🤝 Recruitment Agent</SelectItem>
            <SelectItem value="employer">🏢 Overseas Employer</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" className="w-full bg-gov-blue hover:bg-gov-dark-blue text-white rounded-xl h-11 font-semibold" disabled={registerMutation.isPending}>
        {registerMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Create Account
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </form>
  );
}

function DevBypass() {
  const [_, setLocation] = useLocation();
  const roles = [
    { role: "candidate", label: "👤 Candidate", color: "bg-gov-blue" },
    { role: "agent", label: "🤝 Agent", color: "bg-gov-green" },
    { role: "employer", label: "🏢 Employer", color: "bg-gov-orange" },
    { role: "admin", label: "🛡️ Admin", color: "bg-gov-purple" },
  ];
  
  const handleBypass = async (role: string) => {
    const res = await fetch("/api/auth/dev-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
    if (res.ok) {
      const user = await res.json();
      queryClient.setQueryData(["/api/auth/me"], user);
      setLocation(`/${role}-dashboard`);
    } else {
      console.error("Bypass failed");
    }
  };
  
  return (
    <div className="border-t border-border/50 pt-5 mt-5">
      <p className="text-xs text-center text-muted-foreground mb-3 font-medium tracking-wide uppercase">⚡ Quick Access (Dev Mode)</p>
      <div className="grid grid-cols-2 gap-2">
        {roles.map(r => (
          <Button key={r.role} type="button" onClick={() => handleBypass(r.role)}
            className={`${r.color} border-none text-white hover:opacity-90 rounded-xl text-xs h-10 w-full transition-all`}>
            {r.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

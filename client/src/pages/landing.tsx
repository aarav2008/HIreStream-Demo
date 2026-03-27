import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  User, Handshake, Building, TrendingUp, Users, Briefcase, CheckCircle, 
  Globe, Shield, Zap, ArrowRight, MapPin, DollarSign, Clock, Star,
  Sparkles, ChevronRight
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function LandingPage() {
  const [_, setLocation] = useLocation();
  const { user } = useAuth();

  const handleNavigate = () => {
    if (user) {
      setLocation(`/${user.role}-dashboard`);
    } else {
      setLocation("/auth");
    }
  };

  const stats = [
    { value: "15,000+", label: "Registered Candidates", icon: <Users className="w-5 h-5" />, gradient: "icon-gradient-blue" },
    { value: "2,500+", label: "Jobs Posted", icon: <Briefcase className="w-5 h-5" />, gradient: "icon-gradient-green" },
    { value: "850+", label: "Successful Placements", icon: <Handshake className="w-5 h-5" />, gradient: "icon-gradient-orange" },
    { value: "95%", label: "AI Match Accuracy", icon: <Sparkles className="w-5 h-5" />, gradient: "icon-gradient-purple" }
  ];

  const roleFeatures = [
    {
      role: "candidate",
      title: "Job Seekers",
      description: "Create your profile, browse opportunities, and get AI-powered job matches tailored to your skills.",
      icon: <User className="w-6 h-6" />,
      gradient: "icon-gradient-blue",
      glowClass: "glow-blue",
      features: [
        "Smart AI job matching",
        "Resume builder & optimizer", 
        "Interview preparation tools",
        "Real-time application tracking"
      ]
    },
    {
      role: "agent",
      title: "Recruitment Agents",
      description: "Access qualified candidates and manage recruitment workflows with powerful search tools.",
      icon: <Handshake className="w-6 h-6" />,
      gradient: "icon-gradient-green",
      glowClass: "glow-green",
      features: [
        "AI-powered candidate database",
        "Advanced search & filters",
        "Automated communication tools",
        "Performance & revenue analytics"
      ]
    },
    {
      role: "employer",
      title: "Overseas Employers",
      description: "Post jobs directly and collaborate with verified recruitment agents across India.",
      icon: <Building className="w-6 h-6" />,
      gradient: "icon-gradient-orange",
      glowClass: "glow-orange",
      features: [
        "Direct job posting & management",
        "Verified agent collaboration",
        "AI candidate screening",
        "Hiring analytics dashboard"
      ]
    }
  ];

  const featuredJobs = [
    { 
      title: "Senior Software Engineer", 
      company: "TechNova Solutions", 
      location: "Toronto, Canada", 
      salary: "CAD 95K – 130K", 
      tags: ["React", "Node.js", "AWS"],
      posted: "2d ago",
      applicants: 47
    },
    { 
      title: "Registered Nurse (ICU)", 
      company: "Royal Melbourne Hospital", 
      location: "Melbourne, Australia", 
      salary: "AUD 72K – 95K", 
      tags: ["ICU", "Critical Care", "AHPRA"],
      posted: "1d ago",
      applicants: 23
    },
    { 
      title: "Hospitality Manager", 
      company: "Jumeirah Hotels Group", 
      location: "Dubai, UAE", 
      salary: "AED 15K – 22K/mo", 
      tags: ["F&B", "Operations", "Luxury"],
      posted: "3d ago",
      applicants: 56
    },
    { 
      title: "Mechanical Engineer", 
      company: "Siemens Energy", 
      location: "Berlin, Germany", 
      salary: "EUR 55K – 75K", 
      tags: ["CAD", "FEA", "Manufacturing"],
      posted: "5h ago",
      applicants: 12
    }
  ];

  const steps = [
    { step: "01", title: "Create Your Profile", description: "Sign up and build your comprehensive professional profile", icon: <User className="w-5 h-5" /> },
    { step: "02", title: "AI Matches You", description: "Our AI engine analyzes your skills and finds perfect opportunities", icon: <Sparkles className="w-5 h-5" /> },
    { step: "03", title: "Apply & Interview", description: "Apply with one click and prepare with our interview tools", icon: <Zap className="w-5 h-5" /> },
    { step: "04", title: "Get Placed", description: "Receive your offer and start your international career", icon: <Globe className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen">
      {/* ═══ HERO SECTION ═══ */}
      <div className="relative bg-mesh-hero text-white overflow-hidden">
        {/* Floating orbs */}
        <div className="orb orb-blue w-96 h-96 -top-20 -left-20" />
        <div className="orb orb-purple w-72 h-72 top-40 right-10" />
        <div className="orb orb-cyan w-64 h-64 bottom-10 left-1/3" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 badge-glass text-white/90 mb-6 animate-fade-in-up">
              <Shield className="w-3.5 h-3.5" />
              <span>Government of Himachal Pradesh — Official Portal</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight animate-fade-in-up delay-100" data-testid="hero-title">
              Gateway to{" "}
              <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
                Global Opportunities
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200" data-testid="hero-subtitle">
              AI-powered platform connecting Himachali talent with overseas employment opportunities across 40+ countries
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
              <Button 
                onClick={handleNavigate}
                className="bg-white text-gray-900 px-8 py-6 text-lg font-semibold hover:bg-white/90 rounded-xl shadow-lg hover:shadow-xl transition-all"
                size="lg"
                data-testid="button-find-jobs"
              >
                <Sparkles className="mr-2 h-5 w-5 text-gov-blue" />
                Find Jobs Abroad
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                onClick={handleNavigate}
                variant="outline"
                className="border-white/30 text-white px-8 py-6 text-lg font-semibold hover:bg-white/10 rounded-xl backdrop-blur-sm"
                size="lg"
                data-testid="button-for-agents"
              >
                <Handshake className="mr-2 h-5 w-5" />
                For Recruitment Agents
              </Button>
            </div>
          </div>
        </div>
        
        {/* Bottom gradient fadeout */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* ═══ STATS SECTION ═══ */}
      <div className="relative -mt-12 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="stat-card p-6 text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 100 + 400}ms` }}
              data-testid={`stat-card-${index}`}
            >
              <div className={`${stat.gradient} text-white w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                {stat.icon}
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground mb-1" data-testid={`stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground" data-testid={`stat-label-${index}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ HOW IT WORKS ═══ */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From profile creation to placement — your journey to an international career in 4 simple steps
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center group">
              <div className="glass-card p-6 hover:shadow-lg transition-all">
                <div className="text-4xl font-bold text-gradient mb-4 opacity-30">
                  {step.step}
                </div>
                <div className="icon-gradient-blue text-white w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  {step.icon}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
              {index < 3 && (
                <div className="hidden md:block absolute top-1/2 -right-3 z-10">
                  <ChevronRight className="w-6 h-6 text-muted-foreground/30" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ═══ ROLE SELECTION ═══ */}
      <div className="bg-mesh-gradient py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="portal-selection-title">
              Choose Your Portal
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Whether you're seeking work abroad, recruiting talent, or hiring internationally — we've got you covered
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roleFeatures.map((roleFeature, index) => (
              <div 
                key={index}
                className="glass-card p-8 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-gov-blue"
                onClick={handleNavigate}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleNavigate();
                  }
                }}
                data-testid={`role-card-${roleFeature.role}`}
              >
                <div className={`${roleFeature.gradient} text-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {roleFeature.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3" data-testid={`role-title-${roleFeature.role}`}>
                  {roleFeature.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`role-description-${roleFeature.role}`}>
                  {roleFeature.description}
                </p>
                <ul className="space-y-3 mb-6">
                  {roleFeature.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground" data-testid={`role-feature-${roleFeature.role}-${featureIndex}`}>
                      <CheckCircle className="w-4 h-4 text-gov-green mr-2.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="ghost" 
                  className="w-full text-gov-blue hover:text-white hover:bg-gov-blue group-hover:translate-x-0 transition-all rounded-xl"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ FEATURED JOBS ═══ */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Featured Opportunities
            </h2>
            <p className="text-muted-foreground">Latest international job openings across industries</p>
          </div>
          <Button 
            onClick={handleNavigate}
            variant="outline" 
            className="hidden md:flex rounded-xl"
          >
            View All Jobs
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredJobs.map((job, index) => (
            <div key={index} className="glass-card p-6 group cursor-pointer" onClick={handleNavigate}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-foreground text-lg group-hover:text-gov-blue transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-muted-foreground">{job.company}</p>
                </div>
                <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                  {job.posted}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" /> {job.salary}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> {job.applicants} applicants
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="text-xs font-medium px-2.5 py-1 rounded-full bg-accent text-accent-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8 md:hidden">
          <Button onClick={handleNavigate} variant="outline" className="rounded-xl">
            View All Jobs
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* ═══ TRUST SECTION ═══ */}
      <div className="bg-mesh-gradient py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card-strong p-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-gov-green" />
              <span className="text-sm font-medium text-gov-green">Government Verified & Secure</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Trusted by the Government of Himachal Pradesh
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Licensed under HPSEDC with WCAG 2.1 AA+ accessibility compliance. All recruitment agents are verified 
              and the platform uses end-to-end encryption for your data safety.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-gov-green" /> SSL Encrypted</span>
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-gov-green" /> WCAG 2.1 AA+</span>
              <span className="flex items-center gap-2"><Star className="w-4 h-4 text-gov-amber" /> 4.8/5 User Rating</span>
              <span className="flex items-center gap-2"><Globe className="w-4 h-4 text-gov-blue" /> 40+ Countries</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

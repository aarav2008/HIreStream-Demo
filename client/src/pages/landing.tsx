import { useRole } from "@/hooks/use-role";
import { Button } from "@/components/ui/button";
import { User, Handshake, Building, TrendingUp, Users, Briefcase, CheckCircle } from "lucide-react";

export default function LandingPage() {
  const { setRole } = useRole();

  const stats = [
    { value: "15,000+", label: "Registered Candidates" },
    { value: "2,500+", label: "Jobs Posted" },
    { value: "850+", label: "Successful Placements" },
    { value: "95%", label: "Match Accuracy" }
  ];

  const roleFeatures = [
    {
      role: "candidate",
      title: "Job Seekers",
      description: "Create your profile, browse opportunities, and get AI-powered job matches",
      icon: <User className="text-2xl" />,
      color: "bg-gov-blue",
      features: [
        "Smart job matching",
        "Resume builder", 
        "Interview preparation",
        "Application tracking"
      ]
    },
    {
      role: "agent",
      title: "Recruitment Agents",
      description: "Access qualified candidates and manage recruitment workflows efficiently",
      icon: <Handshake className="text-2xl" />,
      color: "bg-gov-green",
      features: [
        "Candidate database",
        "Advanced search filters",
        "Communication tools",
        "Performance analytics"
      ]
    },
    {
      role: "employer",
      title: "Overseas Employers",
      description: "Post jobs directly and collaborate with recruitment agents",
      icon: <Building className="text-2xl" />,
      color: "bg-gov-orange",
      features: [
        "Direct job posting",
        "Agent collaboration",
        "Candidate screening",
        "Hiring analytics"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div 
        className="relative bg-gradient-to-r from-gov-blue to-gov-dark-blue text-white"
        style={{
          backgroundImage: "linear-gradient(rgba(13, 71, 161, 0.8), rgba(21, 101, 192, 0.8)), url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">
              Gateway to Global Opportunities
            </h2>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" data-testid="hero-subtitle">
              AI-powered platform connecting Himachali talent with overseas employment opportunities
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setRole("candidate")}
                className="bg-gov-orange text-white px-8 py-4 text-lg font-semibold hover:bg-orange-600"
                size="lg"
                data-testid="button-find-jobs"
              >
                <User className="mr-2 h-5 w-5" />
                Find Jobs Abroad
              </Button>
              <Button 
                onClick={() => setRole("agent")}
                variant="secondary"
                className="bg-white text-gov-blue px-8 py-4 text-lg font-semibold hover:bg-gray-100"
                size="lg"
                data-testid="button-for-agents"
              >
                <Handshake className="mr-2 h-5 w-5" />
                For Recruitment Agents
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Key Statistics */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg" data-testid={`stat-card-${index}`}>
                <div className="text-3xl font-bold text-gov-blue mb-2" data-testid={`stat-value-${index}`}>
                  {stat.value}
                </div>
                <div className="text-gray-600" data-testid={`stat-label-${index}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Role Selection */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900" data-testid="portal-selection-title">
            Choose Your Portal
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {roleFeatures.map((roleFeature, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => setRole(roleFeature.role as any)}
                data-testid={`role-card-${roleFeature.role}`}
              >
                <div className="text-center">
                  <div className={`${roleFeature.color} text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    {roleFeature.icon}
                  </div>
                  <h4 className="text-xl font-semibold mb-4" data-testid={`role-title-${roleFeature.role}`}>
                    {roleFeature.title}
                  </h4>
                  <p className="text-gray-600 mb-6" data-testid={`role-description-${roleFeature.role}`}>
                    {roleFeature.description}
                  </p>
                  <ul className="text-left text-sm text-gray-500 space-y-2">
                    {roleFeature.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center" data-testid={`role-feature-${roleFeature.role}-${featureIndex}`}>
                        <CheckCircle className="w-4 h-4 text-gov-green mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

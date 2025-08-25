import { JobCard } from "@/components/candidate/job-card";
import { ApplicationStatus } from "@/components/candidate/application-status";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { mockJobs, mockApplications } from "@/lib/mock-data";
import { 
  Briefcase, 
  Eye, 
  Star, 
  Calendar, 
  Edit, 
  FileText, 
  Search, 
  GraduationCap, 
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Bot,
  ClipboardList
} from "lucide-react";

export default function CandidateDashboard() {
  const candidate = {
    name: "Rahul Sharma",
    title: "Software Engineer | 5 years experience",
    profileComplete: 85,
    applications: 12,
    profileViews: 47,
    matchScore: 95,
    interviews: 3
  };

  const recommendedJobs = mockJobs.slice(0, 3);
  const applications = mockApplications;

  const profileSections = [
    { name: "Basic Info", completed: true },
    { name: "Work Experience", completed: true },
    { name: "Skills Assessment", completed: true },
    { name: "Documents", completed: false }
  ];

  const quickActions = [
    { icon: <FileText className="w-5 h-5" />, label: "Download Resume", color: "text-gov-blue" },
    { icon: <Search className="w-5 h-5" />, label: "Browse All Jobs", color: "text-gov-green" },
    { icon: <GraduationCap className="w-5 h-5" />, label: "Interview Prep", color: "text-gov-orange" },
    { icon: <TrendingUp className="w-5 h-5" />, label: "View Analytics", color: "text-gov-amber" }
  ];

  const recentMessages = [
    {
      sender: "TechCorp Recruitment",
      message: "Interview confirmation received",
      time: "2h",
      initial: "HR",
      color: "bg-gov-blue"
    },
    {
      sender: "Global Recruitment Agent",
      message: "New opportunity matching your profile",
      time: "1d",
      initial: "AG",
      color: "bg-gov-green"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Dashboard Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex items-center space-x-4">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
              alt="Candidate Profile" 
              className="w-16 h-16 rounded-full object-cover"
              data-testid="candidate-profile-image"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900" data-testid="candidate-name">
                {candidate.name}
              </h2>
              <p className="text-gray-600" data-testid="candidate-title">
                {candidate.title}
              </p>
              <div className="flex items-center mt-2">
                <span className="bg-gov-green text-white px-2 py-1 rounded text-xs" data-testid="profile-status">
                  Profile Complete
                </span>
                <span className="ml-2 text-sm text-gray-500" data-testid="last-updated">
                  Last updated: Today
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 md:mt-0">
            <Button 
              className="bg-gov-blue text-white hover:bg-gov-dark-blue"
              data-testid="button-edit-profile"
            >
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-applications">
          <div className="flex items-center">
            <div className="bg-gov-blue text-white p-3 rounded-lg">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{candidate.applications}</p>
              <p className="text-gray-600 text-sm">Active Applications</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-profile-views">
          <div className="flex items-center">
            <div className="bg-gov-green text-white p-3 rounded-lg">
              <Eye className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{candidate.profileViews}</p>
              <p className="text-gray-600 text-sm">Profile Views</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-match-score">
          <div className="flex items-center">
            <div className="bg-gov-orange text-white p-3 rounded-lg">
              <Star className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{candidate.matchScore}%</p>
              <p className="text-gray-600 text-sm">Match Score</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-interviews">
          <div className="flex items-center">
            <div className="bg-gov-amber text-white p-3 rounded-lg">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{candidate.interviews}</p>
              <p className="text-gray-600 text-sm">Interviews Scheduled</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Job Recommendations */}
        <div className="lg:col-span-2">
          {/* AI Recommendations */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center" data-testid="ai-recommendations-title">
                <Bot className="text-gov-blue mr-2" />
                AI Job Recommendations
              </h3>
              <Button variant="ghost" className="text-gov-blue hover:text-gov-dark-blue text-sm" data-testid="button-view-all-jobs">
                View All
              </Button>
            </div>
            
            <div className="space-y-4">
              {recommendedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>

          {/* Application Status */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center" data-testid="application-status-title">
              <ClipboardList className="text-gov-blue mr-2" />
              Application Status
            </h3>
            <div className="space-y-4">
              {applications.map((application) => (
                <ApplicationStatus key={application.id} application={application} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Profile & Actions */}
        <div className="lg:col-span-1">
          {/* Profile Completion */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="profile-completion-title">
              Profile Completion
            </h3>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Progress</span>
                <span className="font-semibold" data-testid="profile-completion-percentage">
                  {candidate.profileComplete}%
                </span>
              </div>
              <Progress value={candidate.profileComplete} className="h-2" data-testid="profile-completion-progress" />
            </div>
            <div className="space-y-3">
              {profileSections.map((section, index) => (
                <div key={index} className="flex items-center justify-between" data-testid={`profile-section-${index}`}>
                  <span className="text-sm text-gray-600">{section.name}</span>
                  {section.completed ? (
                    <CheckCircle className="w-4 h-4 text-gov-green" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-gov-amber" />
                  )}
                </div>
              ))}
            </div>
            <Button 
              className="w-full bg-gov-blue text-white hover:bg-gov-dark-blue mt-4"
              data-testid="button-complete-profile"
            >
              Complete Profile
            </Button>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="quick-actions-title">
              Quick Actions
            </h3>
            <div className="space-y-3">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                  data-testid={`quick-action-${index}`}
                >
                  <span className={action.color}>{action.icon}</span>
                  <span className="ml-3">{action.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Recent Messages */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="recent-messages-title">
              Recent Messages
            </h3>
            <div className="space-y-3">
              {recentMessages.map((message, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg" data-testid={`message-${index}`}>
                  <div className={`w-8 h-8 ${message.color} text-white rounded-full flex items-center justify-center text-sm`}>
                    {message.initial}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{message.sender}</p>
                    <p className="text-xs text-gray-600">{message.message}</p>
                  </div>
                  <span className="text-xs text-gray-500">{message.time}</span>
                </div>
              ))}
            </div>
            <Button 
              variant="ghost" 
              className="w-full text-center text-gov-blue hover:text-gov-dark-blue text-sm mt-3"
              data-testid="button-view-all-messages"
            >
              View All Messages
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { JobPostingCard } from "@/components/employer/job-posting-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { mockJobs, mockEmployers, mockAgents } from "@/lib/mock-data";
import { 
  Briefcase, 
  UserCheck, 
  Handshake, 
  Clock, 
  Plus, 
  Users,
  Settings,
  Search,
  Calendar,
  File,
  Building
} from "lucide-react";

export default function EmployerDashboard() {
  const employer = mockEmployers[0];
  
  const employerStats = {
    activeJobs: 23,
    applicationsReceived: 456,
    successfulHires: 45,
    avgHireTime: 12
  };

  const employerJobs = mockJobs.slice(0, 2).map(job => ({
    ...job,
    applicationsCount: Math.floor(Math.random() * 100) + 20,
    shortlistedCount: Math.floor(Math.random() * 30) + 10,
    interviewedCount: Math.floor(Math.random() * 15) + 5
  }));

  const partnerAgents = mockAgents.slice(0, 3).map((agent, index) => ({
    ...agent,
    shortName: agent.agencyName.split(' ').map(word => word[0]).join(''),
    color: index === 0 ? "bg-gov-blue" : index === 1 ? "bg-gov-green" : "bg-gov-orange",
    status: index < 2 ? "Active" : "Partner"
  }));

  const quickActions = [
    { icon: <Plus className="w-5 h-5" />, label: "Create Job Posting", color: "text-gov-blue" },
    { icon: <Search className="w-5 h-5" />, label: "Browse Candidates", color: "text-gov-green" },
    { icon: <Calendar className="w-5 h-5" />, label: "Schedule Interviews", color: "text-gov-orange" },
    { icon: <File className="w-5 h-5" />, label: "Manage Contracts", color: "text-gov-amber" }
  ];

  const recentApplications = [
    {
      id: "1",
      name: "Rajesh Kumar",
      job: "Senior Software Engineer",
      experience: "5 years experience • React, Node.js",
      matchScore: 95,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50"
    },
    {
      id: "2", 
      name: "Anita Verma",
      job: "Data Scientist",
      experience: "4 years experience • Python, ML",
      matchScore: 88,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50"
    },
    {
      id: "3",
      name: "Sanjay Gupta", 
      job: "DevOps Engineer",
      experience: "6 years experience • AWS, Docker",
      matchScore: 92,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50"
    }
  ];

  const hiringPipeline = [
    { stage: "Applications", count: 456, width: 100 },
    { stage: "Screening", count: 89, width: 65 },
    { stage: "Interviews", count: 34, width: 35 },
    { stage: "Offers", count: 12, width: 15 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Employer Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex items-center space-x-4">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
              alt="Company Logo" 
              className="w-16 h-16 rounded-lg object-cover"
              data-testid="employer-logo"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900" data-testid="employer-name">
                {employer.companyName}
              </h2>
              <p className="text-gray-600" data-testid="employer-industry">
                {employer.industry}
              </p>
              <div className="flex items-center mt-2">
                <span className="bg-gov-green text-white px-2 py-1 rounded text-xs" data-testid="employer-status">
                  Verified Employer
                </span>
                <span className="ml-2 text-sm text-gray-500" data-testid="employer-location">
                  {employer.location}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <Button 
              className="bg-gov-blue text-white hover:bg-gov-dark-blue"
              data-testid="button-post-job"
            >
              <Plus className="mr-2 h-4 w-4" />
              Post Job
            </Button>
            <Button 
              variant="outline"
              data-testid="button-find-agents"
            >
              <Users className="mr-2 h-4 w-4" />
              Find Agents
            </Button>
          </div>
        </div>
      </div>

      {/* Employer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-active-jobs">
          <div className="flex items-center">
            <div className="bg-gov-blue text-white p-3 rounded-lg">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{employerStats.activeJobs}</p>
              <p className="text-gray-600 text-sm">Active Job Posts</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-applications">
          <div className="flex items-center">
            <div className="bg-gov-green text-white p-3 rounded-lg">
              <UserCheck className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{employerStats.applicationsReceived}</p>
              <p className="text-gray-600 text-sm">Applications Received</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-hires">
          <div className="flex items-center">
            <div className="bg-gov-orange text-white p-3 rounded-lg">
              <Handshake className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{employerStats.successfulHires}</p>
              <p className="text-gray-600 text-sm">Successful Hires</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-hire-time">
          <div className="flex items-center">
            <div className="bg-gov-amber text-white p-3 rounded-lg">
              <Clock className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{employerStats.avgHireTime}</p>
              <p className="text-gray-600 text-sm">Days Avg Hire Time</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Job Management */}
        <div className="lg:col-span-2">
          {/* Active Jobs */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center" data-testid="active-jobs-title">
                <Briefcase className="text-gov-blue mr-2" />
                Active Job Postings
              </h3>
              <Button 
                className="bg-gov-blue text-white hover:bg-gov-dark-blue"
                size="sm"
                data-testid="button-new-job"
              >
                <Plus className="mr-2 h-4 w-4" />
                New Job
              </Button>
            </div>
            
            <div className="space-y-4">
              {employerJobs.map((job) => (
                <JobPostingCard key={job.id} job={job} />
              ))}
            </div>
          </div>

          {/* Recent Applications */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center" data-testid="recent-applications-title">
              <Users className="text-gov-green mr-2" />
              Recent Applications
            </h3>
            
            <div className="space-y-4">
              {recentApplications.map((application) => (
                <div 
                  key={application.id} 
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                  data-testid={`application-${application.id}`}
                >
                  <div className="flex items-center space-x-4">
                    <img 
                      src={application.avatar} 
                      alt="Applicant" 
                      className="w-12 h-12 rounded-full object-cover"
                      data-testid={`applicant-avatar-${application.id}`}
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900" data-testid={`applicant-name-${application.id}`}>
                        {application.name}
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid={`applicant-job-${application.id}`}>
                        Applied for: {application.job}
                      </p>
                      <p className="text-gray-500 text-xs" data-testid={`applicant-experience-${application.id}`}>
                        {application.experience}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span 
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        application.matchScore >= 95 ? "bg-gov-green text-white" : 
                        application.matchScore >= 90 ? "bg-gov-orange text-white" : "bg-gov-amber text-white"
                      }`}
                      data-testid={`applicant-match-${application.id}`}
                    >
                      {application.matchScore}% Match
                    </span>
                    <Button 
                      className="bg-gov-blue text-white hover:bg-gov-dark-blue"
                      size="sm"
                      data-testid={`button-review-${application.id}`}
                    >
                      Review
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Employer Tools */}
        <div className="lg:col-span-1">
          {/* Partner Agents */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="partner-agents-title">
              Partner Recruitment Agents
            </h3>
            <div className="space-y-3">
              {partnerAgents.map((agent, index) => (
                <div 
                  key={agent.id} 
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                  data-testid={`partner-agent-${index}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${agent.color} text-white rounded-full flex items-center justify-center text-sm`}>
                      {agent.shortName}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{agent.agencyName.split(' ').slice(0, 2).join(' ')}</p>
                      <p className="text-gray-600 text-xs">{agent.placements} placements</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ${
                    agent.status === "Active" ? "bg-gov-green text-white" : "bg-gov-blue text-white"
                  }`}>
                    {agent.status}
                  </span>
                </div>
              ))}
            </div>
            <Button 
              variant="ghost" 
              className="w-full text-center text-gov-blue hover:text-gov-dark-blue text-sm mt-3"
              data-testid="button-find-more-agents"
            >
              Find More Agents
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

          {/* Hiring Pipeline */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="hiring-pipeline-title">
              Hiring Pipeline
            </h3>
            <div className="space-y-4">
              {hiringPipeline.map((stage, index) => (
                <div key={index} data-testid={`pipeline-stage-${index}`}>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{stage.stage}</span>
                    <span className="font-semibold text-gov-blue">{stage.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className={`h-2 rounded-full ${
                        index === 0 ? "bg-gov-blue" : 
                        index === 1 ? "bg-gov-orange" : 
                        index === 2 ? "bg-gov-green" : "bg-gov-amber"
                      }`}
                      style={{ width: `${stage.width}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

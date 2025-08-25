import { CandidateCard } from "@/components/agent/candidate-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockCandidates, mockJobs, mockAgents } from "@/lib/mock-data";
import { 
  Users, 
  Briefcase, 
  Handshake, 
  Star, 
  Search, 
  Plus, 
  Settings,
  Download,
  Calendar,
  BarChart3,
  Bell
} from "lucide-react";

export default function AgentDashboard() {
  const agent = mockAgents[0];
  
  const agentStats = {
    totalCandidates: 1247,
    activeJobs: 89,
    placements: 234,
    rating: 4.8
  };

  const activeJobs = [
    { id: "1", title: "Senior Developer", company: "TechCorp Canada", applications: 47, status: "Active" },
    { id: "2", title: "Data Analyst", company: "Analytics Pro Australia", applications: 23, status: "Active" },
    { id: "3", title: "Project Manager", company: "Global Solutions UAE", applications: 15, status: "Review" }
  ];

  const quickTools = [
    { icon: <Plus className="w-5 h-5" />, label: "Post New Job", color: "text-gov-blue" },
    { icon: <Download className="w-5 h-5" />, label: "Export Candidates", color: "text-gov-green" },
    { icon: <Calendar className="w-5 h-5" />, label: "Schedule Interview", color: "text-gov-orange" },
    { icon: <BarChart3 className="w-5 h-5" />, label: "View Reports", color: "text-gov-amber" }
  ];

  const recentActivity = [
    { type: "new", message: "New candidate: Rahul Sharma applied", time: "2h", color: "bg-gov-green" },
    { type: "job", message: "Job posted: DevOps Engineer", time: "4h", color: "bg-gov-blue" },
    { type: "interview", message: "Interview scheduled with Priya", time: "1d", color: "bg-gov-orange" },
    { type: "update", message: "Profile updated: Global Tech", time: "2d", color: "bg-gov-amber" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Agent Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex items-center space-x-4">
            <img 
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
              alt="Agency Logo" 
              className="w-16 h-16 rounded-lg object-cover"
              data-testid="agent-logo"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900" data-testid="agent-name">
                {agent.agencyName}
              </h2>
              <p className="text-gray-600" data-testid="agent-type">Premium Recruitment Partner</p>
              <div className="flex items-center mt-2">
                <span className="bg-gov-green text-white px-2 py-1 rounded text-xs" data-testid="agent-status">
                  Verified Agent
                </span>
                <span className="ml-2 text-sm text-gray-500" data-testid="agent-license">
                  License: {agent.licenseNumber}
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
              data-testid="button-settings"
            >
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Agent Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-total-candidates">
          <div className="flex items-center">
            <div className="bg-gov-blue text-white p-3 rounded-lg">
              <Users className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{agentStats.totalCandidates.toLocaleString()}</p>
              <p className="text-gray-600 text-sm">Total Candidates</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-active-jobs">
          <div className="flex items-center">
            <div className="bg-gov-green text-white p-3 rounded-lg">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{agentStats.activeJobs}</p>
              <p className="text-gray-600 text-sm">Active Jobs</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-placements">
          <div className="flex items-center">
            <div className="bg-gov-orange text-white p-3 rounded-lg">
              <Handshake className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{agentStats.placements}</p>
              <p className="text-gray-600 text-sm">Successful Placements</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm" data-testid="stat-rating">
          <div className="flex items-center">
            <div className="bg-gov-amber text-white p-3 rounded-lg">
              <Star className="w-5 h-5" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{agentStats.rating}</p>
              <p className="text-gray-600 text-sm">Rating Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Candidate Search */}
        <div className="lg:col-span-2">
          {/* Search Interface */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center" data-testid="search-title">
              <Search className="text-gov-blue mr-2" />
              AI-Powered Candidate Search
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Title/Skills</label>
                <Input 
                  placeholder="e.g. Software Engineer, React" 
                  data-testid="input-job-skills"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                <Select data-testid="select-experience">
                  <SelectTrigger>
                    <SelectValue placeholder="Any Experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any Experience</SelectItem>
                    <SelectItem value="0-2">0-2 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5+">5+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Country</label>
                <Select data-testid="select-country">
                  <SelectTrigger>
                    <SelectValue placeholder="Any Country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any Country</SelectItem>
                    <SelectItem value="canada">Canada</SelectItem>
                    <SelectItem value="australia">Australia</SelectItem>
                    <SelectItem value="uae">UAE</SelectItem>
                    <SelectItem value="uk">UK</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <Button 
              className="bg-gov-blue text-white hover:bg-gov-dark-blue"
              data-testid="button-search-candidates"
            >
              <Search className="mr-2 h-4 w-4" />
              Search Candidates
            </Button>
          </div>

          {/* Search Results */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900" data-testid="matching-candidates-title">
                Matching Candidates
              </h3>
              <span className="text-gray-600 text-sm" data-testid="results-count">
                {mockCandidates.length.toLocaleString()} results found
              </span>
            </div>
            
            <div className="space-y-4">
              {mockCandidates.slice(0, 3).map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))}
            </div>
            
            {/* Pagination */}
            <div className="flex justify-center mt-8">
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" data-testid="button-previous">Previous</Button>
                <Button className="bg-gov-blue text-white" size="sm" data-testid="button-page-1">1</Button>
                <Button variant="outline" size="sm" data-testid="button-page-2">2</Button>
                <Button variant="outline" size="sm" data-testid="button-page-3">3</Button>
                <Button variant="outline" size="sm" data-testid="button-next">Next</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Agent Tools */}
        <div className="lg:col-span-1">
          {/* Active Jobs */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="active-jobs-title">
              Active Job Postings
            </h3>
            <div className="space-y-3">
              {activeJobs.map((job, index) => (
                <div key={job.id} className="border border-gray-200 rounded-lg p-3" data-testid={`active-job-${index}`}>
                  <h4 className="font-medium text-gray-900 text-sm">{job.title}</h4>
                  <p className="text-gray-600 text-xs">{job.company}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-500">{job.applications} applications</span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      job.status === "Active" ? "bg-gov-green text-white" : 
                      job.status === "Review" ? "bg-gov-amber text-white" : "bg-gov-blue text-white"
                    }`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button 
              variant="ghost" 
              className="w-full text-center text-gov-blue hover:text-gov-dark-blue text-sm mt-3"
              data-testid="button-view-all-jobs"
            >
              View All Jobs
            </Button>
          </div>

          {/* Quick Tools */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="quick-tools-title">
              Quick Tools
            </h3>
            <div className="space-y-3">
              {quickTools.map((tool, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                  data-testid={`quick-tool-${index}`}
                >
                  <span className={tool.color}>{tool.icon}</span>
                  <span className="ml-3">{tool.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="recent-activity-title">
              Recent Activity
            </h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 text-sm" data-testid={`activity-${index}`}>
                  <div className={`w-2 h-2 ${activity.color} rounded-full`}></div>
                  <span className="text-gray-600 flex-1">{activity.message}</span>
                  <span className="text-gray-400 text-xs">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { MetricsCard } from "@/components/admin/metrics-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { mockSystemMetrics } from "@/lib/mock-data";
import { 
  Users, 
  Briefcase, 
  Handshake, 
  Building, 
  Download, 
  Settings,
  UserCheck,
  BarChart3,
  Shield,
  Database,
  Bell,
  TrendingUp,
  Activity
} from "lucide-react";

export default function AdminDashboard() {
  const metrics = mockSystemMetrics;

  const systemHealth = [
    { name: "API Response Time", status: "Excellent", color: "text-gov-green" },
    { name: "Database Performance", status: "Optimal", color: "text-gov-green" },
    { name: "AI Model Status", status: "Active", color: "text-gov-blue" },
    { name: "Security Status", status: "Secure", color: "text-gov-green" },
    { name: "Backup Status", status: "Current", color: "text-gov-green" }
  ];

  const adminActions = [
    { icon: <UserCheck className="w-5 h-5" />, label: "Verify New Agents", color: "text-gov-blue" },
    { icon: <BarChart3 className="w-5 h-5" />, label: "Generate Reports", color: "text-gov-green" },
    { icon: <Settings className="w-5 h-5" />, label: "System Settings", color: "text-gov-orange" },
    { icon: <Shield className="w-5 h-5" />, label: "Security Audit", color: "text-gov-amber" },
    { icon: <Database className="w-5 h-5" />, label: "Backup System", color: "text-gray-600" }
  ];

  const pendingApprovals = [
    { type: "Agent Verifications", count: 12, color: "bg-yellow-50 border-yellow-200", buttonColor: "bg-gov-blue" },
    { type: "Employer Applications", count: 8, color: "bg-blue-50 border-blue-200", buttonColor: "bg-gov-green" },
    { type: "Reported Issues", count: 3, color: "bg-red-50 border-red-200", buttonColor: "bg-gov-red" }
  ];

  const systemActivity = [
    {
      type: "New recruitment agent verified",
      message: "TechConnect Solutions approved for platform",
      time: "2 hours ago",
      color: "bg-gov-green"
    },
    {
      type: "Bulk candidate registration",
      message: "247 new candidates added from Kangra employment exchange",
      time: "6 hours ago",
      color: "bg-gov-blue"
    },
    {
      type: "AI model update deployed",
      message: "Matching algorithm improved with 2.3% accuracy increase",
      time: "1 day ago",
      color: "bg-gov-orange"
    },
    {
      type: "System maintenance completed",
      message: "Database optimization and security updates applied",
      time: "2 days ago",
      color: "bg-gov-amber"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Admin Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900" data-testid="admin-dashboard-title">
              HP Overseas Job Portal - Admin Dashboard
            </h2>
            <p className="text-gray-600" data-testid="admin-dashboard-subtitle">
              Government of Himachal Pradesh • System Administration
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <Button 
              className="bg-gov-blue text-white hover:bg-gov-dark-blue"
              data-testid="button-export-report"
            >
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button 
              variant="outline"
              data-testid="button-system-settings"
            >
              <Settings className="mr-2 h-4 w-4" />
              System Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <MetricsCard
          title="Total Candidates"
          value={metrics.totalCandidates}
          growth={metrics.monthlyGrowth.candidates}
          icon={<Users className="w-5 h-5" />}
          colorClass="bg-gov-blue"
        />
        <MetricsCard
          title="Active Jobs"
          value={metrics.totalJobs}
          growth={metrics.monthlyGrowth.jobs}
          icon={<Briefcase className="w-5 h-5" />}
          colorClass="bg-gov-green"
        />
        <MetricsCard
          title="Placements"
          value={metrics.totalPlacements}
          growth={metrics.monthlyGrowth.placements}
          icon={<Handshake className="w-5 h-5" />}
          colorClass="bg-gov-orange"
        />
        <MetricsCard
          title="Active Agents"
          value={metrics.totalAgents}
          growth={metrics.monthlyGrowth.agents}
          icon={<Building className="w-5 h-5" />}
          colorClass="bg-gov-amber"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Analytics */}
        <div className="lg:col-span-2">
          {/* System Performance */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center" data-testid="platform-analytics-title">
              <TrendingUp className="text-gov-blue mr-2" />
              Platform Analytics
            </h3>
            
            {/* AI Matching Performance */}
            <div className="mb-8">
              <h4 className="text-lg font-medium text-gray-900 mb-4" data-testid="ai-performance-title">
                AI Matching Performance
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg text-center" data-testid="ai-match-accuracy">
                  <p className="text-2xl font-bold text-gov-green">{metrics.aiPerformance.matchAccuracy}%</p>
                  <p className="text-gray-600 text-sm">Match Accuracy</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center" data-testid="ai-response-time">
                  <p className="text-2xl font-bold text-gov-blue">{metrics.aiPerformance.responseTime}s</p>
                  <p className="text-gray-600 text-sm">Avg Response Time</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center" data-testid="ai-matches-generated">
                  <p className="text-2xl font-bold text-gov-orange">{metrics.aiPerformance.matchesGenerated.toLocaleString()}</p>
                  <p className="text-gray-600 text-sm">Matches Generated</p>
                </div>
              </div>
            </div>

            {/* Geographic Distribution */}
            <div className="mb-8">
              <h4 className="text-lg font-medium text-gray-900 mb-4" data-testid="geographic-distribution-title">
                Candidate Distribution by District
              </h4>
              <div className="space-y-3">
                {metrics.districtDistribution.map((district, index) => (
                  <div key={index} className="flex justify-between items-center" data-testid={`district-${index}`}>
                    <span className="text-gray-700">{district.district}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            index === 0 ? "bg-gov-blue" : 
                            index === 1 ? "bg-gov-green" : 
                            index === 2 ? "bg-gov-orange" :
                            index === 3 ? "bg-gov-amber" : "bg-gray-400"
                          }`}
                          style={{ width: `${district.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-gray-600 text-sm">{district.candidates.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Job Categories */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4" data-testid="top-skills-title">
                Most In-Demand Skills
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {metrics.topSkills.map((skill, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded-lg text-center" data-testid={`skill-${index}`}>
                    <p className="font-semibold text-gray-900">{skill.skill}</p>
                    <p className={`text-sm ${
                      index === 0 ? "text-gov-blue" : 
                      index === 1 ? "text-gov-green" : 
                      index === 2 ? "text-gov-orange" : "text-gov-amber"
                    }`}>
                      {skill.candidates.toLocaleString()} candidates
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent System Activity */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center" data-testid="system-activity-title">
              <Activity className="text-gov-orange mr-2" />
              Recent System Activity
            </h3>
            
            <div className="space-y-4">
              {systemActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg" data-testid={`system-activity-${index}`}>
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 ${activity.color} rounded-full`}></div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.type}</p>
                      <p className="text-gray-600 text-sm">{activity.message}</p>
                    </div>
                  </div>
                  <span className="text-gray-500 text-sm">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Controls */}
        <div className="lg:col-span-1">
          {/* System Health */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="system-health-title">
              System Health
            </h3>
            <div className="space-y-4">
              {systemHealth.map((item, index) => (
                <div key={index} className="flex justify-between items-center" data-testid={`health-item-${index}`}>
                  <span className="text-gray-700">{item.name}</span>
                  <span className={`font-semibold ${item.color}`}>{item.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="admin-actions-title">
              Admin Actions
            </h3>
            <div className="space-y-3">
              {adminActions.map((action, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                  data-testid={`admin-action-${index}`}
                >
                  <span className={action.color}>{action.icon}</span>
                  <span className="ml-3">{action.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Pending Approvals */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="pending-approvals-title">
              Pending Approvals
            </h3>
            <div className="space-y-3">
              {pendingApprovals.map((approval, index) => (
                <div 
                  key={index} 
                  className={`flex items-center justify-between p-3 ${approval.color} border rounded-lg`}
                  data-testid={`pending-approval-${index}`}
                >
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{approval.type}</p>
                    <p className="text-gray-600 text-xs">{approval.count} pending</p>
                  </div>
                  <Button 
                    className={`${approval.buttonColor} text-white px-2 py-1 text-xs`}
                    size="sm"
                    data-testid={`button-review-${index}`}
                  >
                    {index === 2 ? "Urgent" : "Review"}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

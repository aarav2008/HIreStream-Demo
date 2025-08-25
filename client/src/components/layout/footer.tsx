export function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">HP Overseas Job Portal</h3>
            <p className="text-gray-400 text-sm">
              Empowering Himachali talent with global opportunities through AI-driven matching.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">For Candidates</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white" data-testid="link-find-jobs">Find Jobs</a></li>
              <li><a href="#" className="hover:text-white" data-testid="link-resume-builder">Resume Builder</a></li>
              <li><a href="#" className="hover:text-white" data-testid="link-interview-prep">Interview Prep</a></li>
              <li><a href="#" className="hover:text-white" data-testid="link-success-stories">Success Stories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">For Employers</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white" data-testid="link-post-jobs">Post Jobs</a></li>
              <li><a href="#" className="hover:text-white" data-testid="link-find-candidates">Find Candidates</a></li>
              <li><a href="#" className="hover:text-white" data-testid="link-partner-program">Partner Program</a></li>
              <li><a href="#" className="hover:text-white" data-testid="link-pricing">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white" data-testid="link-help-center">Help Center</a></li>
              <li><a href="#" className="hover:text-white" data-testid="link-contact-us">Contact Us</a></li>
              <li><a href="#" className="hover:text-white" data-testid="link-privacy-policy">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white" data-testid="link-terms-of-service">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Government of Himachal Pradesh. All rights reserved. | Built with AI-first technology</p>
        </div>
      </div>
    </footer>
  );
}

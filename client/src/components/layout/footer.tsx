import { Link } from "wouter";
import { Landmark, Mail, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gov-navy text-white/80 mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="icon-gradient-blue text-white h-9 w-9 rounded-xl flex items-center justify-center">
                <Landmark className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold text-white leading-tight">HP Overseas Job Portal</span>
                <span className="text-[11px] text-white/40">Govt. of Himachal Pradesh</span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              AI-powered platform empowering Himachali talent with global career opportunities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-white/40">
              <li><Link href="/" className="hover:text-white transition-colors" data-testid="link-home">Home</Link></li>
              <li><Link href="/auth" className="hover:text-white transition-colors" data-testid="link-login">Login / Register</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Browse Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">For Agents</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Support</h4>
            <ul className="space-y-2.5 text-sm text-white/40">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-contact-us">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-privacy-policy">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accessibility</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-white/40">
              <p className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                support@hpjobportal.gov.in
              </p>
              <p className="flex items-start gap-2">
                <ExternalLink className="w-4 h-4 mt-0.5 flex-shrink-0" />
                HPSEDC, IT Bhawan, Shimla
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-xs">
          <p>&copy; {new Date().getFullYear()} Government of Himachal Pradesh. All rights reserved.</p>
          <p>Built with AI-first technology • WCAG 2.1 AA+ Compliant</p>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "wouter";
import { MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-20 pb-10 border-t border-secondary-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <img src="/logo.jpg" alt="Chakam Wisdom logo" className="h-10 w-10 rounded-full object-cover" />
              <span className="font-serif font-semibold text-xl tracking-tight text-white">
                Chakam Wisdom
              </span>
            </Link>
            <p className="text-sm text-secondary-foreground/70 leading-relaxed max-w-xs">
              Precision translation and cultural localization for global enterprises, legal institutions, and healthcare providers.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6 tracking-wide text-sm uppercase">Head Office</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-secondary-foreground/70">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>〒343-0851<br />埼玉県越谷市七左町1-210-5<br />Koshigaya-shi, Saitama, Japan</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6 tracking-wide text-sm uppercase">Specialties</h4>
            <ul className="space-y-3 text-sm text-secondary-foreground/70">
              <li><a href="#" className="hover:text-primary transition-colors">Legal Translation & eDiscovery</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Medical Device Localization</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Clinical Trial Documentation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Financial Reporting</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Corporate Communications</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6 tracking-wide text-sm uppercase">Contact</h4>
            <ul className="space-y-4 text-sm text-secondary-foreground/70">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:inquiries@linguabridge.com" className="hover:text-primary transition-colors">inquiries@linguabridge.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" />
                <a href="tel:+18005550199" className="hover:text-primary transition-colors">+1 (800) 555-0199</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-secondary-foreground/50">
            &copy; {new Date().getFullYear()} Chakam Wisdom Translation Firm. All rights reserved. ISO 17100:2015 Certified.
          </p>
          <div className="flex gap-6 text-xs text-secondary-foreground/50">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Confidentiality</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

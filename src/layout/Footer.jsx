import { BsFacebook, BsGithub, BsLinkedin } from "react-icons/bs";

const social = [
  {
    icon: BsGithub,
    href: "https://github.com/saballeroemman",
    label: "Github",
  },
  {
    icon: BsLinkedin,
    href: "https://www.linkedin.com/in/emmanuel-saballero-689bb7190/",
    label: "LinkedIn",
  },
  {
    icon: BsFacebook,
    href: "https://www.facebook.com/emnlsblro",
    label: "Facebook",
  },
  
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#" className="text-xl font-bold tracking-tight">
              ES<span className="text-primary">.</span>
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              © {currentYear} Emmanuel Saballero. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {social.map((item, i) => (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              >
                <item.icon className="w-5 h-5" /> 
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
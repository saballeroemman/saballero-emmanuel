import { AnimatedBorderButton } from "../components/AnimatedBorderButton.jsx";
import { Button } from "../components/Button.jsx";
import { FolderGit2 } from "lucide-react";
import { BsGithub, BsLinkedin, BsFacebook } from "react-icons/bs";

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

export const Hero = () => {
    return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

        {/* Start Background */}
        <div className="absolute inset-0">
            <img src="/background.jpg" alt="Hero image" className="w-full h-full object-cover opacity-50"/>
            <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background"/>
        </div>
        {/* End Background */}

       {/* Start Content */}
        <div className="container mx-auto px-6 pt-32 pb-20 relative z-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Start Left Column - Text Content */}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                        <span className="w-2 h-2 bg-primary rounded-full animate-pulse"/>Aspiring Front-End Developer
                        </span>
                    </div>
                {/* Start Headline */}
                <div className="space-y-4">
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in animation-delay-100">
                     Building <span className="text-primary" >interactive</span>
                    <br/>
                     spaces on the 
                    <i><span className="font-serif italic font-normal text-white"> web.</span></i>
                 </h1>

                    <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                     Hi, I’m Emmanuel Saballero! I am a self-driven developer starting my journey in tech. 
                     This portfolio, created with React and Tailwind CSS, is my very first production project—built
                     to showcase my passion for clean styling and interactive UI components.
                    </p>
                </div>
                {/* End Headline */}
                {/* Start CTA */}
                <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300" >
                    <a href="#projects" >
                    <Button size="lg" className="py-5" >My Projects <FolderGit2 className="w-5 h-5" /></Button>
                    </a>
                    <a
                    href="https://drive.google.com/file/d/1eIXFRTvZNgoUICXvbAmHgGcqe-B_Lg8J/view?usp=drive_link"
                    download="Emmanuel-Saballero-CV.pdf"
                    target="_blank" rel="noopener noreferrer" >
                    <AnimatedBorderButton />
                    </a>
                </div>
                {/* End CTA */}
                {/* Start Social Links */}

                 <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
                    <span className="text-sm text-muted-foreground">Follow me: </span>

                        {social.map((item, i) => (

                             <a key={i} 
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={item.label}
                                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300">
                                <item.icon className="w-5 h-5"/>
                             </a>
                            
                         ))}
                 </div>
             
                {/* End Social Links */}
                </div>
                {/* End Left Column - Text Content */}


                {/* Start Right Column - Profile Image */}
                <div className="relative animate-fade-in animation-delay-300">
                    {/* Start Profile Image */}
                    <div className="relative max-w-md mx-auto">
                        <div className="relative glass rounded-3xl p-2 glow-border">
                            <img src="./profilephoto.jpg" alt="Emmanuel Saballero" className="w-full aspect-[4/5] object-cover rounded-2xl" />
                        </div>
                    </div>
                    {/* End Profile Image */}

                    

                </div>
                {/* End Right Column - Profile Image */}
            </div>
        </div>
        {/* End Content */}

    </section>
    );
}
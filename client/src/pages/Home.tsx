import { Heart, Leaf, Users, Target, Award, Zap, Globe, BookOpen } from 'lucide-react';
import { useState } from 'react';

/**
 * WNCDi Portfolio Home Page
 * Design: Warm Clay + Frosted Glass Hybrid
 * Features: Claymorphism cards, glassmorphism panels, smooth animations, icon integration
 */

export default function Home() {
  const [activeObjective, setActiveObjective] = useState(0);

  const objectives = [
    {
      icon: Heart,
      title: "Health Promotion",
      description: "Effective health promotion and preventive strategies addressing individual behaviors and lifestyle choices to reduce NCD prevalence and mortality."
    },
    {
      icon: Users,
      title: "Youth Champions",
      description: "Creation of young NCD champions from primary to university level who become ambassadors through health mentorship in school clubs."
    },
    {
      icon: BookOpen,
      title: "Knowledge Provision",
      description: "Substantive knowledge to society on major determinants underlying NCDs occurrence and progression aligned with national policy interventions."
    },
    {
      icon: Globe,
      title: "Health Campaigns",
      description: "Establishment and organization of health determinants campaigns addressing unhealthy diets, physical inactivity, tobacco use, and air pollution."
    },
    {
      icon: Zap,
      title: "Community Screening",
      description: "Organization of collaborative community NCD screening camps while educating society on the necessity of early disease detection."
    },
    {
      icon: Award,
      title: "Partnerships",
      description: "Operation in complementarity, collaboration and partnership with local and international organizations sharing common NCD prevention goals."
    }
  ];

  const leadership = [
    { role: "Executive Director", name: "Leadership Position", icon: Target },
    { role: "Assistant Director", name: "Support Leadership", icon: Users },
    { role: "Executive Secretary", name: "Administrative Lead", icon: BookOpen },
    { role: "Treasurer", name: "Financial Management", icon: Award }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310419663032059491/X3snatUA9tXtWe64Gs2kAD/hero-wellness-CwdeygCNMrVnrmzq4ABYog.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.6
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background z-1" />

        {/* Content */}
        <div className="relative z-10 container max-w-4xl mx-auto px-4 text-center">
          <div className="animate-slide-down mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6 leading-tight">
              Without Non-Communicable Diseases
            </h1>
          </div>
          
          <div className="animate-slide-up stagger-1">
            <p className="text-xl md:text-2xl text-foreground/80 mb-8 font-light">
              <span className="highlight-text">Youth-led initiative fighting NCD burden through advocacy, education, and community empowerment</span>
            </p>
          </div>

          <div className="animate-slide-up stagger-2 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="clay-card px-8 py-4 text-lg font-semibold text-white bg-primary hover:bg-primary/90 rounded-full transition-all duration-300 transform hover:scale-105">
              Learn More
            </button>
            <button className="glass-panel px-8 py-4 text-lg font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary/5 transition-all duration-300">
              Get Involved
            </button>
          </div>

          {/* Floating Icons */}
          <div className="absolute top-20 left-10 animate-float">
            <Heart className="w-12 h-12 text-primary/40" />
          </div>
          <div className="absolute bottom-20 right-10 animate-float stagger-2">
            <Leaf className="w-12 h-12 text-accent/40" />
          </div>
        </div>
      </section>

      {/* ===== MISSION & VISION SECTION ===== */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Vision Card */}
            <div className="clay-card group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Globe className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-primary">Vision</h3>
              </div>
              <p className="text-foreground/80 leading-relaxed text-lg">
                To create a society that is free from preventable Non-Communicable diseases burden, aware of health determinants, with younger generation actively involved in health promotion and disease prevention.
              </p>
            </div>

            {/* Mission Card */}
            <div className="clay-card group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-secondary/10 rounded-full group-hover:bg-secondary/20 transition-colors">
                  <Target className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold text-secondary">Mission</h3>
              </div>
              <p className="text-foreground/80 leading-relaxed text-lg">
                Provision of incessant advocacy, campaigns, education and trainings on Non-communicable diseases with their risk factors proportionally to the need of early diagnosis and effective NCDs control.
              </p>
            </div>
          </div>

          {/* Mission Image */}
          <div className="glass-panel overflow-hidden">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310419663032059491/X3snatUA9tXtWe64Gs2kAD/mission-section-RHWGXvSFbo8LdpYdMTvVPs.webp"
              alt="Wellness and Healthcare"
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* ===== OBJECTIVES SECTION ===== */}
      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary mb-4">
            Our Objectives
          </h2>
          <p className="text-center text-foreground/70 text-lg mb-16 max-w-2xl mx-auto">
            Six core objectives driving our mission to eliminate preventable NCDs and empower communities
          </p>

          {/* Objectives Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {objectives.map((obj, idx) => {
              const Icon = obj.icon;
              return (
                <div
                  key={idx}
                  className={`clay-card cursor-pointer transition-all duration-300 transform hover:scale-105 stagger-${(idx % 5) + 1}`}
                  onClick={() => setActiveObjective(idx)}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-bold text-primary">{obj.title}</h4>
                  </div>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    {obj.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pattern Background */}
          <div className="glass-panel overflow-hidden">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310419663032059491/X3snatUA9tXtWe64Gs2kAD/objectives-pattern-ncUh6zS5Py4XxGEV7LctBi.webp"
              alt="Healthcare Objectives Pattern"
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* ===== LEADERSHIP SECTION ===== */}
      <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary mb-4">
            Leadership Structure
          </h2>
          <p className="text-center text-foreground/70 text-lg mb-16 max-w-2xl mx-auto">
            Dedicated team committed to advancing our mission across Tanzania
          </p>

          {/* Leadership Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {leadership.map((lead, idx) => {
              const Icon = lead.icon;
              return (
                <div
                  key={idx}
                  className="clay-card text-center hover:shadow-lg transition-all duration-300 stagger-1"
                  style={{ animationDelay: `${idx * 0.15}s` }}
                >
                  <div className="flex justify-center mb-6">
                    <div className="p-4 bg-accent/10 rounded-full">
                      <Icon className="w-8 h-8 text-accent animate-float" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-primary mb-2">{lead.role}</h4>
                  <p className="text-foreground/60 text-sm">{lead.name}</p>
                </div>
              );
            })}
          </div>

          {/* Team Background */}
          <div className="glass-panel overflow-hidden">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310419663032059491/X3snatUA9tXtWe64Gs2kAD/team-background-CExbR5w5Ragbqjqg4FGqjh.webp"
              alt="Team Background"
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* ===== ORGANIZATION INFO SECTION ===== */}
      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary mb-16">
            About WNCDi
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="clay-card">
              <h4 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <Globe className="w-6 h-6" />
                Area of Operation
              </h4>
              <p className="text-foreground/70">
                Operating across Tanzania mainland and Zanzibar in all regions and districts, with headquarters in Dar Es Salaam. We reach communities both onsite and online through social media platforms and broadcast channels.
              </p>
            </div>

            <div className="clay-card">
              <h4 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <Users className="w-6 h-6" />
                Membership
              </h4>
              <p className="text-foreground/70">
                Membership is voluntary and open to any Tanzanian of sound mind. We have founder members, ordinary members, honorary members, and young associate members from schools who receive mentorship.
              </p>
            </div>

            <div className="clay-card">
              <h4 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <Award className="w-6 h-6" />
                Organization Type
              </h4>
              <p className="text-foreground/70">
                A non-government, non-religious, non-political, and not-for-profit organization registered under the NGO Act No. 24 of 2002. Headquartered at Upanga West, near Muhimbili University.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CALL TO ACTION SECTION ===== */}
      <section className="py-20 bg-gradient-to-b from-background via-primary/5 to-background relative overflow-hidden">
        {/* Wave Divider */}
        <div className="absolute top-0 left-0 right-0 h-32 opacity-50">
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310419663032059491/X3snatUA9tXtWe64Gs2kAD/contact-wave-Csj6q4dGqiJ7NBD4JtWZvN.webp"
            alt="Wave Divider"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container max-w-4xl mx-auto px-4 relative z-10 pt-20">
          <div className="glass-panel text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Join the Movement
            </h2>
            <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
              Be part of a youth-led initiative transforming healthcare in Tanzania. Together, we can create a society free from preventable non-communicable diseases.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="clay-card px-8 py-4 text-lg font-semibold text-white bg-primary hover:bg-primary/90 rounded-full transition-all duration-300 transform hover:scale-105">
                Contact Us
              </button>
              <button className="glass-panel px-8 py-4 text-lg font-semibold text-primary border-2 border-primary rounded-full hover:bg-primary/5 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-foreground/5 py-12 border-t border-border">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-primary mb-4">WNCDi</h4>
              <p className="text-foreground/60 text-sm">
                Without Non-Communicable Diseases Initiative - Youth-led health advocacy organization.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Objectives</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Leadership</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Contact</h4>
              <p className="text-foreground/60 text-sm">
                Upanga West, Dar Es Salaam<br />
                Tanzania
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
                <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                  <Users className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-foreground/60 text-sm">
            <p>&copy; 2026 Without Non-Communicable Diseases Initiative. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

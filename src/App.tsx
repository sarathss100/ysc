import React, { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Users, 
  Award, 
  Calendar, 
  Building, 
  Target, 
  CheckCircle, 
  Star, 
} from 'lucide-react';

// Components
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import ContactForm from './components/ContactForm';
import JobApplicationForm from './components/JobApplicationForm';
import ServiceCard from './components/ServiceCard';
import JobCard from './components/JobCard';

// Hooks
import { useScrollSpy } from './hooks/useScrollSpy';

// Utils & Data
// import { submitContactForm, submitJobApplication } from './utils/api';
import { jobListings, testimonials, companyStats, industries } from './data/mockData';

// Types
import type { ContactFormData } from './utils/api';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  currentSalary: string;
  expectedSalary: string;
  noticePeriod: string;
  coverLetter: string;
  resume: File | null;
}

const YanbuSteelWebsite = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [selectedJobTitle, setSelectedJobTitle] = useState('');

  const sectionIds = ['home', 'about', 'services', 'capabilities', 'industries', 'careers', 'testimonials', 'contact'];
  const activeSection = useScrollSpy(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleJobApply = (jobTitle: string) => {
    setSelectedJobTitle(jobTitle);
    setIsJobModalOpen(true);
  };

  const handleContactSubmit = async (data: ContactFormData) => {
    // In production, this will call your backend API
    // await submitContactForm(data);
    console.log(data);
    toast.success(`Application Submitted Successfully`);
  };

  const handleJobApplicationSubmit = (formData: FormData) => {
    // In production, this will call your backend API
    // await submitJobApplication(formData);
    console.log({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      position: formData.position,
      experience: formData.experience,
      currentSalary: formData.currentSalary,
      expectedSalary: formData.expectedSalary,
      noticePeriod: formData.noticePeriod,
      coverLetter: formData.coverLetter,
      resume: formData.resume
    });
    toast.success(`Application Submitted Successfully`);
  };

  const StatCard = ({ number, label, description }: { number: string; label: string; description: string }) => (
    <div className="text-center p-8 bg-slate-800/30 backdrop-blur-sm border border-slate-700/30 rounded-2xl hover:bg-slate-700/30 transition-all duration-300 hover:-translate-y-1">
      <div className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-2">
        {number}
      </div>
      <div className="text-white font-semibold mb-1">{label}</div>
      <div className="text-slate-400 text-sm">{description}</div>
    </div>
  );

  const IndustryCard = ({ title, description, projects }: { title: string; description: string; projects: string }) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
      <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <Building className="w-8 h-8 text-amber-400" />
      </div>
      <h3 className="text-xl font-semibold mb-3 text-slate-800">{title}</h3>
      <p className="text-slate-600 mb-4 leading-relaxed">{description}</p>
      <div className="text-sm text-amber-600 font-medium">{projects} Projects Completed</div>
    </div>
  );

  const TestimonialCard = ({ name, role, company, content, rating }: { 
    name: string; 
    role: string; 
    company: string; 
    content: string; 
    rating: number; 
  }) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <div className="flex items-center mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-amber-500 fill-current" />
        ))}
      </div>
      <blockquote className="text-slate-600 italic mb-6 leading-relaxed">"{content}"</blockquote>
      <div className="flex items-center">
        <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-700 rounded-full flex items-center justify-center mr-4">
          <span className="text-white font-semibold">{name.charAt(0)}</span>
        </div>
        <div>
          <div className="font-semibold text-slate-800">{name}</div>
          <div className="text-slate-600 text-sm">{role}, {company}</div>
        </div>
      </div>
    </div>
  );

  const ContactCard = ({ icon: Icon, title, info, action }: { 
    icon: React.ElementType; 
    title: string; 
    info: string; 
    action?: string; 
  }) => (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 text-center">
      <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-6">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-lg font-semibold mb-3 text-white">{title}</h3>
      <p className="text-slate-200 mb-4 leading-relaxed">{info}</p>
      {action && (
        <button className="text-amber-400 hover:text-amber-300 font-medium transition-colors duration-300">
          {action}
        </button>
      )}
    </div>
  );

  return (
    <div className="font-sans antialiased text-slate-900 overflow-x-hidden bg-slate-900">
      <Toaster position="top-right" />
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(3deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        .animate-float { animation: float 10s ease-in-out infinite; }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-slide-in-left { animation: slideInLeft 0.8s ease-out forwards; }
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
      `}</style>

      {/* Navigation */}
      <Navigation
        isScrolled={isScrolled}
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        scrollToSection={scrollToSection}
      />

      {/* Hero Section */}
      <HeroSection scrollToSection={scrollToSection} />

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-50 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-in-left">
              <div className="mb-8">
                <span className="inline-block bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-full px-4 py-2 text-amber-600 font-medium text-sm mb-4">
                  Our Heritage
                </span>
                <h2 className="text-4xl md:text-6xl font-bold mb-6 text-slate-800">
                  Two Decades of
                  <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent"> Excellence</span>
                </h2>
              </div>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-slate-800">Yanbu Steel Company Engineering Services Pvt Ltd</strong> was established in 2005 as the strategic Indian subsidiary of Yanbu Steel Company KSA, a globally recognized leader in EPC (Engineering, Procurement and Construction) solutions.
                </p>
                <p>
                  Strategically located at <strong className="text-slate-800">Technopark, Thiruvananthapuram</strong> - India's most promising IT destination, we bring together the best of Saudi Arabian industrial expertise and Indian technological innovation to serve industries like oil & gas, petrochemical, and water treatment.
                </p>
                <p>
                  Our parent company's world-class facilities at Yanbu feature <strong className="text-slate-800">twenty thousand square meters</strong> of fully equipped workshops, supported by a diverse multinational workforce of over <strong className="text-slate-800">two thousand skilled professionals</strong>.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 mt-12">
                <StatCard 
                  number={companyStats.yearsOfExperience} 
                  label="Years of Excellence" 
                  description="Delivering world-class solutions"
                />
                <StatCard 
                  number={companyStats.expertTeam} 
                  label="Expert Team" 
                  description="Multinational workforce"
                />
                <StatCard 
                  number={companyStats.facilitySize} 
                  label="Sq.M Facility" 
                  description="State-of-the-art workshops"
                />
                <StatCard 
                  number={companyStats.projectsDelivered} 
                  label="Projects Delivered" 
                  description="Across global markets"
                />
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-3xl h-[600px] relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <Building className="w-24 h-24 text-amber-400 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold mb-4">Global EPC Leadership</h3>
                    <p className="text-slate-300 leading-relaxed">
                      Bringing two decades of Saudi Arabian industrial excellence to the Indian market through innovative engineering solutions and unmatched project delivery capabilities.
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-800 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-900 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="inline-block bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-full px-4 py-2 text-amber-400 font-medium text-sm mb-4">
              Our Expertise
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Comprehensive <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Engineering Solutions</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              From concept to completion, we deliver world-class engineering services that set industry standards and exceed client expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={Target}
              title="Design & Detail Engineering"
              description="Advanced design and detailed engineering services utilizing cutting-edge technology and industry best practices for complex industrial projects."
              features={[
                "3D CAD Modeling & Analysis",
                "Process Flow Diagrams",
                "Equipment Specification",
                "Structural Design Analysis"
              ]}
            />
            <ServiceCard
              icon={Building}
              title="Engineering Drawing Services"
              description="Precision technical drawings and comprehensive documentation using state-of-the-art CAD technology for accurate project execution."
              features={[
                "Technical Documentation",
                "As-Built Drawings",
                "Isometric Drawings",
                "General Arrangement Plans"
              ]}
            />
            <ServiceCard
              icon={Users}
              title="3D Modeling & Visualization"
              description="Advanced 3D modeling and photorealistic visualization services that bring your engineering concepts to life with exceptional detail."
              features={[
                "Photorealistic Rendering",
                "Virtual Walkthroughs",
                "Clash Detection",
                "Design Optimization"
              ]}
            />
            <ServiceCard
              icon={Calendar}
              title="Project Management"
              description="Comprehensive project management services ensuring timely delivery, cost optimization, and quality execution of complex engineering projects."
              features={[
                "Schedule Management",
                "Resource Optimization",
                "Risk Assessment",
                "Quality Assurance"
              ]}
            />
            <ServiceCard
              icon={Globe}
              title="Procurement Assistance"
              description="Strategic procurement assistance leveraging our global network and deep industry expertise for optimal material sourcing and vendor selection."
              features={[
                "Vendor Qualification",
                "Material Sourcing",
                "Cost Optimization",
                "Supply Chain Management"
              ]}
            />
            <ServiceCard
              icon={Award}
              title="Turnkey EPC Solutions"
              description="Complete Engineering, Procurement, and Construction services backed by Yanbu Steel Company's two decades of industrial expertise."
              features={[
                "End-to-End Solutions",
                "Global Standards Compliance",
                "Commissioning Support",
                "Post-Project Services"
              ]}
            />
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="capabilities" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="inline-block bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-full px-4 py-2 text-amber-600 font-medium text-sm mb-4">
              Core Competencies
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-slate-800">
              Engineering <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Capabilities</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Specialized expertise in design engineering, project management, and procurement assistance for complex industrial applications.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-32 h-32 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <Building className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-800">Storage Tank Systems</h3>
              <p className="text-slate-600 leading-relaxed mb-6">Specialized design and engineering for various storage tank configurations, including atmospheric, pressure vessels, and complex industrial storage solutions.</p>
              <ul className="text-left space-y-2 text-slate-600">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />API Standards Compliance</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Seismic Design Analysis</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Fire Protection Systems</li>
              </ul>
            </div>

            <div className="text-center group">
              <div className="w-32 h-32 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <Target className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-800">Process Engineering</h3>
              <p className="text-slate-600 leading-relaxed mb-6">Advanced process engineering solutions for complex industrial and petrochemical applications with focus on efficiency and safety optimization.</p>
              <ul className="text-left space-y-2 text-slate-600">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Process Simulation</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Heat Integration Studies</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Safety Analysis (HAZOP)</li>
              </ul>
            </div>

            <div className="text-center group">
              <div className="w-32 h-32 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <Award className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-800">Turnkey Project Delivery</h3>
              <p className="text-slate-600 leading-relaxed mb-6">Complete turnkey project solutions from initial concept through commissioning, backed by Yanbu Steel Company's global expertise and proven track record.</p>
              <ul className="text-left space-y-2 text-slate-600">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />End-to-End Project Delivery</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />International Standards</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2" />Post-Project Support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="inline-block bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-full px-4 py-2 text-amber-600 font-medium text-sm mb-4">
              Industry Focus
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-slate-800">
              Industries We <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Transform</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Delivering specialized engineering excellence across critical industrial sectors with proven expertise and innovative solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry) => (
              <IndustryCard
                key={industry.id}
                title={industry.title}
                description={industry.description}
                projects={industry.projects}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="inline-block bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-full px-4 py-2 text-amber-600 font-medium text-sm mb-4">
              Join Our Team
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-slate-800">
              Shape the <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Future</span> with Us
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Join a world-class engineering team where innovation meets excellence. Build your career with global opportunities and cutting-edge projects.
            </p>
          </div>

          {/* Company Culture */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl">
              <Users className="w-12 h-12 text-amber-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-slate-800">Global Exposure</h3>
              <p className="text-slate-600">Work on international projects with a diverse, multinational team spanning across continents.</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl">
              <Target className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-slate-800">Innovation Focus</h3>
              <p className="text-slate-600">Be part of cutting-edge engineering solutions that shape industries and define standards.</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-8 rounded-2xl">
              <Award className="w-12 h-12 text-emerald-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-slate-800">Career Growth</h3>
              <p className="text-slate-600">Accelerate your career with comprehensive training, mentorship, and advancement opportunities.</p>
            </div>
          </div>

          {/* Job Openings */}
          <div className="mb-12">
            <h3 className="text-3xl font-bold text-center mb-12 text-slate-800">Current Opportunities</h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {jobListings.map((job) => (
                <JobCard
                  key={job.id}
                  title={job.title}
                  department={job.department}
                  location={job.location}
                  type={job.type}
                  description={job.description}
                  requirements={job.requirements}
                  onApply={handleJobApply}
                />
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-slate-800 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Global Projects</h4>
                <p className="text-slate-300 text-sm">Work on prestigious international projects</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Expert Mentorship</h4>
                <p className="text-slate-300 text-sm">Learn from industry-leading professionals</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Cutting-edge Tools</h4>
                <p className="text-slate-300 text-sm">Access to latest engineering software</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Competitive Benefits</h4>
                <p className="text-slate-300 text-sm">Comprehensive package with growth opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="inline-block bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-full px-4 py-2 text-amber-600 font-medium text-sm mb-4">
              Client Success Stories
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-slate-800">
              What Our <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Trusted by industry leaders worldwide for delivering exceptional engineering solutions and exceeding project expectations.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                name={testimonial.name}
                role={testimonial.role}
                company={testimonial.company}
                content={testimonial.content}
                rating={testimonial.rating}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full px-4 py-2 text-amber-400 font-medium text-sm mb-4">
              Let's Connect
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to Transform <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Your Vision?</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Partner with us for world-class engineering solutions backed by two decades of excellence and global expertise.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <ContactCard
                icon={MapPin}
                title="Our Location"
                info="Technopark Campus, Thiruvananthapuram, Kerala 695581, India"
                action="Get Directions"
              />
              <ContactCard
                icon={Phone}
                title="Phone & WhatsApp"
                info="+91 471 6615000 | Available 24/7 for project emergencies"
                action="Call Now"
              />
              <ContactCard
                icon={Mail}
                title="Email Communications"
                info="info@yanbusteelengineering.com | projects@yanbusteelengineering.com"
                action="Send Message"
              />
              <ContactCard
                icon={Globe}
                title="Digital Presence"
                info="Connect with us on LinkedIn and explore our project portfolio online"
                action="Follow Us"
              />
            </div>

            <ContactForm onSubmit={handleContactSubmit} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-white border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-4">
                Yanbu Steel Company<br />
                <span className="text-lg text-slate-300">Engineering Services</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                A proud subsidiary of Yanbu Steel Company KSA, delivering world-class engineering excellence since 2005.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-amber-400">Services</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Design & Detail Engineering</li>
                <li>3D Modeling & Visualization</li>
                <li>Project Management</li>
                <li>EPC Solutions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-amber-400">Industries</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Oil & Gas</li>
                <li>Petrochemical</li>
                <li>Water Treatment</li>
                <li>Process Industries</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-amber-400">Quick Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-amber-400 transition-colors duration-300">About Us</button></li>
                <li><button onClick={() => scrollToSection('careers')} className="hover:text-amber-400 transition-colors duration-300">Careers</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-amber-400 transition-colors duration-300">Contact</button></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors duration-300">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-400 mb-2">&copy; 2025 Yanbu Steel Company Engineering Services Pvt Ltd. All rights reserved.</p>
            <p className="text-slate-500 text-sm">A proud subsidiary of Yanbu Steel Company, Kingdom of Saudi Arabia</p>
          </div>
        </div>
      </footer>

      {/* Job Application Modal */}
      <JobApplicationForm
        isOpen={isJobModalOpen}
        onClose={() => setIsJobModalOpen(false)}
        jobTitle={selectedJobTitle}
        onSubmit={handleJobApplicationSubmit}
      />
    </div>
  );
};

export default YanbuSteelWebsite;

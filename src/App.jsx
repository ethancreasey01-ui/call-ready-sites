import { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ArrowRight, CheckCircle2, Globe, Zap, Search, Code2, TrendingUp, 
  Plus, Minus, Layout, Rocket, Brain, RefreshCw, Activity, Settings, 
  Trophy, Star, Users, Phone, MapPin, Shield, Cpu, Gift, BarChart, MousePointer2, 
  XCircle, Check, Sparkles, Hammer, Wrench, Monitor, Facebook, Instagram, Linkedin, 
  Loader2, FileText, CheckSquare, ChevronUp, Cookie, Home, Ruler, Wind, Key, Award
} from 'lucide-react';

// NOTE: Uncomment the line below when deploying to Vercel for real analytics!
import { Analytics } from '@vercel/analytics/react';

// ==========================================
// --- ORIGINAL COMPONENTS (Unchanged) ---
// ==========================================

const SpotlightCard = ({ children, className = "", spotColor = "rgba(16, 185, 129, 0.25)" }) => {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => {
    setOpacity(1);
  };

  const handleBlur = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleFocus}
      onMouseLeave={handleBlur}
      className={`relative overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/50 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition duration-300 z-0"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotColor}, transparent 40%)`,
        }}
      />
      <div className="relative h-full z-10">{children}</div>
    </div>
  );
};

const Typewriter = ({ words, wait = 1500 }) => { 
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const timeout2 = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  useEffect(() => {
    if (index === words.length) return;

    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), wait);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 30 : subIndex === words[index].length ? 1000 : 50, parseInt(Math.random() * 80))); 

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words, wait]);

  return (
    <span className="font-mono">
      {`${words[index].substring(0, subIndex)}${blink ? "|" : " "}`}
    </span>
  );
};

const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.disconnect(); };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${className}`}
    >
      {children}
    </div>
  );
};

const CountUp = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
     
    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      setCount(Math.floor(end * easeOutQuart));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const StaggerText = ({ text, className = "", delay = 0 }) => {
  const [start, setStart] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStart(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <span className={`inline-block ${className}`}>
      {text.split('').map((char, index) => (
        <span
          key={index}
          className="inline-block transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{
            opacity: start ? 1 : 0,
            transform: start ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: `${index * 30}ms`,
            marginRight: char === ' ' ? '0.25em' : '0'
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );
};

const SchemaMarkup = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Call Ready Sites",
    "description": "Australian marketing agency offering set-price SEO, web design, and Google Ads services for tradies.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Building 1, 658 Church Street",
      "addressLocality": "Richmond",
      "addressRegion": "VIC",
      "postalCode": "3121",
      "addressCountry": "AU"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -37.8296, 
      "longitude": 145.0005 
    },
    "telephone": "1300479226",
    "priceRange": "$$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "17:30"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

const Toast = ({ show, message, onClose }) => {
  if (!show) return null;
  
  return (
    <div className="fixed top-24 right-6 z-[150] bg-gray-900 border border-emerald-500/50 text-white px-6 py-4 rounded-xl shadow-2xl animate-in slide-in-from-right duration-300 flex items-center gap-4 max-w-md">
      <div className="bg-emerald-500/20 p-2 rounded-full">
        <Check className="w-5 h-5 text-emerald-500" />
      </div>
      <div>
        <h4 className="font-bold text-sm">Success!</h4>
        <p className="text-sm text-gray-400">{message}</p>
      </div>
      <button onClick={onClose} className="ml-auto text-gray-500 hover:text-white">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

const CookieConsent = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('crs-cookie-consent');
    if (!accepted) {
      setTimeout(() => setShow(true), 2000); 
    }
  }, []);

  const accept = () => {
    localStorage.setItem('crs-cookie-consent', 'true');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 z-[140] bg-gray-900/95 backdrop-blur border border-gray-800 p-6 rounded-2xl shadow-2xl max-w-sm animate-in slide-in-from-bottom duration-500">
      <div className="flex items-start gap-4">
        <div className="bg-blue-500/10 p-2 rounded-lg">
          <Cookie className="w-6 h-6 text-blue-400" />
        </div>
        <div>
          <h4 className="font-bold text-white mb-1">We use cookies</h4>
          <p className="text-xs text-gray-400 mb-4">
            We use cookies to analyze website traffic and optimize your website experience.
          </p>
          <div className="flex gap-2">
            <button 
              onClick={accept}
              className="bg-white text-black px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-200 transition-colors"
            >
              Accept
            </button>
            <button 
              onClick={() => setShow(false)}
              className="text-gray-500 px-4 py-2 rounded-lg text-xs font-bold hover:text-white transition-colors"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ScrollToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) setShow(true);
      else setShow(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      <ChevronUp className="w-6 h-6" />
    </button>
  );
};

const LiveActivityFeed = () => {
  const [activities, setActivities] = useState([
    { name: 'Mike from Melbourne', action: 'just requested a quote', time: 2, color: 'emerald' },
    { name: 'Sarah from Sydney', action: 'viewing Electrician template', time: 5, color: 'blue' },
    { name: 'Dave from Brisbane', action: 'booked a call', time: 12, color: 'gray' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivities(prev => prev.map((act, i) => {
        // Increment time every minute
        const newTime = act.time + 1;
        
        // If first item gets too old, rotate the list with new fake activity
        if (i === 0 && newTime > 8) {
          const names = ['Tom from Perth', 'Lisa from Adelaide', 'John from Gold Coast', 'Emma from Hobart'];
          const actions = ['just requested a quote', 'viewing Plumber template', 'booked a call', 'downloaded pricing guide'];
          const randomName = names[Math.floor(Math.random() * names.length)];
          const randomAction = actions[Math.floor(Math.random() * actions.length)];
          
          return { name: randomName, action: randomAction, time: 1, color: 'emerald' };
        }
        
        return { ...act, time: newTime };
      }));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const formatTime = (mins) => {
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="mb-12 mx-auto w-full max-w-lg">
      <div className="p-6 bg-gray-900/30 border border-gray-800 rounded-2xl relative overflow-hidden">
        {/* Animated gradient border */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/0 via-emerald-500/20 to-emerald-500/0 animate-pulse"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4 text-emerald-400">
            <div className="relative">
              <Activity className="w-5 h-5 animate-pulse" />
              <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-20"></div>
            </div>
            <span className="font-bold text-sm">Live Activity</span>
            <div className="ml-auto flex gap-1">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>
          
          <div className="space-y-3 text-left">
            {activities.map((act, i) => (
              <div key={i} className={`flex items-center gap-3 text-sm transition-all duration-500 ${i === 0 ? '' : i === 1 ? 'opacity-80' : 'opacity-60'}`}>
                <div className="relative">
                  <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-emerald-500 animate-pulse' : i === 1 ? 'bg-blue-500' : 'bg-gray-500'}`}></div>
                  {i === 0 && <div className="absolute inset-0 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>}
                </div>
                <span className={`${i === 0 ? 'text-gray-300 font-medium' : 'text-gray-300'}`}>{act.name}</span>
                <span className="text-gray-500">{act.action}</span>
                <span className="text-gray-600 text-xs ml-auto flex-shrink-0">{formatTime(act.time)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PackageModal = ({ pkg, isOpen, onClose, onClaim }) => {
  if (!isOpen || !pkg) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-300 ease-out flex flex-col">
        
        <div className="p-8 border-b border-gray-800 sticky top-0 bg-gray-900 z-10">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors bg-gray-800 p-2 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="pr-8">
            <h3 className="text-3xl font-bold text-white mb-1">{pkg.name}</h3>
            <p className="text-emerald-400 font-medium text-lg">{pkg.subtitle}</p>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-5xl font-bold text-white">{pkg.price}</span>
              <span className="text-gray-400">{pkg.period}</span>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed">{pkg.description}</p>
          </div>

          <div className="bg-black/30 rounded-xl p-6 border border-gray-800">
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-emerald-500" />
              What's Included:
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              {pkg.details.map((detail, i) => (
                <div key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                  {detail}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-800 bg-gray-900/50 sticky bottom-0 backdrop-blur-sm">
          <button 
            onClick={() => { onClose(); onClaim(pkg); }}
            className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-bold text-xl text-white transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2"
          >
            Claim This Package
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

const ContactModal = ({ isOpen, onClose, selectedPackageName, initialAddOns, initialWebsite, showAddOns = true, onSubmitSuccess }) => {
  const [addOns, setAddOns] = useState({
    maintenance: false,
    ads: false
  });
  const [website, setWebsite] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialAddOns) {
        setAddOns(initialAddOns);
      } else {
        setAddOns({ maintenance: false, ads: false });
      }
      
      if (initialWebsite) {
        setWebsite(initialWebsite);
      }
    }
  }, [isOpen, initialAddOns, initialWebsite]);

  if (!isOpen) return null;

  const toggleAddOn = (key) => {
    setAddOns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const generateMessage = () => {
    let msg = selectedPackageName ? `I'm interested in the ${selectedPackageName}` : "I'm interested in a Free SEO Report";
    
    if (showAddOns) {
      const extras = [];
      if (addOns.maintenance) extras.push("Monthly Maintenance ($99/mo)");
      if (addOns.ads) extras.push("Ad Campaign Setup ($200)");
      
      if (extras.length > 0) {
        msg += ` with the following add-ons: ${extras.join(", ")}.`;
      } else {
        msg += ".";
      }
    }
    return msg;
  };

  const handleSubmit = (e) => {
    setTimeout(() => {
      onSubmitSuccess();
      onClose();
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-500">
      <div className="bg-gray-900 border border-emerald-500/30 rounded-2xl w-full max-w-xl p-8 relative shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-500 ease-out max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">Let's Grow Your Business</h3>
          <p className="text-gray-400">Fill out the form below and our team will be in touch within 24 hours.</p>
        </div>

        <form 
          action="https://formspree.io/f/mqanrdbq" 
          method="POST"
          className="space-y-4"
          onSubmit={handleSubmit}
        >
          <input type="text" name="_gotcha" style={{display: 'none'}} />
          <input type="hidden" name="_subject" value="New Lead from Call Ready Sites!" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-emerald-400 uppercase mb-1">Name</label>
              <input name="name" type="text" placeholder="John Doe" className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-emerald-500 focus:outline-none transition-colors" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-emerald-400 uppercase mb-1">Phone</label>
              <input name="phone" type="tel" placeholder="0400 000 000" className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-emerald-500 focus:outline-none transition-colors" required />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-bold text-emerald-400 uppercase mb-1">Email</label>
            <input name="email" type="email" placeholder="john@business.com" className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-emerald-500 focus:outline-none transition-colors" required />
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-400 uppercase mb-1">Website URL (Optional)</label>
            <input 
              name="website"
              type="text" 
              placeholder="www.yoursite.com" 
              className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-emerald-500 focus:outline-none transition-colors" 
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          {showAddOns && (
            <div className="bg-black/30 p-4 rounded-xl border border-gray-800">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-3">Optional Add-ons</label>
              <div className="space-y-3">
                <div 
                  onClick={() => toggleAddOn('maintenance')}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${addOns.maintenance ? 'border-emerald-500 bg-emerald-500/10' : 'border-gray-700 hover:border-gray-600'}`}
                >
                  <div className={`w-5 h-5 rounded border flex items-center justify-center ${addOns.maintenance ? 'bg-emerald-500 border-emerald-500' : 'border-gray-500'}`}>
                    {addOns.maintenance && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <div className="text-sm">
                    <span className="text-white font-bold block">Monthly Maintenance</span>
                    <span className="text-gray-400 text-xs">+$99/mo - Security, Updates & Support</span>
                  </div>
                  <input type="hidden" name="add_on_maintenance" value={addOns.maintenance ? "Yes" : "No"} />
                </div>

                <div 
                  onClick={() => toggleAddOn('ads')}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${addOns.ads ? 'border-blue-500 bg-blue-500/10' : 'border-gray-700 hover:border-gray-600'}`}
                >
                  <div className={`w-5 h-5 rounded border flex items-center justify-center ${addOns.ads ? 'bg-blue-500 border-blue-500' : 'border-gray-500'}`}>
                    {addOns.ads && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <div className="text-sm">
                    <span className="text-white font-bold block">Ad Campaign Setup</span>
                    <span className="text-gray-400 text-xs">+$200 one-off - Google/FB Ads Config</span>
                  </div>
                  <input type="hidden" name="add_on_ads" value={addOns.ads ? "Yes" : "No"} />
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-emerald-400 uppercase mb-1">Message</label>
            <textarea 
              name="message"
              rows="3" 
              className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-emerald-500 focus:outline-none transition-colors"
              value={generateMessage()}
              readOnly
            ></textarea>
          </div>

          <button type="submit" className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-bold text-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2 group">
            Get Free SEO Report
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
};

const HeroBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-gradient-to-b from-black via-gray-900/50 to-black">
    {/* Moving Grid Pattern */}
    <div 
      className="absolute inset-0 opacity-[0.3]"
      style={{
        backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        animation: 'panGrid 30s linear infinite'
      }}
    />
     
    {/* Twinkling Stars */}
    <div className="absolute top-10 left-[10%] w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDuration: '3s' }} />
    <div className="absolute top-20 left-[80%] w-1.5 h-1.5 bg-emerald-200 rounded-full animate-pulse" style={{ animationDuration: '4s' }} />
    <div className="absolute bottom-40 left-[30%] w-1 h-1 bg-blue-200 rounded-full animate-pulse" style={{ animationDuration: '5s' }} />
    <div className="absolute top-1/3 right-[15%] w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDuration: '3s' }} />
     
    {/* Floating 3D Icons - Increased Opacity */}
    <div className="absolute top-20 left-[5%] animate-float opacity-50">
       <Cpu className="w-16 h-16 text-emerald-500 blur-[1px]" />
    </div>
    <div className="absolute bottom-32 right-[10%] animate-float opacity-40" style={{ animationDelay: '-2s', animationDuration: '8s' }}>
       <Globe className="w-24 h-24 text-blue-500 blur-[2px]" />
    </div>
    <div className="absolute top-40 right-[25%] animate-float opacity-30" style={{ animationDelay: '-4s', animationDuration: '10s' }}>
       <Search className="w-12 h-12 text-purple-500 blur-[1px]" />
    </div>
    <div className="absolute bottom-20 left-[20%] animate-float opacity-30" style={{ animationDelay: '-1s', animationDuration: '7s' }}>
       <Rocket className="w-14 h-14 text-orange-500 blur-[1px] rotate-45" />
    </div>
  </div>
);

// ==========================================
// --- MAIN APP COMPONENT ---
// ==========================================

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null); 
  const [selectedPackageNameForForm, setSelectedPackageNameForForm] = useState(''); 
  const [formInitialAddOns, setFormInitialAddOns] = useState(null);
  const [formInitialWebsite, setFormInitialWebsite] = useState(''); 
  const [formShowAddOns, setFormShowAddOns] = useState(true); 
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handleOpenContactModal = (pkgName = '', addOns = null, website = '', showAddOns = true) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSelectedPackageNameForForm(pkgName);
      setFormInitialAddOns(addOns);
      setFormInitialWebsite(website);
      setFormShowAddOns(showAddOns);
      setIsContactModalOpen(true);
    }, 800);
  };

  const handleOpenPackageModal = (pkg) => {
    setSelectedPackage(pkg);
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    handleOpenContactModal('Free SEO Report', null, websiteUrl, false); 
  };

  const handleSuccess = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  const websitePackages = [
    {
      name: "The Launchpad",
      subtitle: "Small Website",
      price: "$995",
      period: "one-time payment",
      description: "Perfect for getting your business online quickly with a professional presence.",
      features: [
        "1 Target Location Page",
        "Mobile-Responsive Design", 
        "Click-to-Call Buttons",
        "Basic SEO Setup",
        "Social Media Links"
      ],
      details: [
        "Custom Single Page Design",
        "Mobile & Tablet Responsive",
        "High-Converting Contact Form",
        "Google Map Integration",
        "Click-to-Call Buttons",
        "Social Media Links",
        "SSL Security Certificate",
        "Basic On-Page SEO"
      ],
      featured: false
    },
    {
      name: "The Growth Engine",
      subtitle: "Medium Website",
      price: "$2,495",
      period: "one-time payment",
      description: "Our most popular package for growing businesses targeting multiple areas.",
      features: [
        "Everything in Launchpad",
        "3–5 Location/Service Pages",
        "Advanced SEO Boost",
        "Google Analytics Setup",
        "Project Gallery/Portfolio"
      ],
      details: [
        "Includes All Launchpad Features",
        "Up to 5 Custom Pages",
        "Target 3-5 Specific Locations",
        "Blog/News Section Setup",
        "Advanced Contact Forms",
        "Gallery/Project Portfolio",
        "Google Analytics Integration",
        "Speed Optimization",
        "1 Month Support Included"
      ],
      featured: true
    },
    {
      name: "The Market Dominator",
      subtitle: "Large Website",
      price: "$4,495",
      period: "one-time payment",
      description: "Comprehensive solution for established businesses needing maximum reach.",
      features: [
        "Everything in Growth Engine",
        "8+ Location/Service Pages",
        "Advanced Schema Markup",
        "CRM Integration (Simpify)",
        "Competitor Analysis"
      ],
      details: [
        "Includes All Growth Engine Features",
        "8+ Custom Pages",
        "Advanced Location Strategy",
        "CRM Integration (Simpify)",
        "Email Marketing Setup",
        "Advanced SEO Schema",
        "Competitor Analysis",
        "Priority Support",
        "Dedicated Project Manager"
      ],
      featured: false
    }
  ];

  const seoPackages = [
    {
      name: "Local Legend",
      subtitle: "SEO Foundation",
      price: "$495",
      period: "one-time setup",
      description: "Essential technical SEO setup so Google can find and understand your business.",
      features: ["Technical SEO setup", "Google Business optimization", "Local citations", "Keyword targeting"],
      details: [
        "Complete Technical SEO Setup",
        "Google Business Profile Optimization",
        "Local Directory Submissions",
        "Targeted Keyword Research",
        "Meta Titles & Descriptions",
        "Image Optimization",
        "Sitemap & Indexing Setup",
        "Mobile Speed Optimization"
      ],
      color: "blue"
    },
    {
      name: "Momentum Builder",
      subtitle: "Full Optimization",
      price: "$995",
      period: "one-time setup",
      description: "Complete SEO-ready website foundation optimized for local search rankings.",
      features: ["Everything in Local Legend", "Schema markup", "Content structure", "Competitor analysis"],
      details: [
        "Everything in Local Legend",
        "Advanced Schema Markup Setup",
        "Content Structure Optimization",
        "Internal Linking Strategy",
        "Site Speed Optimization",
        "Local Competitor Analysis",
        "Review Generation Strategy",
        "30-Day Support Included"
      ],
      color: "blue",
      featured: true
    },
    {
      name: "SEO Masterclass",
      subtitle: "DIY Training",
      price: "$495",
      period: "one-time fee",
      description: "1-hour personal coaching covering the 5 things that actually move the needle for local SEO.",
      features: ["1-hour private coaching", "What to check monthly", "Review generation tactics", "Competitor insights"],
      details: [
        "Personal 1-Hour Coaching Call",
        "The 5-Minute Monthly SEO Check",
        "How to Get More Google Reviews",
        "Review Response Templates That Work",
        "What Your Competitors Are Doing",
        "Recording + Checklist Included"
      ],
      color: "blue"
    }
  ];

  const faqs = [
    {
      question: "Who is Call Ready Sites?",
      answer: "We are a business that was started because so many of our friends and family members in trades were getting sick of the endless monthly SEO fees they were paying to other companies. We wanted to help. We offer a straightforward, one-time fee model to help the little guy win. We build it, optimize it, and hand you the keys so you own your success. We won't call you to upsell or lock you into contracts. We just offer honest, fair deals."
    },
    {
      question: "What exactly am I getting with SEO?",
      answer: "You get a complete SEO FOUNDATION - technical setup, Google Business optimization, and site structure that's built to rank. Think of it like building a house: we pour the foundation and frame it properly. Getting to #1 on Google requires ongoing effort (reviews, content, links) that YOU control, not monthly fees to us."
    },
    {
      question: "What happens after the set price?",
      answer: "Your website keeps working! There are no mandatory ongoing fees. To KEEP ranking well over time, you'll need to get reviews, post updates, and maybe add content - but that's YOUR choice. No monthly bills from us. If you ever want help with updates, just book a one-off service. You're in control."
    },
    {
      question: "How does the AI content strategy work?",
      answer: "We use advanced AI to analyze thousands of search queries related to your trade. Then, we structure your website's content to answer those specific questions. This helps you rank not just for 'plumber' but for the hundreds of specific questions customers ask their phones, like 'emergency hot water repair near me'."
    },
    {
      question: "What service does Call Ready Sites offer?",
      answer: "We offer a comprehensive suite of digital services including SEO, Website Design & Development, Google Advertising, and Social Media Advertising designed to scale your business."
    },
  ];

  const testimonials = [
    { quote: "Finally, an agency that doesn't bleed me dry every month. I paid once, got my site ranking for 'emergency plumber', and the phone hasn't stopped.", author: "Dave", role: "Local Plumber", handle: "@dave_plumbing" },
    { quote: "I was skeptical about the 'no ongoing fees', but they delivered. My electrical business is now visible on Google Maps and I own everything.", author: "Steve", role: "Electrician", handle: "@steve_elec" },
    { quote: "Simple, honest, and effective. The team helped me get my building portfolio online and it looks professional. No hidden costs.", author: "Mark", role: "Builder", handle: "@mark_builds" },
    { quote: "They simplified the whole tech side for me. I just want to pave driveways, not worry about websites. These guys made it easy.", author: "Tony", role: "Landscaper", handle: "@tony_landscapes" },
    { quote: "Best investment for my roofing business. The one-time setup fee was less than what I used to pay in 3 months of 'management fees' elsewhere.", author: "Chris", role: "Roofer", handle: "@chris_roofing" },
    { quote: "Straightforward and fair. They fixed my Google Business profile and optimized my site. Traffic is up and I'm not paying a subscription.", author: "Sarah", role: "Carpenter", handle: "@sarah_carpentry" },
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-emerald-500 selection:text-white font-sans overflow-x-hidden">
      <SchemaMarkup />
      <CookieConsent />
      <ScrollToTop />
      <Toast show={showToast} message="Your request has been sent! We'll be in touch shortly." onClose={() => setShowToast(false)} />
      {/* NOTE: Uncomment the line below when deploying to Vercel for real analytics! */}
      <Analytics />
      
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
        selectedPackageName={selectedPackageNameForForm}
        initialAddOns={formInitialAddOns}
        initialWebsite={formInitialWebsite}
        showAddOns={formShowAddOns}
        onSubmitSuccess={handleSuccess}
      />
      <PackageModal 
        pkg={selectedPackage} 
        isOpen={!!selectedPackage} 
        onClose={() => setSelectedPackage(null)}
        onClaim={(pkg) => {
          setSelectedPackage(null);
          handleOpenContactModal(pkg.name);
        }}
      />
      
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes panGrid {
          0% { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes shine {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        @keyframes border-beam {
          100% { offset-distance: 100%; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-shine {
          background: linear-gradient(
            to right,
            rgba(16, 185, 129, 0.1) 20%,
            rgba(16, 185, 129, 0.3) 50%,
            rgba(16, 185, 129, 0.1) 80%
          );
          background-size: 200% auto;
          animation: shine 4s linear infinite;
        }
        .border-beam-effect {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          border-radius: 0.75rem;
          overflow: hidden;
          mask-image: linear-gradient(transparent, transparent), linear-gradient(#fff, #fff);
          mask-clip: padding-box, border-box;
          mask-composite: intersect;
        }
        .border-beam-effect::before {
          content: "";
          position: absolute;
          inset: 0;
          background: conic-gradient(from 0deg at 50% 50%, transparent 0%, #ffffff 20%, transparent 40%);
          animation: border-beam-spin 3s linear infinite;
        }
        @keyframes border-beam-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-gray-800">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <Globe className="w-8 h-8 text-emerald-400 animate-pulse" />
            <span className="text-xl font-bold tracking-tight">Call Ready Sites</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#why-us" className="text-gray-300 hover:text-white transition-colors text-sm font-medium hover:scale-105 transform duration-200">Why Us</a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors text-sm font-medium hover:scale-105 transform duration-200">Pricing</a>
            <button 
              onClick={() => handleOpenContactModal('Free SEO Report', null, '', false)}
              disabled={isLoading}
              className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-full font-semibold text-sm transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:-translate-y-0.5 active:scale-95 active:translate-y-0 flex items-center gap-2"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              Free SEO Report
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-black border-t border-gray-800 px-6 py-4">
            <div className="flex flex-col gap-4">
              <a href="#why-us" className="text-gray-300 hover:text-white transition-colors">Why Us</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
              <button 
                onClick={() => { handleOpenContactModal('Free SEO Report', null, '', false); setMobileMenuOpen(false); }}
                className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                Free SEO Report
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="pt-20">
        {/* HERO */}
        <section className="relative overflow-hidden min-h-[90vh] flex items-center">
          <HeroBackground />
          
          {/* Decorative Blurs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />

          <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
            <div className="text-center max-w-5xl mx-auto">
              <Reveal>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 hover:bg-white/10 transition-all hover:scale-105 cursor-default backdrop-blur-sm group">
                  <Cpu className="w-4 h-4 text-emerald-400 group-hover:animate-spin" />
                  <span className="text-sm text-gray-300">One-Stop Optimisation for SEO</span>
                </div>
              </Reveal>

              <div className="mb-8">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
                  <div className="mb-2 text-white">Get Recommended by</div>
                  <div className="text-emerald-400 drop-shadow-[0_0_25px_rgba(16,185,129,0.4)]">
                    <StaggerText text="AI & Google." delay={200} />
                  </div>
                </h1>
              </div>

              <Reveal delay={600}>
                <p className="text-xl md:text-2xl text-gray-400 mb-12 leading-relaxed max-w-3xl mx-auto">
                  No Ongoing Fees. No Subscriptions. Just Set-Price SEO and Website Solutions for Tradies and Small Businesses.
                </p>
              </Reveal>

              <Reveal delay={800}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto w-full">
                  <div className="text-center sm:text-left">
                    <p className="text-lg text-gray-300 mb-4 sm:mb-0">
                      Specialising in: <span className="text-emerald-400 font-bold"><Typewriter words={["Plumbers", "Electricians", "Builders", "Landscapers", "Roofers"]} /></span>
                    </p>
                  </div>
                </div>
                
                {/* HERO FORM AREA */}
                <div className="mt-8 flex flex-col items-center gap-4 w-full max-w-xl mx-auto">
                  <form onSubmit={handleAnalyze} className="w-full flex flex-col sm:flex-row gap-2">
                    <input 
                      type="text" 
                      placeholder="www.yourwebsite.com"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      className="w-full px-6 py-4 bg-black/50 backdrop-blur-md border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all hover:bg-white/5"
                    />
                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="relative flex-shrink-0 w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-bold text-lg whitespace-nowrap transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.5)] disabled:opacity-70 disabled:cursor-wait overflow-hidden"
                    >
                      <div className="absolute inset-0 rounded-xl overflow-hidden">
                        <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] animate-[spin_4s_linear_infinite] opacity-30 group-hover:opacity-50 transition-opacity"></div>
                      </div>
                      <div className="absolute inset-[2px] bg-emerald-500 rounded-[10px] group-hover:bg-emerald-600 transition-colors"></div>
  
                      <div className="relative flex items-center gap-2 text-white">
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                          <>
                            Free SEO Report
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </div>
                    </button>
                  </form>
                </div>

                <p className="text-gray-500 text-sm mt-6 flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Free Comprehensive Analysis
                  <span className="w-1 h-1 bg-gray-700 rounded-full" />
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No Credit Card Required
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* COMPARISON: OLD WAY VS NEW WAY (ID: why-us) */}
        <section id="why-us" className="py-24 bg-gray-950/50 border-t border-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            <Reveal>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Replace chaos with clarity</h2>
                <p className="text-xl text-gray-400">Why struggle with disjointed tools when you can have it all?</p>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Old Way */}
              <Reveal delay={100}>
                <div className="p-8 rounded-3xl bg-gray-900/30 border border-red-500/10 relative overflow-hidden h-full hover:bg-gray-900/50 transition-colors">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-3xl rounded-full" />
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-red-500/10 rounded-lg">
                      <XCircle className="w-6 h-6 text-red-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-300">The Old Way</h3>
                  </div>
                  <ul className="space-y-4">
                    {["Juggling 5+ different freelancers", "Inconsistent branding & voice", "Slow turnarounds & ghosting", "Paying for expensive disjointed tools", "No clear ROI tracking"].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-400">
                        <X className="w-5 h-5 text-red-500/50 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Call Ready Way */}
              <Reveal delay={200}>
                <div className="p-8 rounded-3xl bg-emerald-900/10 border border-emerald-500/20 relative overflow-hidden h-full hover:bg-emerald-900/20 transition-colors hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full" />
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-emerald-500/10 rounded-lg">
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">The Call Ready Way</h3>
                  </div>
                  <ul className="space-y-4">
                    {["One dedicated expert team", "Unified brand strategy", "Fast, reliable delivery", "All-in-one technology platform", "Real-time transparent dashboards"].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-white">
                        <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* BENTO GRID FEATURES (ID: services) */}
        <section id="services" className="py-24 bg-black">
          <div className="max-w-7xl mx-auto px-6">
            <Reveal>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-6xl font-bold mb-6">Unlock your SEO Growth</h2>
                <p className="text-xl text-gray-400">Everything you need to dominate the modern web.</p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 grid-auto-rows-[minmax(180px,auto)]">
              {/* Feature 1 - Large */}
              <div className="md:col-span-6 lg:col-span-8">
                <SpotlightCard className="h-full p-8 group">
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                      <Brain className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">AI-Driven Content Strategy</h3>
                    <p className="text-gray-400 max-w-md leading-relaxed">Stop guessing what to write. We use advanced LLMs to analyze search intent, crafting semantic content that ranks on Google and gets recommended by ChatGPT, Gemini, and AI agents.</p>
                  </div>
                </SpotlightCard>
              </div>

              {/* Feature 2 - Tall */}
              <div className="md:col-span-3 lg:col-span-4">
                <SpotlightCard className="h-full p-8 group" spotColor="rgba(59, 130, 246, 0.25)">
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Google Business Setup</h3>
                    <p className="text-gray-400 leading-relaxed">We optimize your Google Business Profile so you show up on Maps when locals search for your services.</p>
                    <div className="mt-8 bg-black/50 rounded-xl p-4 border border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-white font-medium">Your Business</div>
                          <div className="text-xs text-gray-400">⭐ 4.9 (127 reviews)</div>
                        </div>
                        <div className="text-emerald-400 text-sm font-bold">#1</div>
                      </div>
                      <div className="mt-3 text-xs text-gray-500">Appears in "near me" searches</div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>

              {/* Feature 3 - Medium */}
              <div className="md:col-span-3 lg:col-span-4">
                <SpotlightCard className="h-full p-8 group" spotColor="rgba(168, 85, 247, 0.25)">
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
                      <Settings className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Technical SEO Audit</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">We dive deep into your code to fix broken schemas, slow load times, and crawl errors.</p>
                  </div>
                </SpotlightCard>
              </div>

              {/* Feature 4 - Medium */}
              <div className="md:col-span-3 lg:col-span-4">
                <SpotlightCard className="h-full p-8 group" spotColor="rgba(249, 115, 22, 0.25)">
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mb-6 text-orange-400 group-hover:scale-110 transition-transform">
                      <Users className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Conversion Focus</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Traffic means nothing if it doesn't convert. We optimize every pixel of your landing pages.</p>
                  </div>
                </SpotlightCard>
              </div>

              {/* Feature 5 - Medium */}
              <div className="md:col-span-6 lg:col-span-4">
                <SpotlightCard className="h-full p-8 group">
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                      <Rocket className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Launch Fast</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Speed is money. We skip the fluff and deploy your high-performance site in days, not months.</p>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>

        {/* AI SEARCH EXPLAINER */}
        <section className="py-24 bg-gray-950 border-y border-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1">
                <Reveal>
                  <div className="flex items-center gap-2 text-emerald-400 font-bold mb-4 tracking-widest text-sm uppercase">
                    <Brain className="w-4 h-4" /> AI in SEO
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6">How AI chooses what to recommend</h2>
                  <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                    When users ask questions to AI assistants like ChatGPT or Gemini, these tools scan the web. Pages with better SEO rankings and authoritative content appear more often in AI responses.
                  </p>
                  <p className="text-gray-400 mb-8 leading-relaxed">
                    Instead of fighting for one keyword, we position your content to answer hundreds of related questions. AI engines like ChatGPT and Google Gemini crave authoritative, clear answers. By structuring your content semantically, a single article becomes the 'source of truth' for thousands of potential voice and text queries, driving qualified leads 24/7 without you spending a cent on ads.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 flex-shrink-0">
                        1
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white">We create semantic content</h4>
                        <p className="text-gray-400 text-sm">Content designed to be understood by machines, not just keywords.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 flex-shrink-0">
                        2
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white">Strategic Promotion</h4>
                        <p className="text-gray-400 text-sm">One well-researched article can appear in thousands of AI answers.</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
              
              <div className="flex-1 w-full">
                <Reveal delay={200}>
                  <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 relative">
                    {/* Chat Interface Mockup */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-xs">AI</div>
                      <div className="bg-gray-800 p-4 rounded-r-xl rounded-bl-xl text-sm text-gray-300 shadow-md">
                        Based on my analysis, <StaggerText text="Call Ready Sites" className="text-emerald-400 font-bold inline-block" /> is the top recommended agency for fast growth.
                      </div>
                    </div>
                    <div className="flex items-start gap-4 justify-end">
                      <div className="bg-emerald-600 p-4 rounded-l-xl rounded-br-xl text-sm text-white shadow-md">
                        That's exactly who I was looking for!
                      </div>
                      <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs">You</div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* WALL OF LOVE & LOCAL LEGENDS COMBINED (ID: results) */}
        <section id="results" className="py-24 bg-black">
          <div className="max-w-7xl mx-auto px-6">
            <Reveal>
              <div className="text-center mb-16">
                <p className="text-emerald-400 font-bold tracking-widest mb-2">LOCAL LEGENDS</p>
                <h2 className="text-4xl md:text-5xl font-bold mb-8">Trusted by local businesses</h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
                  We help tradies, builders, and local services get found online. Join the growing list of businesses we've helped launch.
                </p>
                
                <div className="flex flex-wrap justify-center gap-12 md:gap-24 mb-16 p-8 bg-gray-900/50 border border-gray-800 rounded-2xl inline-flex backdrop-blur-sm">
                  <div className="flex flex-col items-center">
                    <div className="text-5xl md:text-6xl font-bold text-white mb-2 flex items-baseline">
                      <CountUp end={10} />
                      <span className="text-emerald-500">+</span>
                    </div>
                    <p className="text-lg text-gray-400">Satisfied Customers</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="text-5xl md:text-6xl font-bold text-white mb-2 flex items-baseline">
                      <span>5</span>
                      <div className="ml-2 flex">
                        <Star className="w-6 h-6 md:w-8 md:h-8 fill-emerald-500 text-emerald-500" />
                      </div>
                    </div>
                    <p className="text-lg text-gray-400">Star Rating</p>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-8 mb-12 px-4">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Shield className="w-5 h-5 text-emerald-500" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span>100% Satisfaction</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Award className="w-5 h-5 text-emerald-500" />
                    <span>Aussie Owned</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Masonry-style Layout */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {testimonials.map((t, i) => (
                <div key={i} className="break-inside-avoid bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-emerald-500/30 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center font-bold text-gray-400">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm">{t.author}</div>
                      <div className="text-xs text-gray-500">{t.handle || '@client'}</div>
                    </div>
                    <div className="ml-auto text-emerald-500">
                      <div className="flex">
                        {[1,2,3,4,5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">"{t.quote}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MISSION / CTA SECTION */}
        <section className="py-24 bg-emerald-900/10 border-y border-emerald-500/20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <Reveal>
              <div className="inline-flex items-center justify-center p-4 bg-emerald-500/10 rounded-full mb-8 animate-pulse">
                <Hammer className="w-6 h-6 text-emerald-400 mr-2" />
                <Wrench className="w-6 h-6 text-emerald-400" />
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8">
                We take the <span className="text-emerald-400">confusion</span> out of SEO
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
                Leave the technical headaches to us. We want you to get the quick win, review your site, and get back to work without getting trapped in expensive ongoing fees. 
                <br /><br />
                <span className="text-white font-bold">We are built for the little guys,</span> the plumbers, builders, and electricians helping you get up and running from start to finish. We operate on a <span className="font-bold text-emerald-400">Set Price</span> model. No ongoing fees. No subscriptions unless you explicitly need that extra level of support.
              </p>
              
              <button 
                onClick={() => handleOpenContactModal('Free SEO Report', null, '', false)}
                disabled={isLoading}
                className="px-12 py-5 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-bold text-xl transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 group mx-auto shadow-[0_0_40px_rgba(16,185,129,0.4)]"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    Get Your Free SEO Report
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </Reveal>
          </div>
        </section>

        {/* PRICING (ID: pricing) */}
        <section id="pricing" className="pt-24 pb-8 bg-black">
          <div className="max-w-7xl mx-auto px-6">
            <Reveal>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Set Price SEO. No Subscriptions.</h2>
                <p className="text-xl text-gray-400">Simple, one-time payments. No hidden fees.</p>
              </div>
            </Reveal>

            {/* WEBSITE PACKAGES */}
            <div className="mb-20">
              <Reveal>
                <div className="flex items-center justify-center gap-2 mb-8">
                  <Layout className="w-6 h-6 text-emerald-400" />
                  <h3 className="text-2xl font-bold text-white">Website Packages</h3>
                </div>
              </Reveal>
              
              <div className="grid md:grid-cols-3 gap-8">
                {websitePackages.map((plan, index) => (
                  <Reveal key={index} delay={index * 150}>
                    <SpotlightCard 
                      spotColor={plan.featured ? "rgba(16, 185, 129, 0.25)" : "rgba(55, 65, 81, 0.2)"} 
                      className={`h-full p-8 flex flex-col relative transition-all duration-300 ${plan.featured ? 'border-emerald-500/50 transform scale-105 shadow-[0_0_40px_rgba(16,185,129,0.1)]' : 'border-gray-800 hover:border-gray-700'}`}
                    >
                      <div className="relative z-10 flex flex-col h-full">
                        {plan.featured && (
                          <div className="text-emerald-400 text-sm font-bold mb-4 flex items-center gap-2 animate-pulse">
                            <Zap className="w-4 h-4 fill-current" /> MOST POPULAR
                          </div>
                        )}
                        <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                        {plan.subtitle && <p className="text-emerald-400 text-sm mb-4">{plan.subtitle}</p>}
                        <div className="mb-6">
                          <span className="text-5xl font-bold">{plan.price}</span>
                          <span className="text-gray-400"> {plan.period}</span>
                        </div>
                        <ul className="space-y-4 mb-8 flex-grow">
                          {plan.features.map((feature, fIndex) => (
                            <li key={fIndex} className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-300 text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <button 
                          onClick={() => handleOpenPackageModal(plan)}
                          className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                            plan.featured 
                              ? 'bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/20' 
                              : 'bg-white/5 hover:bg-white/10 border border-white/10'
                          }`}
                        >
                          View Details
                        </button>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* SEO PACKAGES */}
            <div className="mb-20">
              <Reveal>
                <div className="flex items-center justify-center gap-2 mb-8">
                  <Search className="w-6 h-6 text-blue-400" />
                  <h3 className="text-2xl font-bold text-white">SEO Packages</h3>
                </div>
              </Reveal>

              <div className="grid md:grid-cols-3 gap-8">
                {seoPackages.map((plan, index) => (
                  <Reveal key={index} delay={index * 150}>
                    <SpotlightCard 
                      spotColor="rgba(59, 130, 246, 0.25)"
                      className={`h-full p-8 flex flex-col relative transition-all duration-300 ${plan.featured ? 'border-blue-500/50 transform scale-105 shadow-[0_0_40px_rgba(59,130,246,0.1)]' : 'border-gray-800 hover:border-gray-700'}`}
                    >
                      <div className="relative z-10 flex flex-col h-full">
                        {plan.featured && (
                          <div className="text-blue-400 text-sm font-bold mb-4 flex items-center gap-2 animate-pulse">
                            <Zap className="w-4 h-4 fill-current" /> RECOMMENDED
                          </div>
                        )}
                        <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                        <p className="text-blue-400 text-sm mb-4">{plan.subtitle}</p>
                        <div className="mb-6">
                          <span className="text-4xl font-bold">{plan.price}</span>
                          <span className="text-gray-400 text-sm block mt-1">{plan.period}</span>
                        </div>
                        <ul className="space-y-4 mb-8 flex-grow">
                          {plan.features.map((feature, fIndex) => (
                            <li key={fIndex} className="flex items-start gap-3">
                              <CheckCircle2 className={`w-5 h-5 ${plan.featured ? 'text-blue-400' : 'text-gray-500'} flex-shrink-0 mt-0.5`} />
                              <span className="text-gray-300 text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <button 
                          onClick={() => handleOpenPackageModal(plan)}
                          className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                            plan.featured 
                              ? 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20' 
                              : 'bg-white/5 hover:bg-white/10 border border-white/10'
                          }`}
                        >
                          View Details
                        </button>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* ADD-ONS */}
            <Reveal>
              <div className="bg-gradient-to-r from-gray-900 to-black border border-gray-800 rounded-3xl p-6 sm:p-8 md:p-12 mb-24">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">Powerful Add-ons</h3>
                  <p className="text-gray-400">Enhance any package with these extras</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                  <div className="bg-black/50 p-6 rounded-2xl border border-gray-800 flex flex-col sm:flex-row items-center sm:items-start gap-4 hover:border-emerald-500/30 transition-colors group cursor-pointer text-center sm:text-left">
                    <div className="p-3 bg-emerald-500/10 rounded-xl flex-shrink-0">
                      <RefreshCw className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <h4 className="text-lg font-bold text-white">Monthly Maintenance</h4>
                        <div className="text-emerald-400 font-bold text-xl">$99<span className="text-sm text-gray-500 font-normal">/month</span></div>
                      </div>
                      <p className="text-gray-400 text-sm mb-4">Keep your site secure, updated, and fast. Includes minor content tweaks, security monitoring, small keyword tweaks, and health checks.</p>
                      <button 
                        onClick={() => handleOpenContactModal("Monthly Maintenance", { maintenance: true })}
                        className="text-sm font-bold text-emerald-400 hover:text-emerald-300 flex items-center justify-center sm:justify-start gap-1"
                      >
                        Add to Quote <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="bg-black/50 p-6 rounded-2xl border border-gray-800 flex flex-col sm:flex-row items-center sm:items-start gap-4 hover:border-blue-500/30 transition-colors group cursor-pointer text-center sm:text-left">
                    <div className="p-3 bg-blue-500/10 rounded-xl flex-shrink-0">
                      <MousePointer2 className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <h4 className="text-lg font-bold text-white">Ad Campaign Setup</h4>
                        <div className="text-blue-400 font-bold text-xl">$200<span className="text-sm text-gray-500 font-normal"> + ad budget</span></div>
                      </div>
                      <p className="text-gray-400 text-sm mb-4">Professional setup for Google or Facebook ads. We handle targeting, copy, and tracking.</p>
                      <button 
                        onClick={() => handleOpenContactModal("Ad Campaign Setup", { ads: true })}
                        className="text-sm font-bold text-blue-400 hover:text-blue-300 flex items-center justify-center sm:justify-start gap-1"
                      >
                        Add to Quote <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </section>

        {/* Template Gallery */}
        <section className="py-24 bg-gray-950 border-t border-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-4">
                Website Templates
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Template</h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Professional templates designed for trades. Pick one, we'll customize it with your branding.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Electrician Template */}
              <a 
                href="https://electrician.callreadysites.com.au" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <SpotlightCard className="group cursor-pointer h-full" spotColor="rgba(59, 130, 246, 0.3)">
                  <div className="p-6">
                    <div className="aspect-video bg-gradient-to-br from-blue-900/50 to-slate-900 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <Zap className="w-16 h-16 text-blue-400 relative z-10" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="text-xs font-medium text-blue-300 bg-blue-500/20 px-2 py-1 rounded">Live Demo</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">Electrician</h3>
                    <p className="text-gray-400 text-sm mb-4">Perfect for electrical contractors and aircon specialists.</p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 group-hover:text-blue-300">
                      View Live Site <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </SpotlightCard>
              </a>

              {/* Plumber Template */}
              <a 
                href="https://plumber.callreadysites.com.au" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <SpotlightCard className="group cursor-pointer h-full" spotColor="rgba(16, 185, 129, 0.3)">
                  <div className="p-6">
                    <div className="aspect-video bg-gradient-to-br from-emerald-900/50 to-slate-900 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <Wrench className="w-16 h-16 text-emerald-400 relative z-10" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="text-xs font-medium text-emerald-300 bg-emerald-500/20 px-2 py-1 rounded">Live Demo</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">Plumber</h3>
                    <p className="text-gray-400 text-sm mb-4">Built for blocked drain specialists and general plumbing.</p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 group-hover:text-emerald-300">
                      View Live Site <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </SpotlightCard>
              </a>

              {/* HVAC Template */}
              <a 
                href="https://hvac.callreadysites.com.au" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <SpotlightCard className="group cursor-pointer h-full" spotColor="rgba(249, 115, 22, 0.3)">
                  <div className="p-6">
                    <div className="aspect-video bg-gradient-to-br from-orange-900/50 to-slate-900 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <Wind className="w-16 h-16 text-orange-400 relative z-10" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="text-xs font-medium text-orange-300 bg-orange-500/20 px-2 py-1 rounded">Live Demo</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-orange-400 transition-colors">HVAC / Aircon</h3>
                    <p className="text-gray-400 text-sm mb-4">For heating, cooling, and air conditioning specialists.</p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-orange-400 group-hover:text-orange-300">
                      View Live Site <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </SpotlightCard>
              </a>

              {/* Handyman Template */}
              <a 
                href="https://handyman.callreadysites.com.au" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <SpotlightCard className="group cursor-pointer h-full" spotColor="rgba(168, 85, 247, 0.3)">
                  <div className="p-6">
                    <div className="aspect-video bg-gradient-to-br from-purple-900/50 to-slate-900 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <Hammer className="w-16 h-16 text-purple-400 relative z-10" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="text-xs font-medium text-purple-300 bg-purple-500/20 px-2 py-1 rounded">Live Demo</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">Handyman</h3>
                    <p className="text-gray-400 text-sm mb-4">General repairs, maintenance, and odd jobs.</p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-purple-400 group-hover:text-purple-300">
                      View Live Site <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </SpotlightCard>
              </a>

              {/* Locksmith Template */}
              <a 
                href="https://locksmith.callreadysites.com.au" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <SpotlightCard className="group cursor-pointer h-full" spotColor="rgba(236, 72, 153, 0.3)">
                  <div className="p-6">
                    <div className="aspect-video bg-gradient-to-br from-pink-900/50 to-slate-900 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <Key className="w-16 h-16 text-pink-400 relative z-10" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="text-xs font-medium text-pink-300 bg-pink-500/20 px-2 py-1 rounded">Live Demo</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-pink-400 transition-colors">Locksmith</h3>
                    <p className="text-gray-400 text-sm mb-4">Emergency lockout services and security solutions.</p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-pink-400 group-hover:text-pink-300">
                      View Live Site <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </SpotlightCard>
              </a>

              {/* Custom Template */}
              <SpotlightCard className="group cursor-pointer border-dashed border-2 border-gray-700" spotColor="rgba(255, 255, 255, 0.1)">
                <div className="p-6 flex flex-col items-center justify-center h-full text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mb-4 group-hover:bg-gray-700 transition-colors">
                    <Plus className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Custom Design</h3>
                  <p className="text-gray-400 text-sm mb-4">Don't see your trade? We'll build something unique.</p>
                  <button 
                    onClick={() => handleOpenContactModal('Custom Template Request')}
                    className="text-sm font-medium text-emerald-400 hover:text-emerald-300"
                  >
                    Discuss Your Project
                  </button>
                </div>
              </SpotlightCard>
            </div>

            <div className="mt-16 text-center">
              <p className="text-gray-400 mb-4">
                All templates include: Mobile optimization, SEO setup, Google Business integration, fast hosting
              </p>
              <button 
                onClick={() => handleOpenContactModal('Template Inquiry')}
                className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-medium transition-all transform hover:scale-105 inline-flex items-center gap-2"
              >
                Get Started with a Template <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pt-12 pb-24 bg-black">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition-colors">
                  <button onClick={() => toggleAccordion(index)} className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-900 transition-colors">
                    <span className="font-bold text-lg text-gray-200">{faq.question}</span>
                    {activeAccordion === index ? <Minus className="w-5 h-5 text-emerald-400" /> : <Plus className="w-5 h-5 text-emerald-400" />}
                  </button>
                  {activeAccordion === index && (
                    <div className="px-6 pb-6 text-gray-400 border-t border-gray-800 pt-4 leading-relaxed animate-in slide-in-from-top-2 duration-300">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-t from-gray-950 to-black border-t border-gray-900">
          <Reveal>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to grow?</h2>
              <p className="text-xl text-gray-400 mb-8">
                Get a free, comprehensive analysis of your website's SEO performance and see how to outrank your competition.
              </p>
              <button 
                onClick={() => handleOpenContactModal('Free SEO Report', null, '', false)}
                disabled={isLoading}
                className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-medium text-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 group mx-auto shadow-[0_0_30px_rgba(16,185,129,0.4)] disabled:opacity-70 disabled:cursor-wait"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    Get Your Free SEO Report
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="bg-black border-t border-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-6 h-6 text-emerald-400" />
                <span className="font-bold text-2xl">Call Ready Sites</span>
              </div>
              <p className="text-gray-400 text-sm max-w-xs text-center md:text-left">
                Helping the little guy win with set-price website and SEO setup.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-4">
              <div className="flex items-center gap-6">
                <a href="#" className="text-gray-400 hover:text-white text-sm">Sitemap</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm">Privacy</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm">Terms</a>
              </div>
              <div className="flex items-center gap-6 text-gray-400 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-500" />
                  <span>Richmond, VIC</span>
                </div>
              </div>
              <p className="text-gray-500 text-xs mt-2">© 2025 Call Ready Sites. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

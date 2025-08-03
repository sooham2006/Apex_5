import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail, Sparkles, Code, Palette } from 'lucide-react';

const Hero: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = 'Full-Stack Developer & UI/UX Designer';

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timer = setTimeout(() => {
        setTypedText(fullText.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, fullText]);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg')] bg-cover bg-center opacity-5"></div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-amber-400/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        {/* Floating Icons */}
        <div className="absolute -top-20 left-10 animate-bounce animation-delay-500">
          <Code className="w-8 h-8 text-amber-400/60" />
        </div>
        <div className="absolute -top-16 right-16 animate-bounce animation-delay-1000">
          <Palette className="w-6 h-6 text-purple-400/60" />
        </div>
        <div className="absolute top-32 -left-8 animate-bounce animation-delay-1500">
          <Sparkles className="w-7 h-7 text-pink-400/60" />
        </div>
        
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-amber-200 to-white bg-clip-text text-transparent mb-6 leading-tight animate-fade-in">
            Alex Johnson
          </h1>
          <div className="h-16 flex items-center justify-center">
            <p className="text-xl md:text-2xl bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent font-light">
              {typedText}
              <span className="animate-pulse text-amber-400">|</span>
            </p>
          </div>
        </div>

        <p className="text-lg md:text-xl text-slate-200 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-500">
          Crafting exceptional digital experiences with modern technologies and timeless design principles. 
          Passionate about creating user-centered solutions that make a difference.
        </p>

        <div className="flex justify-center space-x-6 mb-12 animate-fade-in-up animation-delay-1000">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-full text-white hover:from-amber-500/20 hover:to-orange-500/20 transition-all duration-500 hover:scale-125 hover:rotate-12 shadow-lg hover:shadow-amber-500/25"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-full text-white hover:from-blue-500/20 hover:to-cyan-500/20 transition-all duration-500 hover:scale-125 hover:rotate-12 shadow-lg hover:shadow-blue-500/25"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:hello@alexjohnson.dev"
            className="p-4 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-full text-white hover:from-purple-500/20 hover:to-pink-500/20 transition-all duration-500 hover:scale-125 hover:rotate-12 shadow-lg hover:shadow-purple-500/25"
          >
            <Mail size={24} />
          </a>
        </div>

        <div className="space-y-4 sm:space-y-0 sm:space-x-6 sm:flex sm:justify-center animate-fade-in-up animation-delay-1500">
          <button
            onClick={scrollToAbout}
            className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl font-semibold hover:from-amber-500 hover:to-orange-500 transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-amber-500/50 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            <span className="relative">View My Work</span>
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group w-full sm:w-auto px-8 py-4 border-2 border-white/50 text-white rounded-xl font-semibold hover:border-white hover:bg-white hover:text-slate-900 transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-white/25 backdrop-blur-sm relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            <span className="relative">Get In Touch</span>
          </button>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-amber-400 transition-all duration-500 animate-bounce hover:scale-125"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;
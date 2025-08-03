import React from 'react';
import { Code, Palette, Zap, Users, Award, Target, Lightbulb, Heart } from 'lucide-react';

const About: React.FC = () => {
  const skills = [
    { name: 'Frontend Development', level: 95, icon: Code },
    { name: 'UI/UX Design', level: 88, icon: Palette },
    { name: 'Performance Optimization', level: 92, icon: Zap },
    { name: 'Team Collaboration', level: 90, icon: Users },
  ];

  const technologies = [
    'React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB',
    'Tailwind CSS', 'Figma', 'Docker', 'AWS', 'Git', 'Jest'
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border border-amber-200 rounded-full"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-purple-200 rounded-full"></div>
        <div className="absolute bottom-32 left-1/3 w-40 h-40 border border-blue-200 rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent mb-4 animate-fade-in">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-orange-600 mx-auto mb-8 animate-fade-in animation-delay-300"></div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-500">
            I'm a passionate developer with 5+ years of experience creating digital solutions 
            that bridge the gap between design and functionality.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="animate-fade-in-left animation-delay-700">
            <div className="mb-8">
              <img
                src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
                alt="Professional headshot"
                className="w-72 h-72 rounded-full mx-auto lg:mx-0 object-cover shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 ring-4 ring-amber-100 hover:ring-amber-200"
                loading="lazy"
              />
            </div>
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
              <p className="text-lg text-slate-700 leading-relaxed mb-6 pl-8">
              With a background in both computer science and design, I bring a unique perspective 
              to every project. I believe in creating not just functional applications, but 
              experiences that users genuinely enjoy.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed pl-8">
              When I'm not coding, you'll find me exploring new design trends, contributing to 
              open-source projects, or mentoring aspiring developers in the community.
              </p>
            </div>
          </div>

          <div className="animate-fade-in-right animation-delay-900">
            <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center">
              <Award className="w-6 h-6 text-amber-600 mr-3" />
              Core Skills
            </h3>
            <div className="space-y-6">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div key={skill.name} className="group hover:transform hover:scale-105 transition-all duration-300">
                    <div className="flex items-center mb-2">
                      <div className="p-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg mr-3 group-hover:from-amber-200 group-hover:to-orange-200 transition-all duration-300">
                        <Icon className="w-5 h-5 text-amber-600" />
                      </div>
                      <span className="font-medium text-slate-700 flex-1">{skill.name}</span>
                      <span className="text-sm font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden shadow-inner">
                      <div
                        className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 h-3 rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${index * 200}ms`
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 animate-shimmer"></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20 animate-fade-in-up animation-delay-1100">
          <h3 className="text-2xl font-bold text-slate-800 mb-12 text-center flex items-center justify-center">
            <Heart className="w-6 h-6 text-red-500 mr-3" />
            Core Values
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: 'Precision', desc: 'Every pixel matters in creating perfect user experiences' },
              { icon: Lightbulb, title: 'Innovation', desc: 'Constantly exploring new technologies and creative solutions' },
              { icon: Users, title: 'Collaboration', desc: 'Building strong relationships with clients and team members' }
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="text-center group hover:transform hover:scale-105 transition-all duration-500">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-amber-200 group-hover:to-orange-200 group-hover:shadow-lg transition-all duration-300">
                    <Icon className="w-8 h-8 text-amber-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-800 mb-2">{value.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="animate-fade-in-up animation-delay-1300">
          <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center flex items-center justify-center">
            <Code className="w-6 h-6 text-amber-600 mr-3" />
            Technologies & Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 rounded-full text-sm font-medium hover:from-amber-100 hover:to-orange-100 hover:text-amber-800 hover:shadow-lg hover:scale-110 transition-all duration-300 border border-slate-200 hover:border-amber-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
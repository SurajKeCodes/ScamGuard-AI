import React from 'react';
import { ResumeData, ResumeTheme } from '../types';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface ResumeTemplateProps {
  data: ResumeData;
  theme: ResumeTheme;
  id?: string;
}

export const ResumeTemplate: React.FC<ResumeTemplateProps> = ({ data, theme, id }) => {
  
  // Theme Configurations
  const styles = {
    modern: {
        container: "bg-white text-slate-800",
        header: "border-b-2 border-slate-800 pb-6 mb-8",
        h1: "text-4xl font-serif font-bold text-slate-900 uppercase",
        h2: "text-xl text-slate-600 font-medium",
        sectionTitle: "text-sm font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-2 mb-4",
        grid: "grid grid-cols-1 md:grid-cols-3 gap-8",
        leftCol: "md:col-span-2 space-y-8",
        rightCol: "space-y-8"
    },
    classic: {
        container: "bg-[#fffbf0] text-slate-900",
        header: "text-center border-b border-slate-300 pb-6 mb-8",
        h1: "text-4xl font-serif font-bold text-slate-900",
        h2: "text-lg italic text-slate-600 mt-2",
        sectionTitle: "text-lg font-serif font-bold text-slate-900 border-b-2 border-slate-900 pb-1 mb-4 uppercase text-center",
        grid: "space-y-8", // Single column
        leftCol: "space-y-8",
        rightCol: "grid grid-cols-2 gap-8 pt-6 border-t border-slate-200"
    },
    minimal: {
        container: "bg-white text-slate-800",
        header: "flex justify-between items-end border-b-4 border-slate-900 pb-6 mb-8",
        h1: "text-5xl font-sans font-black text-slate-900 tracking-tighter",
        h2: "text-xl font-light text-slate-500",
        sectionTitle: "text-xl font-bold text-slate-900 mb-4",
        grid: "grid grid-cols-1 md:grid-cols-4 gap-8",
        leftCol: "md:col-span-3 space-y-10 border-l border-slate-100 pl-8",
        rightCol: "space-y-10 text-right md:text-left"
    }
  };

  const currentStyle = styles[theme];

  return (
    <div 
      id={id}
      className={`${currentStyle.container} w-full max-w-[210mm] min-h-[297mm] mx-auto p-8 md:p-12 shadow-2xl origin-top print:shadow-none print:m-0 print:w-full print:max-w-none`}
      style={{ 
          fontFamily: theme === 'classic' ? "'Merriweather', serif" : "'Inter', sans-serif",
          backgroundColor: theme === 'classic' ? '#fffbf0' : '#ffffff' 
      }}
    >
      {/* Header */}
      <header className={currentStyle.header}>
        <div>
            <h1 className={`${currentStyle.h1} print:text-black`}>{data.fullName}</h1>
            <h2 className={`${currentStyle.h2} print:text-gray-600`}>{data.title}</h2>
        </div>
        
        <div className={`flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600 mt-4 print:text-black ${theme === 'classic' ? 'justify-center' : theme === 'minimal' ? 'justify-end flex-col text-right' : ''}`}>
          {data.contact.email && (
            <div className="flex items-center gap-1.5">
              {theme !== 'minimal' && <Mail size={14} />}
              <span>{data.contact.email}</span>
            </div>
          )}
          {data.contact.phone && (
            <div className="flex items-center gap-1.5">
              {theme !== 'minimal' && <Phone size={14} />}
              <span>{data.contact.phone}</span>
            </div>
          )}
          {data.contact.location && (
            <div className="flex items-center gap-1.5">
              {theme !== 'minimal' && <MapPin size={14} />}
              <span>{data.contact.location}</span>
            </div>
          )}
          {data.contact.linkedin && (
            <div className="flex items-center gap-1.5">
              {theme !== 'minimal' && <Linkedin size={14} />}
              <span>{data.contact.linkedin}</span>
            </div>
          )}
          {data.contact.portfolio && (
            <div className="flex items-center gap-1.5">
               {theme !== 'minimal' && <Globe size={14} />}
              <span>{data.contact.portfolio}</span>
            </div>
          )}
        </div>
      </header>

      {/* Layout */}
      <div className={currentStyle.grid}>
        
        {/* Primary Content */}
        <div className={currentStyle.leftCol}>
          
          {/* Summary */}
          {data.summary && (
            <section>
              <h3 className={`${currentStyle.sectionTitle} print:text-black print:border-black`}>
                Profile
              </h3>
              <p className="text-slate-700 leading-relaxed text-sm text-justify print:text-gray-800">
                {data.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {data.experience && data.experience.length > 0 && (
            <section>
              <h3 className={`${currentStyle.sectionTitle} print:text-black print:border-black`}>
                Experience
              </h3>
              <div className="space-y-6">
                {data.experience.map((exp, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-slate-900 text-base print:text-black">{exp.role}</h4>
                      <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded print:text-gray-600 print:bg-gray-100">
                        {exp.duration}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-slate-600 mb-2 italic print:text-gray-700">{exp.company}</div>
                    <ul className="list-disc list-outside ml-4 space-y-1">
                      {exp.points.map((point, j) => (
                        <li key={j} className="text-sm text-slate-700 leading-relaxed pl-1 print:text-gray-800">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {data.projects && data.projects.length > 0 && (
            <section>
              <h3 className={`${currentStyle.sectionTitle} print:text-black print:border-black`}>
                Projects
              </h3>
              <div className="space-y-4">
                {data.projects.map((proj, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-slate-900 text-sm print:text-black">{proj.name}</h4>
                      {proj.tech && <span className="text-xs text-slate-500 font-mono print:text-gray-600">{proj.tech}</span>}
                    </div>
                    <p className="text-sm text-slate-700 print:text-gray-800">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

        {/* Secondary Content */}
        <div className={currentStyle.rightCol}>
          
          {/* Skills */}
          {data.skills && data.skills.length > 0 && (
            <section>
              <h3 className={`${currentStyle.sectionTitle} print:text-black print:border-black`}>
                Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span key={i} className={`text-xs font-medium px-2 py-1 rounded print:border print:border-gray-300 ${theme === 'minimal' ? 'bg-slate-900 text-white print:bg-black' : 'bg-slate-100 text-slate-700 print:bg-gray-100 print:text-black'}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education && data.education.length > 0 && (
            <section>
              <h3 className={`${currentStyle.sectionTitle} print:text-black print:border-black`}>
                Education
              </h3>
              <div className="space-y-4">
                {data.education.map((edu, i) => (
                  <div key={i}>
                    <div className="font-bold text-slate-900 text-sm print:text-black">{edu.school}</div>
                    <div className="text-sm text-slate-700 print:text-gray-800">{edu.degree}</div>
                    <div className="text-xs text-slate-500 mt-1 print:text-gray-600">{edu.year}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

      </div>
    </div>
  );
};
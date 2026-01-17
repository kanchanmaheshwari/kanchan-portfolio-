// 'use client';

// import { ExternalLink, Flower2 } from 'lucide-react';

// interface Project {
//   title: string;
//   description: string;
//   skills: string[];
//   links: { label: string; url: string }[];
// }

// export default function Projects() {
//   const projects: Project[] = [
//     {
//       title: 'Teal Climate – Global Climate Data Expansion',
//       description:
//         'Expanded Teal Climate\'s global climate data coverage by identifying geographic and completeness gaps within datasets related to the Science-Based Targets initiative (SBTi). Analyzed existing data structures, organized and validated climate data from public sources, and contributed to a detailed report outlining data gaps, extrapolation strategies, and validation insights.',
//       skills: ['Data Analysis', 'Data Modeling', 'Machine Learning', 'Data Science'],
//       links: [{ label: 'View Report', url: 'https://docs.google.com/document/d/1qE4av8J38-0qB4cjbQ-ltOckwKrjQk5y/edit' }],
//     },
//     {
//       title: 'Root in Nature – Engagement Analytics Dashboard',
//       description:
//         'Developed interactive Power BI dashboards to analyze engagement across email campaigns, online courses, and YouTube content. Delivered insights related to user acquisition, retention, and content performance to support data-driven strategy and operational decision-making.',
//       skills: ['Power BI', 'DAX', 'Power Query', 'Excel', 'Data Visualization', 'KPI Design'],
//       links: [{ label: 'View Project', url: 'https://docs.google.com/document/d/1SXV-ZunZjrvF2G5ZbGNpwJI9p9uZ92Iu/edit' }],
//     },
//     {
//       title: 'Inclusive Arts Media – Sales & Outreach Dashboard',
//       description:
//         'Developed interactive dashboards in Google Sheets to analyze event performance, revenue streams, and outreach effectiveness. Delivered actionable insights that supported grant applications, licensing opportunities, and improved operational visibility.',
//       skills: ['Google Sheets', 'Excel', 'Data Cleaning', 'Pivot Tables', 'Data Visualization'],
//       links: [
//         { label: 'Dashboard 1', url: 'https://drive.google.com/file/d/1Oko0GODzlfLdHxKxOMfw-xvUA3MQysAh/view' },
//         { label: 'Folder', url: 'https://drive.google.com/drive/folders/1Gq26iry_OadSwLxGBYObQoPSpEhwX5wN' },
//       ],
//     },
//   ];

//   return (
//     <section id="projects" className="py-20 bg-gradient-to-br from-teal-50 via-white to-cyan-50 relative overflow-hidden">
//       {/* Decorative flower */}
//       <div className="absolute top-20 right-5 opacity-10">
//         <Flower2 size={150} className="text-teal-600" />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4">
//             <span className="text-gray-900">Featured </span>
//             <span className="bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">
//               Projects
//             </span>
//           </h2>
//           <div className="w-20 h-1 bg-gradient-to-r from-teal-600 to-teal-400 mx-auto rounded-full"></div>
//         </div>

//         <div className="grid gap-8">
//           {projects.map((project, idx) => (
//             <div
//               key={idx}
//               className="bg-white rounded-xl border-2 border-teal-100 hover:border-teal-600 hover:shadow-lg transition-all duration-300 overflow-hidden group"
//             >
//               <div className="p-8">
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
//                   {project.title}
//                 </h3>

//                 <p className="text-gray-700 text-lg leading-relaxed mb-6">
//                   {project.description}
//                 </p>

//                 <div className="mb-6">
//                   <p className="text-sm font-semibold text-gray-600 mb-3">SKILLS USED</p>
//                   <div className="flex flex-wrap gap-2">
//                     {project.skills.map((skill) => (
//                       <span
//                         key={skill}
//                         className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-medium hover:bg-teal-600 hover:text-white transition-colors duration-200"
//                       >
//                         {skill}
//                       </span>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="flex flex-wrap gap-3">
//                   {project.links.map((link) => (
//                     <a
//                       key={link.label}
//                       href={link.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-teal-600 to-teal-500 text-white font-medium rounded-lg hover:from-teal-700 hover:to-teal-600 transition-all duration-200 gap-2"
//                     >
//                       {link.label}
//                       <ExternalLink size={16} />
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
'use client';

import { ExternalLink } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  skills: string[];
  links: { label: string; url: string }[];
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: 'Teal Climate – Global Climate Data Expansion',
      description:
        'Expanded Teal Climate\'s global climate data coverage by identifying geographic and completeness gaps within datasets related to the Science-Based Targets initiative (SBTi). Analyzed existing data structures, organized and validated climate data from public sources, and contributed to a detailed report outlining data gaps, extrapolation strategies, and validation insights.',
      skills: ['Data Analysis', 'Data Modeling', 'Machine Learning', 'Data Science'],
      links: [{ label: 'View Report', url: 'https://docs.google.com/document/d/1qE4av8J38-0qB4cjbQ-ltOckwKrjQk5y/edit' }],
    },
    {
      title: 'Root in Nature – Engagement Analytics Dashboard',
      description:
        'Developed interactive Power BI dashboards to analyze engagement across email campaigns, online courses, and YouTube content. Delivered insights related to user acquisition, retention, and content performance to support data-driven strategy and operational decision-making.',
      skills: ['Power BI', 'DAX', 'Power Query', 'Excel', 'Data Visualization', 'KPI Design'],
      links: [{ label: 'View Project', url: 'https://docs.google.com/document/d/1SXV-ZunZjrvF2G5ZbGNpwJI9p9uZ92Iu/edit' }],
    },
    {
      title: 'Inclusive Arts Media – Sales & Outreach Dashboard',
      description:
        'Developed interactive dashboards in Google Sheets to analyze event performance, revenue streams, and outreach effectiveness. Delivered actionable insights that supported grant applications, licensing opportunities, and improved operational visibility.',
      skills: ['Google Sheets', 'Excel', 'Data Cleaning', 'Pivot Tables', 'Data Visualization'],
      links: [
        { label: 'Dashboard', url: 'https://drive.google.com/file/d/1Oko0GODzlfLdHxKxOMfw-xvUA3MQysAh/view' },
        { label: 'Folder', url: 'https://drive.google.com/drive/folders/1Gq26iry_OadSwLxGBYObQoPSpEhwX5wN' },
      ],
    },
  ];

  return (
    <section id="projects" style={{ 
      padding: '4rem 1.5rem',
      backgroundColor: '#ffffff'
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ 
            fontSize: 'clamp(2rem, 6vw, 2.5rem)',
            fontWeight: '800',
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.02em'
          }}>
            Featured Projects
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {projects.map((project, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#f8fafb',
                borderRadius: '0.75rem',
                border: '1px solid #e2e8f0',
                padding: '1.75rem',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#06b6d4';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(6, 182, 212, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <h3 style={{ 
                fontSize: '1.3rem', 
                fontWeight: '700', 
                color: '#111827',
                marginBottom: '0.75rem'
              }}>
                {project.title}
              </h3>

              <p style={{ 
                color: '#4b5563',
                fontSize: '1rem',
                lineHeight: '1.7',
                marginBottom: '1.25rem'
              }}>
                {project.description}
              </p>

              <div style={{ marginBottom: '1.25rem' }}>
                <p style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', marginBottom: '0.75rem', letterSpacing: '0.5px' }}>SKILLS USED</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        display: 'inline-block',
                        padding: '0.4rem 0.9rem',
                        backgroundColor: '#e0f2fe',
                        color: '#0369a1',
                        borderRadius: '9999px',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        transition: 'all 0.2s',
                        cursor: 'pointer'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#0d9488';
                        e.currentTarget.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#e0f2fe';
                        e.currentTarget.style.color = '#0369a1';
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.5rem 1.25rem',
                      background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
                      color: 'white',
                      fontWeight: '600',
                      borderRadius: '0.5rem',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'all 0.3s',
                      gap: '0.5rem',
                      boxShadow: '0 2px 8px rgba(13, 148, 136, 0.2)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 4px 15px rgba(13, 148, 136, 0.3)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(13, 148, 136, 0.2)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {link.label}
                    <ExternalLink size={16} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
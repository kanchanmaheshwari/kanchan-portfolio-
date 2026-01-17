// // 'use client';

// // import { Flower2 } from 'lucide-react';

// // interface Job {
// //   title: string;
// //   company: string;
// //   location: string;
// //   date: string;
// //   description: string[];
// // }

// // export default function Experience() {
// //   const jobs: Job[] = [
// //     {
// //       title: 'Data Analyst',
// //       company: 'Purchs',
// //       location: 'Innisfil, Ontario',
// //       date: 'January 2026 – Present',
// //       description: [
// //         'Analyzing an existing conversational AI system to identify inefficiencies in order placement and status inquiries',
// //         'Evaluating and improving voice prompts and customer interaction flows using AI and natural language processing concepts',
// //         'Developing and testing enhancements to improve system accuracy, responsiveness, and user experience',
// //         'Documenting findings and ensuring solutions align with customer service goals and standards',
// //       ],
// //     },
// //     {
// //       title: 'Data Analyst',
// //       company: 'Coeurage Labs',
// //       location: 'Whitby, Ontario',
// //       date: 'November 2025 – January 2026',
// //       description: [
// //         'Researched and evaluated 20+ analytics tools to streamline workflows and improve operational efficiency',
// //         'Piloted high-impact solutions to automate processes',
// //         'Prepared decision reports documenting tool features, integration results, and user feedback',
// //       ],
// //     },
// //     {
// //       title: 'Data Analyst',
// //       company: 'Root in Nature Inc.',
// //       location: 'Ottawa, Ontario',
// //       date: 'September 2025 – November 2025',
// //       description: [
// //         'Analyzed multi-source engagement datasets using Python, SQL, and Excel',
// //         'Developed Power BI dashboards to visualize KPIs, trends, and predictive insights',
// //         'Implemented data cleaning and ETL pipelines to ensure high-quality, analysis-ready datasets',
// //       ],
// //     },
// //     {
// //       title: 'Data Analyst',
// //       company: 'Luz Maria Mack',
// //       location: 'New York, United States',
// //       date: 'July 2025 – September 2025',
// //       description: [
// //         'Audited and consolidated diverse datasets into unified sources',
// //         'Conducted exploratory data analysis to identify trends and correlations',
// //         'Developed dashboards for operational and performance reporting',
// //       ],
// //     },
// //     {
// //       title: 'Data Analyst',
// //       company: 'Teal Climate',
// //       location: 'Ottawa, Ontario',
// //       date: 'April 2025 – June 2025',
// //       description: [
// //         'Analyzed SBTi datasets to identify geographic and completeness gaps',
// //         'Integrated data from public sources to enhance database coverage',
// //       ],
// //     },
// //   ];

// //   return (
// //     <section id="experience" className="py-20 bg-white relative overflow-hidden">
// //       {/* Decorative flower */}
// //       <div className="absolute bottom-20 left-5 opacity-10">
// //         <Flower2 size={150} className="text-teal-600" />
// //       </div>

// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
// //         <div className="text-center mb-12">
// //           <h2 className="text-4xl md:text-5xl font-bold mb-4">
// //             <span className="text-gray-900">Professional </span>
// //             <span className="bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">
// //               Experience
// //             </span>
// //           </h2>
// //           <div className="w-20 h-1 bg-gradient-to-r from-teal-600 to-teal-400 mx-auto rounded-full"></div>
// //         </div>

// //         <div className="space-y-8">
// //           {jobs.map((job, idx) => (
// //             <div key={idx} className="relative">
// //               {/* Timeline connector */}
// //               {idx !== jobs.length - 1 && (
// //                 <div className="absolute left-6 top-20 w-0.5 h-24 bg-gradient-to-b from-teal-600 to-teal-200"></div>
// //               )}

// //               <div className="flex gap-6">
// //                 {/* Timeline dot */}
// //                 <div className="relative flex-shrink-0">
// //                   <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-500 rounded-full border-4 border-white shadow-md flex items-center justify-center">
// //                     <div className="w-2 h-2 bg-white rounded-full"></div>
// //                   </div>
// //                 </div>

// //                 {/* Content */}
// //                 <div className="flex-grow pb-8">
// //                   <div className="bg-gradient-to-br from-white to-teal-50 rounded-xl border-2 border-teal-100 hover:border-teal-600 transition-colors p-6">
// //                     <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
// //                       <div>
// //                         <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
// //                         <p className="text-teal-600 font-semibold">{job.company}</p>
// //                       </div>
// //                       <span className="text-sm text-gray-600 font-medium mt-2 sm:mt-0">{job.date}</span>
// //                     </div>

// //                     <p className="text-gray-600 mb-4">{job.location}</p>

// //                     <ul className="space-y-2">
// //                       {job.description.map((desc, i) => (
// //                         <li key={i} className="flex items-start gap-3 text-gray-700">
// //                           <span className="inline-block w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></span>
// //                           <span>{desc}</span>
// //                         </li>
// //                       ))}
// //                     </ul>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// 'use client';

// import { ExternalLink } from 'lucide-react';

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
//         { label: 'Dashboard', url: 'https://drive.google.com/file/d/1Oko0GODzlfLdHxKxOMfw-xvUA3MQysAh/view' },
//         { label: 'Folder', url: 'https://drive.google.com/drive/folders/1Gq26iry_OadSwLxGBYObQoPSpEhwX5wN' },
//       ],
//     },
//   ];

//   return (
//     <section id="projects" style={{ 
//       padding: '4rem 1.5rem',
//       backgroundColor: '#ffffff'
//     }}>
//       <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
//         <div style={{ marginBottom: '2.5rem' }}>
//           <h2 style={{ 
//             fontSize: 'clamp(2rem, 6vw, 2.5rem)',
//             fontWeight: '800',
//             marginBottom: '1rem',
//             background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
//             WebkitBackgroundClip: 'text',
//             WebkitTextFillColor: 'transparent',
//             backgroundClip: 'text',
//             letterSpacing: '-0.02em'
//           }}>
//             Featured Projects
//           </h2>
//           <div style={{ width: '60px', height: '4px', background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)', borderRadius: '2px' }}></div>
//         </div>

//         <div style={{ display: 'grid', gap: '1.5rem' }}>
//           {projects.map((project, idx) => (
//             <div
//               key={idx}
//               style={{
//                 backgroundColor: '#f8fafb',
//                 borderRadius: '0.75rem',
//                 border: '1px solid #e2e8f0',
//                 padding: '1.75rem',
//                 transition: 'all 0.3s',
//                 cursor: 'pointer'
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.borderColor = '#06b6d4';
//                 e.currentTarget.style.boxShadow = '0 4px 20px rgba(6, 182, 212, 0.15)';
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.borderColor = '#e2e8f0';
//                 e.currentTarget.style.boxShadow = 'none';
//               }}
//             >
//               <h3 style={{ 
//                 fontSize: '1.3rem', 
//                 fontWeight: '700', 
//                 color: '#111827',
//                 marginBottom: '0.75rem'
//               }}>
//                 {project.title}
//               </h3>

//               <p style={{ 
//                 color: '#4b5563',
//                 fontSize: '1rem',
//                 lineHeight: '1.7',
//                 marginBottom: '1.25rem'
//               }}>
//                 {project.description}
//               </p>

//               <div style={{ marginBottom: '1.25rem' }}>
//                 <p style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', marginBottom: '0.75rem', letterSpacing: '0.5px' }}>SKILLS USED</p>
//                 <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
//                   {project.skills.map((skill) => (
//                     <span
//                       key={skill}
//                       style={{
//                         display: 'inline-block',
//                         padding: '0.4rem 0.9rem',
//                         backgroundColor: '#e0f2fe',
//                         color: '#0369a1',
//                         borderRadius: '9999px',
//                         fontSize: '0.85rem',
//                         fontWeight: '600',
//                         transition: 'all 0.2s',
//                         cursor: 'pointer'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.currentTarget.style.backgroundColor = '#0d9488';
//                         e.currentTarget.style.color = 'white';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.currentTarget.style.backgroundColor = '#e0f2fe';
//                         e.currentTarget.style.color = '#0369a1';
//                       }}
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
//                 {project.links.map((link) => (
//                   <a
//                     key={link.label}
//                     href={link.url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     style={{
//                       display: 'inline-flex',
//                       alignItems: 'center',
//                       padding: '0.5rem 1.25rem',
//                       background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
//                       color: 'white',
//                       fontWeight: '600',
//                       borderRadius: '0.5rem',
//                       textDecoration: 'none',
//                       fontSize: '0.95rem',
//                       transition: 'all 0.3s',
//                       gap: '0.5rem',
//                       boxShadow: '0 2px 8px rgba(13, 148, 136, 0.2)'
//                     }}
//                     onMouseEnter={(e) => {
//                       e.currentTarget.style.boxShadow = '0 4px 15px rgba(13, 148, 136, 0.3)';
//                       e.currentTarget.style.transform = 'translateY(-2px)';
//                     }}
//                     onMouseLeave={(e) => {
//                       e.currentTarget.style.boxShadow = '0 2px 8px rgba(13, 148, 136, 0.2)';
//                       e.currentTarget.style.transform = 'translateY(0)';
//                     }}
//                   >
//                     {link.label}
//                     <ExternalLink size={16} />
//                   </a>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';

interface Job {
  title: string;
  company: string;
  location: string;
  date: string;
  description: string[];
}

export default function Experience() {
  const jobs: Job[] = [
    {
      title: 'Data Analyst',
      company: 'Purchs',
      location: 'Innisfil, Ontario',
      date: 'January 2026 – Present',
      description: [
        'Analyzing an existing conversational AI system to identify inefficiencies in order placement and status inquiries',
        'Evaluating and improving voice prompts and customer interaction flows using AI and natural language processing concepts',
        'Developing and testing enhancements to improve system accuracy, responsiveness, and user experience',
        'Documenting findings and ensuring solutions align with customer service goals and standards',
      ],
    },
    {
      title: 'Data Analyst',
      company: 'Coeurage Labs',
      location: 'Whitby, Ontario',
      date: 'November 2025 – January 2026',
      description: [
        'Researched and evaluated 20+ analytics tools to streamline workflows and improve operational efficiency',
        'Piloted high-impact solutions to automate processes',
        'Prepared decision reports documenting tool features, integration results, and user feedback',
      ],
    },
    {
      title: 'Data Analyst',
      company: 'Root in Nature Inc.',
      location: 'Ottawa, Ontario',
      date: 'September 2025 – November 2025',
      description: [
        'Analyzed multi-source engagement datasets using Python, SQL, and Excel',
        'Developed Power BI dashboards to visualize KPIs, trends, and predictive insights',
        'Implemented data cleaning and ETL pipelines to ensure high-quality, analysis-ready datasets',
      ],
    },
    {
      title: 'Data Analyst',
      company: 'Luz Maria Mack',
      location: 'New York, United States',
      date: 'July 2025 – September 2025',
      description: [
        'Audited and consolidated diverse datasets into unified sources',
        'Conducted exploratory data analysis to identify trends and correlations',
        'Developed dashboards for operational and performance reporting',
      ],
    },
    {
      title: 'Data Analyst',
      company: 'Teal Climate',
      location: 'Ottawa, Ontario',
      date: 'April 2025 – June 2025',
      description: [
        'Analyzed SBTi datasets to identify geographic and completeness gaps',
        'Integrated data from public sources to enhance database coverage',
      ],
    },
  ];

  return (
    <section id="experience" style={{ 
      padding: '4rem 1.5rem',
      backgroundColor: '#f8fafb'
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
            Professional Experience
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'space-y-0' }}>
          {jobs.map((job, idx) => (
            <div key={idx} style={{ position: 'relative', marginBottom: '2rem' }}>
              {/* Timeline connector */}
              {idx !== jobs.length - 1 && (
                <div style={{ 
                  position: 'absolute', 
                  left: '24px', 
                  top: '64px', 
                  width: '2px', 
                  height: '96px',
                  background: 'linear-gradient(to bottom, #0d9488, #06b6d4)'
                }}></div>
              )}

              <div style={{ display: 'flex', gap: '1.5rem' }}>
                {/* Timeline dot */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
                    borderRadius: '50%',
                    border: '4px solid white',
                    boxShadow: '0 2px 8px rgba(13, 148, 136, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <div style={{
                      width: '8px',
                      height: '8px',
                      backgroundColor: 'white',
                      borderRadius: '50%'
                    }}></div>
                  </div>
                </div>

                {/* Content */}
                <div style={{ flex: 1, paddingBottom: '1rem' }}>
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    border: '1px solid #e2e8f0',
                    padding: '1.5rem',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#06b6d4';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(6, 182, 212, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                    <div style={{ marginBottom: '0.5rem' }}>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#111827', margin: '0 0 0.25rem 0' }}>{job.title}</h3>
                      <p style={{ color: '#0d9488', fontWeight: '600', margin: '0', fontSize: '1rem' }}>{job.company}</p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem', fontSize: '0.9rem', color: '#64748b' }}>
                      <span>{job.location}</span>
                      <span style={{ fontWeight: '500' }}>{job.date}</span>
                    </div>

                    <ul style={{ margin: '1rem 0 0 0', paddingLeft: 0, listStyle: 'none' }}>
                      {job.description.map((desc, i) => (
                        <li key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.5rem', color: '#4b5563', lineHeight: '1.6' }}>
                          <span style={{
                            display: 'inline-block',
                            width: '6px',
                            height: '6px',
                            backgroundColor: '#0d9488',
                            borderRadius: '50%',
                            marginTop: '0.5rem',
                            flexShrink: 0
                          }}></span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
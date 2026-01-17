// 'use client';

// import { CheckCircle2, Flower2 } from 'lucide-react';

// export default function About() {
//   const highlights = [
//     'Data Analysis & Visualization',
//     'SQL & Python Programming',
//     'Dashboard Development',
//     'ETL & Data Modeling',
//     'Data-Driven Decision Making',
//     'Tableau & Power BI',
//   ];

//   return (
//     <section id="about" className="py-20 bg-white relative overflow-hidden">
//       {/* Decorative flower */}
//       <div className="absolute top-20 left-5 opacity-10">
//         <Flower2 size={150} className="text-teal-600" />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4">
//             <span className="text-gray-900">About </span>
//             <span className="bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">
//               Me
//             </span>
//           </h2>
//           <div className="w-20 h-1 bg-gradient-to-r from-teal-600 to-teal-400 mx-auto rounded-full"></div>
//         </div>

//         <div className="grid md:grid-cols-2 gap-12 items-start">
//           {/* Left - Text */}
//           <div className="space-y-6">
//             <p className="text-lg text-gray-700 leading-relaxed">
//               I'm a dedicated Data Analyst with a strong foundation in analyzing and interpreting complex datasets to drive actionable insights. I'm passionate about transforming raw data into compelling narratives that influence business strategies.
//             </p>

//             <p className="text-lg text-gray-700 leading-relaxed">
//               During my academic and professional experience at York University and various organizations, I've worked on diverse projects involving data modeling, dashboard development, and analytical reporting. I've collaborated with teams across industries to identify trends, optimize processes, and uncover growth opportunities.
//             </p>

//             <p className="text-lg text-gray-700 leading-relaxed">
//               My goal is to leverage analytical expertise to help organizations unlock the full potential of their data and make informed decisions that drive measurable impact.
//             </p>

//             <div className="pt-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Competencies</h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 {highlights.map((item) => (
//                   <div key={item} className="flex items-center space-x-3">
//                     <CheckCircle2 size={20} className="text-teal-600 flex-shrink-0" />
//                     <span className="text-gray-700 font-medium">{item}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Right - Card */}
//           <div className="space-y-6">
//             <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-8 border border-teal-200">
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">Education</h3>
//               <div className="space-y-6">
//                 <div className="border-l-4 border-teal-600 pl-4">
//                   <h4 className="font-semibold text-gray-900">Big Data Analytics Certificate</h4>
//                   <p className="text-teal-600 font-medium">York University, Ontario</p>
//                   <p className="text-gray-600 text-sm">July 2025</p>
//                 </div>
//                 <div className="border-l-4 border-teal-400 pl-4">
//                   <h4 className="font-semibold text-gray-900">Bachelor of Science in Software Engineering</h4>
//                   <p className="text-teal-600 font-medium">ISRA University, Pakistan</p>
//                   <p className="text-gray-600 text-sm">December 2018</p>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-white rounded-xl p-8 border-2 border-teal-200 hover:border-teal-600 transition-colors">
//               <p className="text-center text-gray-700">
//                 <span className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">
//                   6+
//                 </span>
//                 <br />
//                 <span className="text-gray-600 font-medium">Months of Professional Experience</span>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
'use client';

import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    'Data Analysis & Visualization',
    'SQL & Python Programming',
    'Dashboard Development',
    'ETL & Data Modeling',
    'Data-Driven Decision Making',
    'Tableau & Power BI',
  ];

  return (
    <section id="about" style={{ 
      padding: '4rem 1.5rem',
      backgroundColor: '#f8fafb'
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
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
            About Me
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {/* Left - Text */}
          <div>
            <p style={{ 
              fontSize: '1.05rem', 
              color: '#374151', 
              lineHeight: '1.8',
              marginBottom: '1.5rem'
            }}>
              I'm a dedicated Data Analyst with a strong foundation in analyzing and interpreting complex datasets to drive actionable insights. I'm passionate about transforming raw data into compelling narratives that influence business strategies.
            </p>

            <p style={{ 
              fontSize: '1.05rem', 
              color: '#374151', 
              lineHeight: '1.8',
              marginBottom: '1.5rem'
            }}>
              During my academic and professional experience at York University and various organizations, I've worked on diverse projects involving data modeling, dashboard development, and analytical reporting. I've collaborated with teams across industries to identify trends, optimize processes, and uncover growth opportunities.
            </p>

            <p style={{ 
              fontSize: '1.05rem', 
              color: '#374151', 
              lineHeight: '1.8',
              marginBottom: '2rem'
            }}>
              My goal is to leverage analytical expertise to help organizations unlock the full potential of their data and make informed decisions that drive measurable impact.
            </p>

            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#111827', marginBottom: '1rem' }}>Key Competencies</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                {highlights.map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <CheckCircle2 size={20} style={{ color: '#0d9488', flexShrink: 0 }} />
                    <span style={{ color: '#374151', fontWeight: '500' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
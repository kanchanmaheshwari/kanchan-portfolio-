// 'use client';

// import { Flower2 } from 'lucide-react';

// interface SkillCategory {
//   category: string;
//   skills: string[];
// }

// export default function Skills() {
//   const skillCategories: SkillCategory[] = [
//     {
//       category: 'Programming',
//       skills: ['Python', 'R', 'SQL', 'JavaScript'],
//     },
//     {
//       category: 'Data Visualization',
//       skills: ['Tableau', 'Power BI', 'Matplotlib', 'Seaborn'],
//     },
//     {
//       category: 'Databases & Tools',
//       skills: ['MySQL', 'PostgreSQL', 'Excel', 'Google Sheets'],
//     },
//     {
//       category: 'Other Tools',
//       skills: ['Git', 'Jupyter Notebooks', 'Pandas', 'NumPy'],
//     },
//   ];

//   return (
//     <section id="skills" className="py-20 bg-gradient-to-br from-teal-50 via-white to-cyan-50 relative overflow-hidden">
//       {/* Decorative flowers */}
//       <div className="absolute top-32 right-10 opacity-10">
//         <Flower2 size={140} className="text-teal-600" />
//       </div>
//       <div className="absolute bottom-20 right-1/3 opacity-10">
//         <Flower2 size={120} className="text-teal-500" />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4">
//             <span className="text-gray-900">Skills & </span>
//             <span className="bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">
//               Tools
//             </span>
//           </h2>
//           <div className="w-20 h-1 bg-gradient-to-r from-teal-600 to-teal-400 mx-auto rounded-full"></div>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//           {skillCategories.map((category, idx) => (
//             <div
//               key={idx}
//               className="group bg-white rounded-xl border-2 border-teal-100 hover:border-teal-600 hover:shadow-lg p-6 transition-all duration-300"
//             >
//               <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 transition-colors">
//                 {category.category}
//               </h3>
//               <div className="space-y-2">
//                 {category.skills.map((skill) => (
//                   <div
//                     key={skill}
//                     className="flex items-center space-x-3 text-gray-700 group-hover:text-gray-900 transition-colors"
//                   >
//                     <div className="w-2 h-2 bg-teal-600 rounded-full group-hover:scale-150 transition-transform"></div>
//                     <span className="font-medium">{skill}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Proficiency showcase */}
//         <div className="bg-white rounded-xl border-2 border-teal-200 p-8">
//           <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Core Competencies</h3>

//           <div className="grid md:grid-cols-2 gap-8">
//             {[
//               { name: 'Data Analysis', level: 95 },
//               { name: 'SQL & Python', level: 90 },
//               { name: 'Visualization', level: 92 },
//               { name: 'Business Intelligence', level: 88 },
//             ].map((item) => (
//               <div key={item.name}>
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-semibold text-gray-900">{item.name}</span>
//                   <span className="text-teal-600 font-bold">{item.level}%</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
//                   <div
//                     className="bg-gradient-to-r from-teal-600 to-teal-400 h-full rounded-full transition-all duration-500 hover:from-teal-700 hover:to-teal-500"
//                     style={{ width: `${item.level}%` }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';

interface SkillCategory {
  category: string;
  skills: string[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      category: 'Programming',
      skills: ['Python', 'R', 'SQL', 'JavaScript'],
    },
    {
      category: 'Data Visualization',
      skills: ['Tableau', 'Power BI', 'Matplotlib', 'Seaborn'],
    },
    {
      category: 'Databases & Tools',
      skills: ['MySQL', 'PostgreSQL', 'Excel', 'Google Sheets'],
    },
    {
      category: 'Other Tools',
      skills: ['Git', 'Jupyter Notebooks', 'Pandas', 'NumPy'],
    },
  ];

  return (
    <section id="skills" style={{ 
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
            Skills & Tools
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#f8fafb',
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
              }}
            >
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#111827', marginBottom: '1rem' }}>
                {category.category}
              </h3>
              <div style={{ display: 'space-y-2' }}>
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4b5563', marginBottom: '0.5rem' }}
                  >
                    <div style={{
                      width: '6px',
                      height: '6px',
                      backgroundColor: '#0d9488',
                      borderRadius: '50%',
                      transition: 'transform 0.2s'
                    }}></div>
                    <span style={{ fontWeight: '500' }}>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency showcase */}
        <div style={{
          backgroundColor: '#f8fafb',
          borderRadius: '0.75rem',
          border: '1px solid #e2e8f0',
          padding: '2rem'
        }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '700', color: '#111827', marginBottom: '1.5rem', textAlign: 'center' }}>Core Competencies</h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { name: 'Data Analysis', level: 95 },
              { name: 'SQL & Python', level: 90 },
              { name: 'Visualization', level: 92 },
              { name: 'Business Intelligence', level: 88 },
            ].map((item) => (
              <div key={item.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: '600', color: '#111827' }}>{item.name}</span>
                  <span style={{ color: '#0d9488', fontWeight: '700', fontSize: '0.9rem' }}>{item.level}%</span>
                </div>
                <div style={{ width: '100%', backgroundColor: '#e2e8f0', borderRadius: '9999px', height: '8px', overflow: 'hidden' }}>
                  <div
                    style={{
                      background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
                      height: '100%',
                      borderRadius: '9999px',
                      transition: 'width 0.5s ease',
                      width: `${item.level}%`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
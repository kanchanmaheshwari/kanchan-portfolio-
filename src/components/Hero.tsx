// 'use client';

// import { ArrowRight, Flower2 } from 'lucide-react';

// export default function Hero() {
//   const scrollToSection = (href: string) => {
//     const element = document.querySelector(href);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   return (
//     <section className="min-h-screen bg-gradient-to-br from-white via-teal-50 to-white pt-24 pb-20 relative overflow-hidden">
//       {/* Decorative floral elements */}
//       <div className="absolute top-20 right-10 opacity-10">
//         <Flower2 size={120} className="text-teal-600 animate-pulse" />
//       </div>
//       <div className="absolute bottom-32 left-5 opacity-10">
//         <Flower2 size={100} className="text-teal-500 animate-pulse" />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           {/* Left side - Content */}
//           <div className="space-y-6">
//             <div className="inline-block">
//               <span className="px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-medium">
//                 Welcome to my portfolio
//               </span>
//             </div>

//             <h1 className="text-5xl md:text-6xl font-bold">
//               <span className="text-gray-900">Hi, I'm </span>
//               <span className="bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">
//                 Kanchan Maheshwari
//               </span>
//             </h1>

//             <p className="text-xl text-gray-600">
//               Data Analyst | Turning raw data into actionable insights that drive meaningful business decisions
//             </p>

//             <p className="text-gray-700 leading-relaxed max-w-xl">
//               I specialize in data analysis, visualization, and storytelling. With expertise in SQL, Python, Power BI, and Tableau, I help organizations unlock the full potential of their data.
//             </p>

//             <div className="flex flex-col sm:flex-row gap-4 pt-6">
//               <button
//                 onClick={() => scrollToSection('#projects')}
//                 className="group inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-teal-600 to-teal-500 text-white font-medium rounded-lg hover:shadow-lg hover:from-teal-700 hover:to-teal-600 transition-all duration-200"
//               >
//                 View My Work
//                 <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
//               </button>

//               <button
//                 onClick={() => scrollToSection('#contact')}
//                 className="inline-flex items-center justify-center px-8 py-3 border-2 border-teal-600 text-teal-600 font-medium rounded-lg hover:bg-teal-50 transition-colors duration-200"
//               >
//                 Get in Touch
//               </button>
//             </div>

//             <div className="flex gap-6 pt-8">
//               <a
//                 href="https://www.linkedin.com/in/kanchan-maheshwari/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-gray-600 hover:text-teal-600 font-medium transition-colors"
//               >
//                 LinkedIn
//               </a>
//               <a
//                 href="mailto:kanchanmaheshwari95@outlook.com"
//                 className="text-gray-600 hover:text-teal-600 font-medium transition-colors"
//               >
//                 Email
//               </a>
//             </div>
//           </div>

//           {/* Right side - Decorative card */}
//           <div className="hidden md:block relative">
//             <div className="relative bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-200 shadow-lg">
//               <div className="absolute inset-0 opacity-5">
//                 <Flower2 size={400} className="text-teal-600" />
//               </div>
//               <div className="relative space-y-4">
//                 <div className="h-3 bg-teal-600 rounded w-32"></div>
//                 <div className="h-3 bg-teal-400 rounded w-24"></div>
//                 <div className="space-y-2 pt-4">
//                   <div className="h-2 bg-teal-200 rounded w-full"></div>
//                   <div className="h-2 bg-teal-200 rounded w-5/6"></div>
//                   <div className="h-2 bg-teal-200 rounded w-4/5"></div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';

import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section style={{ 
      background: 'linear-gradient(135deg, #f0fdfa 0%, #ecf9ff 100%)',
      paddingTop: '4rem',
      paddingBottom: '4rem',
      minHeight: '65vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem', width: '100%' }}>
        <div style={{ maxWidth: '100%', textAlign: 'center' }}>
          {/* Welcome badge */}
          <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
            <span style={{ 
              display: 'inline-block',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#0d9488',
              color: 'white',
              borderRadius: '9999px',
              fontSize: '0.9rem',
              fontWeight: '600',
              letterSpacing: '0.5px'
            }}>
              Welcome to my portfolio
            </span>
          </div>

          {/* Main heading - centered, medium size */}
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
            fontWeight: '800',
            marginBottom: '2rem',
            lineHeight: '1.2',
            background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.02em',
            margin: '0 auto 2rem auto',
            maxWidth: '100%'
          }}>
            Hi, I'm Kanchan Maheshwari
          </h1>

          {/* CTA Button */}
          <div style={{ paddingTop: '0', display: 'flex', justifyContent: 'center' }}>
            <button
              onClick={() => scrollToSection('#projects')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem 2rem',
                background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
                color: 'white',
                fontWeight: '600',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'all 0.3s',
                boxShadow: '0 4px 15px rgba(13, 148, 136, 0.3)',
                gap: '0.5rem',
                letterSpacing: '0.5px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(13, 148, 136, 0.4)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(13, 148, 136, 0.3)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              View My Work
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
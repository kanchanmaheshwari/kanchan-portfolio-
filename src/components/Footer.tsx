// 'use client';

// import { Mail, Linkedin, Github, ArrowUp } from 'lucide-react';

// export default function Footer() {
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   return (
//     <footer id="contact" className="bg-gradient-to-r from-teal-900 via-teal-800 to-cyan-900 text-white relative overflow-hidden">
//       {/* Background pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,64,60,.2)_25%,rgba(68,64,60,.2)_50%,transparent_50%,transparent_75%,rgba(68,64,60,.2)_75%,rgba(68,64,60,.2))] bg-[length:60px_60px]"></div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="py-16">
//           {/* Main CTA */}
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
//             <p className="text-teal-100 text-lg mb-8">
//               Have a data challenge? I'd love to help turn your data into insights.
//             </p>
//             <a
//               href="mailto:kanchanmaheshwari95@outlook.com"
//               className="inline-flex items-center justify-center px-8 py-3 bg-white text-teal-700 font-bold rounded-lg hover:bg-teal-50 transition-colors duration-200 gap-2"
//             >
//               <Mail size={20} />
//               Get in Touch
//             </a>
//           </div>

//           {/* Divider */}
//           <div className="h-px bg-gradient-to-r from-transparent via-teal-400 to-transparent my-12"></div>

//           {/* Links and info */}
//           <div className="grid md:grid-cols-3 gap-8 mb-12">
//             {/* Contact Info */}
//             <div>
//               <h3 className="font-semibold text-lg mb-4">Contact</h3>
//               <div className="space-y-3">
//                 <p className="text-teal-100 hover:text-white transition-colors">
//                   <a href="mailto:kanchanmaheshwari95@outlook.com" className="flex items-center gap-2">
//                     <Mail size={18} />
//                     kanchanmaheshwari95@outlook.com
//                   </a>
//                 </p>
//               </div>
//             </div>

//             {/* Social Links */}
//             <div>
//               <h3 className="font-semibold text-lg mb-4">Connect</h3>
//               <div className="flex gap-4">
//                 <a
//                   href="https://www.linkedin.com/in/kanchan-maheshwari/"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="w-12 h-12 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
//                   aria-label="LinkedIn"
//                 >
//                   <Linkedin size={20} />
//                 </a>
//                 <a
//                   href="https://github.com"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="w-12 h-12 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
//                   aria-label="GitHub"
//                 >
//                   <Github size={20} />
//                 </a>
//               </div>
//             </div>

//             {/* Scroll to top */}
//             <div className="flex items-end justify-end">
//               <button
//                 onClick={scrollToTop}
//                 className="w-12 h-12 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
//                 aria-label="Scroll to top"
//               >
//                 <ArrowUp size={20} />
//               </button>
//             </div>
//           </div>

//           {/* Copyright */}
//           <div className="text-center text-teal-200 text-sm">
//             <p>© 2026 Kanchan Maheshwari. All rights reserved.</p>
//             <p className="mt-2">Designed with care and built with Next.js</p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

'use client';

import { Mail, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" style={{
      background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '3rem 1.5rem' }}>
        {/* Main CTA */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem', letterSpacing: '-0.02em' }}>Let's Work Together</h2>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
            Have a data challenge? I'd love to help turn your data into insights.
          </p>
          <a
            href="mailto:kanchanmaheshwari95@outlook.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.75rem 2rem',
              backgroundColor: 'white',
              color: '#0d9488',
              fontWeight: '700',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              transition: 'all 0.3s',
              gap: '0.5rem',
              fontSize: '1rem',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
            }}
          >
            <Mail size={20} />
            Get in Touch
          </a>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.2)', margin: '2rem 0' }}></div>

        {/* Links and info */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          {/* Contact Info */}
          <div>
            <h3 style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '1rem', letterSpacing: '0.5px' }}>CONTACT</h3>
            <p style={{ margin: 0 }}>
              <a 
                href="mailto:kanchanmaheshwari95@outlook.com" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  color: 'rgba(255, 255, 255, 0.9)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  fontWeight: '500'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'white')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)')}
              >
                <Mail size={18} />
                kanchanmaheshwari95@outlook.com
              </a>
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h3 style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '1rem', letterSpacing: '0.5px' }}>CONNECT</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a
                href="https://www.linkedin.com/in/kanchan-maheshwari/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '0.5rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                  color: 'white',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                }}
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Scroll to top */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end' }}>
            <button
              onClick={scrollToTop}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '0.5rem',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
                color: 'white',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
              }}
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>
          <p style={{ margin: 0 }}>© 2026 Kanchan Maheshwari. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
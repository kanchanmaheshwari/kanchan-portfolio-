// 'use client';

// import { useState } from 'react';
// import { Menu, X } from 'lucide-react';

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   const navItems = [
//     { name: 'About', href: '#about' },
//     { name: 'Projects', href: '#projects' },
//     { name: 'Experience', href: '#experience' },
//     { name: 'Skills', href: '#skills' },
//     { name: 'Contact', href: '#contact' },
//   ];

//   const scrollToSection = (href: string) => {
//     const element = document.querySelector(href);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//       setIsOpen(false);
//     }
//   };

//   return (
//     <nav style={{ position: 'fixed', width: '100%', backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(4px)', zIndex: 50, borderBottom: '1px solid #ccfbf1' }}>
//       <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '4rem' }}>
//           {/* Logo */}
//           <a href="#" style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #0d9488, #14b8a6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textDecoration: 'none', cursor: 'pointer' }}>
//             KM
//           </a>

//           {/* Desktop Menu */}
//           <div style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
//             {navItems.map((item) => (
//               <button
//                 key={item.name}
//                 onClick={() => scrollToSection(item.href)}
//                 style={{ color: '#374151', fontWeight: '500', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '1rem', transition: 'color 0.2s' }}
//                 onMouseEnter={(e) => (e.currentTarget.style.color = '#0d9488')}
//                 onMouseLeave={(e) => (e.currentTarget.style.color = '#374151')}
//               >
//                 {item.name}
//               </button>
//             ))}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             style={{ display: 'none', border: 'none', background: 'transparent', cursor: 'pointer', color: '#374151', fontSize: '1.5rem' }}
//             className="mobile-menu-btn"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             {isOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isOpen && (
//           <div style={{ borderTop: '1px solid #ccfbf1', paddingBottom: '1rem' }}>
//             {navItems.map((item) => (
//               <button
//                 key={item.name}
//                 onClick={() => scrollToSection(item.href)}
//                 style={{ display: 'block', width: '100%', textAlign: 'left', padding: '0.5rem 1rem', color: '#374151', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1rem', transition: 'all 0.2s' }}
//                 onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f0fdfa'; e.currentTarget.style.color = '#0d9488'; }}
//                 onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#374151'; }}
//               >
//                 {item.name}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>

//       <style>{`
//         @media (min-width: 768px) {
//           .desktop-menu { display: flex !important; }
//           .mobile-menu-btn { display: none !important; }
//         }
//       `}</style>
//     </nav>
//   );
// }

'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav style={{ 
      position: 'fixed', 
      width: '100%', 
      backgroundColor: 'rgba(255, 255, 255, 0.98)', 
      backdropFilter: 'blur(8px)', 
      zIndex: 50, 
      borderBottom: '1px solid #e0f2fe',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '4rem' }}>
          {/* Empty space for logo */}
          <div style={{ width: '40px' }}></div>

          {/* Desktop Menu */}
          <div style={{ display: 'none', gap: '2.5rem', alignItems: 'center' }} className="desktop-menu">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                style={{ 
                  color: '#475569', 
                  fontWeight: '500', 
                  border: 'none', 
                  background: 'transparent', 
                  cursor: 'pointer', 
                  fontSize: '0.95rem', 
                  transition: 'color 0.3s',
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#0d9488')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            style={{ 
              display: 'none', 
              border: 'none', 
              background: 'transparent', 
              cursor: 'pointer', 
              color: '#475569', 
              padding: '8px'
            }}
            className="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div style={{ borderTop: '1px solid #e0f2fe', paddingBottom: '1rem' }}>
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                style={{ 
                  display: 'block', 
                  width: '100%', 
                  textAlign: 'left', 
                  padding: '0.75rem 1rem', 
                  color: '#475569', 
                  background: 'transparent', 
                  border: 'none', 
                  cursor: 'pointer', 
                  fontSize: '1rem', 
                  transition: 'all 0.2s',
                  fontWeight: '500'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f0f9ff'; e.currentTarget.style.color = '#0d9488'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#475569'; }}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 768px) {
          .desktop-menu { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
'use client';

export default function Education() {
  return (
    <section id="education" style={{ 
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
            Education
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {/* Big Data Analytics Certificate */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '0.75rem',
              border: '1px solid #e2e8f0',
              padding: '1.75rem',
              transition: 'all 0.3s',
              borderLeft: '4px solid #0d9488'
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
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#111827', margin: '0 0 0.5rem 0' }}>
              Big Data Analytics Certificate
            </h3>
            <p style={{ color: '#0d9488', fontWeight: '600', margin: '0 0 0.25rem 0', fontSize: '1rem' }}>
              York University, Ontario
            </p>
            <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0, fontWeight: '500' }}>
              July 2025
            </p>
          </div>

          {/* Bachelor of Science */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '0.75rem',
              border: '1px solid #e2e8f0',
              padding: '1.75rem',
              transition: 'all 0.3s',
              borderLeft: '4px solid #06b6d4'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#0d9488';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(13, 148, 136, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#111827', margin: '0 0 0.5rem 0' }}>
              Bachelor of Science in Software Engineering
            </h3>
            <p style={{ color: '#0d9488', fontWeight: '600', margin: '0 0 0.25rem 0', fontSize: '1rem' }}>
              ISRA University, Pakistan
            </p>
            <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0, fontWeight: '500' }}>
              December 2018
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
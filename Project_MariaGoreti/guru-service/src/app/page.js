import './globals.css';

export default function Home() {
  return (
    <main style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', fontFamily: 'system-ui, sans-serif', color: '#ededed' }}>
      <p style={{ fontSize: '1rem', marginBottom: '2rem' }}>
        This is a Next.js project bootstrapped with <code style={{ backgroundColor: '#222', padding: '0.2rem 0.4rem', borderRadius: '4px', fontFamily: 'monospace' }}>create-next-app</code>.
      </p>

      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
        Getting Started
      </h1>

      <p style={{ marginBottom: '1.5rem' }}>First, run the development server:</p>

      <div style={{ backgroundColor: '#111', padding: '1.5rem', borderRadius: '8px', fontFamily: 'monospace', marginBottom: '2rem', border: '1px solid #333' }}>
        <div>npm run dev</div>
        <div style={{ color: '#888' }}># or</div>
        <div>yarn dev</div>
        <div style={{ color: '#888' }}># or</div>
        <div>pnpm dev</div>
        <div style={{ color: '#888' }}># or</div>
        <div>bun dev</div>
      </div>

      <p style={{ marginBottom: '1.5rem' }}>
        Open <a href="http://localhost:3000" style={{ color: '#3291ff', textDecoration: 'none' }}>http://localhost:3000</a> with your browser to see the result.
      </p>

      <p style={{ marginBottom: '2rem' }}>
        You can start editing the page by modifying <code style={{ backgroundColor: '#222', padding: '0.2rem 0.4rem', borderRadius: '4px', fontFamily: 'monospace' }}>app/page.js</code>. The page auto-updates as you edit the file.
      </p>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
        Learn More
      </h2>
      
      <p style={{ marginBottom: '1rem' }}>To learn more about Next.js, take a look at the following resources:</p>
      
      <ul style={{ listStyleType: 'disc', paddingLeft: '2rem', marginBottom: '2rem' }}>
        <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#3291ff', textDecoration: 'underline' }}>Next.js Documentation</a> - learn about Next.js features and API.</li>
        <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#3291ff', textDecoration: 'underline' }}>Learn Next.js</a> - an interactive Next.js tutorial.</li>
      </ul>
    </main>
  );
}

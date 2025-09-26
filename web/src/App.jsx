import { useMemo } from 'react';
import './App.css';

const features = [
  {
    title: 'Fast Build Pipeline',
    description:
      'Ensure every merge request builds and tests cleanly with the included GitLab CI pipeline.'
  },
  {
    title: 'Modern Tooling',
    description:
      'Built with React 18 and Vite for an ultra-fast developer experience and hot module replacement.'
  },
  {
    title: 'Accessible by Default',
    description:
      'Semantic HTML, focus management, and keyboard-friendly interactions baked in from the start.'
  }
];

export default function App() {
  const stats = useMemo(
    () => [
      { label: 'Commits Tracked', value: 128 },
      { label: 'Active Contributors', value: 6 },
      { label: 'Deploy Targets', value: 3 }
    ],
    []
  );

  return (
    <div className="app">
      <header className="hero" role="banner">
        <p className="badge">My Health Matters</p>
        <h1>Launch your ideas faster with a clean starter kit.</h1>
        <p className="subtitle">
          This friendly landing page was scaffolded just for demonstrations. Customize the copy,
          drop in your components, and you are production ready.
        </p>
        <div className="cta-group">
          <a className="cta primary" href="#get-started">
            Get started
          </a>
          <a className="cta secondary" href="https://vitejs.dev" target="_blank" rel="noreferrer">
            Learn about Vite
          </a>
        </div>
      </header>

      <main className="content" role="main">
        <section aria-labelledby="features-title" className="panel">
          <h2 id="features-title">Why teams like this starter</h2>
          <div className="feature-grid">
            {features.map((feature) => (
              <article key={feature.title} className="feature-card">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="stats-title" className="panel stats">
          <h2 id="stats-title">Snapshot of the project</h2>
          <dl className="stat-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value.toLocaleString()}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="get-started" aria-labelledby="next-title" className="panel">
          <h2 id="next-title">Next steps</h2>
          <ol className="steps">
            <li>Install dependencies with <code>npm install</code>.</li>
            <li>Run <code>npm run dev</code> and open the local URL printed in the terminal.</li>
            <li>Edit <code>web/src/App.jsx</code> and save to see instant changes.</li>
          </ol>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <p>
          Built with ❤️ using <a href="https://react.dev">React</a> and{' '}
          <a href="https://vitejs.dev">Vite</a>.
        </p>
      </footer>
    </div>
  );
}

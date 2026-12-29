import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import './index.css';

export default function Home() {
  return (
    <Layout
      title="Scrooch Documentation"
      description="Everything you need to know about Scrooch 3."
    >
      <main className="scrooch-home">
        <section className="hero">
          <div className="container">
            <h1>Scrooch Documentation</h1>
            <p>
              Everything you need to know about Scrooch 3.
            </p>

            <div className="hero-buttons">
              <Link
                className="button button--primary button--lg"
                to="/docs/"
              >
                Browse Documentation
              </Link>

              <Link
                className="button button--secondary button--lg"
                to="/docs/Welcome-to-Scrooch-3"
              >
                What is Scrooch 3?
              </Link>
            </div>
          </div>
        </section>

        <section className="container features">
          <div className="feature">
            <h2>📚 Documentation</h2>
            <p>
              Learn everything about Scrooch and how to use it.
            </p>
            <Link to="/docs/">Explore docs →</Link>
          </div>

          <div className="feature">
            <h2>🍓 Addons</h2>
            <p>
              Discover addons and extend your Scrooch experience.
            </p>
            <Link to="/docs/🍓-Addons">Explore addons →</Link>
          </div>

          <div className="feature">
            <h2>🛠️ Addon Development</h2>
            <p>
              Learn how to create your own Scrooch addons.
            </p>
            <Link to="/docs/changeButton.js">Get started →</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}

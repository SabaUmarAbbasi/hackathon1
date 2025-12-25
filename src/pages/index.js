import Layout from '@theme/Layout';

export default function Home() {
  return (
    <Layout
      title="AI-Native Textbook"
      description="Physical AI & Humanoid Robotics - A unified, AI-authored technical textbook">
      <main style={{ padding: '4rem', textAlign: 'center' }}>
        <h1>AI-Native Textbook: Physical AI & Humanoid Robotics</h1>
        <p>
          A unified, AI-authored technical textbook for the future of robotics
        </p>
        <div style={{ marginTop: '2rem' }}>
          <a href="/docs/intro" className="button button--primary button--lg">
            Get Started
          </a>
        </div>
                <p>
          Built with 💜 by Saba Umar Abbasi — Queen of Hills Murree
        </p>
      </main>
    </Layout>
  );
}


// import React from 'react';
// import {Redirect} from '@docusaurus/router';

// function Home() {
//   return <Redirect to="/docs/intro" />;
// }

// export default Home;
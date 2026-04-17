import React, { Suspense, lazy } from 'react';
import Hero from './components/Hero';
import './App.css';

// Phase 2: Code splitting using React.lazy
const ArticleList = lazy(() => import('./components/ArticleList'));

function App() {
  return (
    <div className="App">
      <Hero />
      <main className="content-container">
        <h2>Top 500 HackerNews Stories</h2>
        <Suspense fallback={<div className="loading">Loading Article component...</div>}>
          <ArticleList />
        </Suspense>
      </main>
    </div>
  );
}

export default App;

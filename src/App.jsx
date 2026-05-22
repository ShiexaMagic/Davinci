import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import FolderStructure from './pages/FolderStructure.jsx';
import Shortcuts from './pages/Shortcuts.jsx';
import CheatSheet from './pages/CheatSheet.jsx';
import Tutorials from './pages/Tutorials.jsx';
import Glossary from './pages/Glossary.jsx';
import Checklist from './pages/Checklist.jsx';
import Troubleshooting from './pages/Troubleshooting.jsx';
import Quiz from './pages/Quiz.jsx';
import KeyboardMap from './pages/KeyboardMap.jsx';
import PageTours from './pages/PageTours.jsx';
import Templates from './pages/Templates.jsx';
import WorkflowSimulator from './pages/WorkflowSimulator.jsx';
import RenderPresets from './pages/RenderPresets.jsx';
import DailyQuiz from './pages/DailyQuiz.jsx';
import Bookmarks from './pages/Bookmarks.jsx';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/folders" element={<FolderStructure />} />
          <Route path="/shortcuts" element={<Shortcuts />} />
          <Route path="/keyboard-map" element={<KeyboardMap />} />
          <Route path="/page-tours" element={<PageTours />} />
          <Route path="/cheatsheet" element={<CheatSheet />} />
          <Route path="/tutorials" element={<Tutorials />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/checklist" element={<Checklist />} />
          <Route path="/troubleshooting" element={<Troubleshooting />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/daily" element={<DailyQuiz />} />
          <Route path="/simulator" element={<WorkflowSimulator />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/render-presets" element={<RenderPresets />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer no-print">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-dot" />
            <div>
              <div className="footer-title">DaVinci Workshop</div>
              <div className="footer-sub">A companion site for the TPMM School Video Program</div>
            </div>
          </div>
          <div className="footer-links">
            <a href="https://tpmm.ge/en/education/video-program" target="_blank" rel="noreferrer">Video Program</a>
            <a href="https://tpmm.ge/en/" target="_blank" rel="noreferrer">tpmm.ge</a>
            <span className="footer-meta">Stamba Hotel · 14 M. Kostava St. · Tbilisi</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

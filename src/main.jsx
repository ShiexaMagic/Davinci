import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { OSProvider } from './context/OSContext.jsx';
import { BookmarksProvider } from './context/BookmarksContext.jsx';
import './index.css';

// HashRouter keeps deep links working on GitHub Pages without server config.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <OSProvider>
        <BookmarksProvider>
          <HashRouter>
            <App />
          </HashRouter>
        </BookmarksProvider>
      </OSProvider>
    </ThemeProvider>
  </React.StrictMode>
);

/**
 * Application Entry Point
 * 
 * Initializes the React application with all necessary providers:
 * - Redux Provider: Global state management
 * - BrowserRouter: Client-side routing
 * - DndProvider: Drag and drop functionality
 * - StrictMode: Development mode checks
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import App from './App';
import { store } from './store';
import './index.css';

// Mount React application to DOM
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Redux store provider for global state */}
    <Provider store={store}>
      {/* React Router for navigation */}
      <BrowserRouter>
        {/* Drag and drop provider for Kanban functionality */}
        <DndProvider backend={HTML5Backend}>
          <App />
        </DndProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);

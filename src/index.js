import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/base.css';
import { InitialPost } from "./features/blog/PostPage";
import App from './App';
import reportWebVitals from './reportWebVitals';


const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
const pathname = window.location.pathname;
const matches = root.dataset.path === pathname || root.dataset.path + '/' === pathname;
if (matches && !window.location.search) {
  const data = document.getElementById('initial-post');
  const initial = data ? JSON.parse(data.textContent) : null;
  ReactDOM.hydrateRoot(root, <InitialPost.Provider value={initial}>{app}</InitialPost.Provider>);
} else {
  ReactDOM.createRoot(root).render(app);
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter, HashRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
//  <BrowserRouter>
//    <React.StrictMode>
//     <App />
//   </React.StrictMode>    
//  </BrowserRouter> 


// local project  browser router
 <BrowserRouter>
  <App />
 </BrowserRouter>

 
 // Global hoisting browser router  web hoisting
  //  <HashRouter>
  //   <App />
  //  </HashRouter>
);

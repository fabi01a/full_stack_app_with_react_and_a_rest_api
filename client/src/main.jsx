import { BrowserRouter } from 'react-router-dom';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { UserProvider } from './context/UserContext.jsx';
import './reset.css';
import './global.css';
import App from './App.jsx';

// Mount the Reat application to the root DOM element
createRoot(document.getElementById('root')).render(

  //Enable additional development checks
  <StrictMode>
    
    {/* Enable client-side routing throughout the application */}
    <BrowserRouter>
      
      {/* Probide global authentication state and methods */}
      <UserProvider>
        <App />
      </UserProvider>
    
    </BrowserRouter>
  </StrictMode>,
);

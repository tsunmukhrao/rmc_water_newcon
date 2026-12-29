import './App.css';
import AppComponent from './AppComponent';
import AuthForm from './AuthForm';
import AppForm from "./AppForm";
import Logo from "./Logo";


import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
   <BrowserRouter>
     <header className="site-header">
  <Logo />
  <div className="header-title">
    <h1>Water Connection</h1>
    <p>(Raipur Municipal Corporation)</p>
  </div>
</header>
      <Routes>
        <Route path="/" element={<AppComponent />} />
        <Route path="/login" element={<AuthForm />} />
       <Route path="/apply" element={<AppForm />} />
      </Routes>
    <footer className="site-footer">
        <Logo footer />
        <p>© 2026 Municipal Corporation | Water Connection</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
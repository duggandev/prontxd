import { Sparkles, Menu, X } from 'lucide-react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import Home from './pages/Home';
import Templates from './pages/Templates';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a] text-white">
        <nav className="sticky top-0 z-50 backdrop-blur-lg bg-black/30 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
              <span className="text-xl sm:text-2xl font-bold tracking-tight">prontxd</span>
            </Link>
            
            {/* Desktop menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                Inicio
              </Link>
              <Link to="/plantillas" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                Plantillas
              </Link>
            </div>

            {/* Mobile menu button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-white/5 bg-black/50 backdrop-blur-lg">
              <div className="px-4 py-4 space-y-3">
                <Link 
                  to="/" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-white transition-colors text-sm font-medium py-2"
                >
                  Inicio
                </Link>
                <Link 
                  to="/plantillas" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-white transition-colors text-sm font-medium py-2"
                >
                  Plantillas
                </Link>
              </div>
            </div>
          )}
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/plantillas" element={<Templates />} />
          </Routes>
        </main>

        <footer className="border-t border-white/5 mt-32">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © prontxd — Creado por Luis Zamora
            </p>
            <div className="flex gap-6">
              <a href="#privacy" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
                Privacidad
              </a>
              <a href="#terms" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
                Términos
              </a>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;

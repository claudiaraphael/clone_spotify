import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import {SpotifyProvider} from './context/SpotifyContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import Library from './pages/Library';
import './index.css';

function App() {
  return(
    <SpotifyProvider>
      <Router>
        <div className="app">
          <Layout>
            <Routes>
              <Route path = "/" element={<Home/>}/>
              <Route path = "/search" element={<Search/>}/>
              <Route path = "/library" element={<Library/>}/>
              <Route path = "/playlist/:id" element={<Playlist/>}/>
            </Routes>
          </Layout>
        </div>
      </Router>
    </SpotifyProvider>
  );
}

export default App;


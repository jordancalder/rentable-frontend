import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PropertiesList from './pages/PropertiesList';
import PropertyDetail from './pages/PropertyDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PropertiesList />} />
        <Route path="/properties/:id" element={<PropertyDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App

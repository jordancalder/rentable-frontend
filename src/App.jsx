import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PropertiesList from './pages/PropertiesList';
import PropertyDetail from './pages/PropertyDetail';
import UnitDetail from './pages/UnitDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PropertiesList />} />
        <Route path="/properties/:id" element={<PropertyDetail />} />
        <Route path="/properties/:propertyId/units/:unitId" element={<UnitDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App

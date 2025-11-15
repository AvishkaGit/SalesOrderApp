import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SalesOrderPage from './pages/SalesOrderPage';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sales/new" element={<SalesOrderPage />} />
          <Route path="/sales/:id" element={<SalesOrderPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

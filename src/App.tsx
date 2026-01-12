/**
 * Main App Component
 * Sets up routing between file upload and data table pages
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FileUpload } from './components/FileUpload';
import { DataTable } from './components/DataTable';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FileUpload />} />
        <Route path="/table" element={<DataTable />} />
      </Routes>
    </Router>
  );
}

export default App;

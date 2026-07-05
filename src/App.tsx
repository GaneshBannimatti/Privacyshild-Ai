import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Workflow } from './components/Workflow';
import { DashboardPreview } from './components/DashboardPreview';
import './index.css';

function App() {
  const [uploadedData, setUploadedData] = useState<any[]>([]);

  return (
    <div className="min-h-screen bg-[#070b1d] text-white overflow-x-hidden">
      <Navbar />
      <Hero onDataUpload={setUploadedData} />
      <Features />
      <Workflow />
      <DashboardPreview uploadedData={uploadedData} />
    </div>
  );
}

export default App;
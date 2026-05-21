import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Breadcrumbs from '../components/Breadcrumbs';

function AdminLayout({ children }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F8F9FE]">
      {/* Sidebar with state control */}
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      {/* Main Content Area adjustments */}
      <div 
        className={`flex-1 p-8 overflow-y-auto font-sans text-[#1E293B] transition-all duration-300 ${
          isCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <div className="max-w-[1500px] mx-auto">
          <Navbar />
          <Breadcrumbs />
          <main className="mt-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
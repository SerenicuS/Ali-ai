import React from 'react';
import { FaTachometerAlt, FaPlusSquare, FaMapMarkedAlt, FaCog } from 'react-icons/fa';

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-teal-900 text-white fixed h-full flex flex-col">
        <div className="p-4 text-2xl font-bold border-b border-teal-800">
          Admin Panel
        </div>
        <nav className="flex-1 p-4">
          <ul>
            <li className="mb-2">
              <a href="#" className="flex items-center p-2 text-white hover:bg-teal-700 rounded">
                <FaTachometerAlt className="mr-3" />
                Dashboard
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="flex items-center p-2 text-white hover:bg-teal-700 rounded">
                <FaPlusSquare className="mr-3" />
                Add New Place
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="flex items-center p-2 text-white hover:bg-teal-700 rounded">
                <FaMapMarkedAlt className="mr-3" />
                Live Map
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="flex items-center p-2 text-white hover:bg-teal-700 rounded">
                <FaCog className="mr-3" />
                Settings
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col ml-64">
        {/* Header */}
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <div className="text-xl font-bold text-teal-700">Ali.AI</div>
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold">
              U
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
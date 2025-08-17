import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      {children}
    </div>
  );
};

export default Layout;

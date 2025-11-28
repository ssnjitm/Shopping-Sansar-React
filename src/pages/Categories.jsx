import React from 'react';

const Categories = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Categories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Category cards will be mapped here */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Electronics</h3>
          <p className="text-gray-600 dark:text-gray-300 mt-2">Latest gadgets and electronics</p>
        </div>
        {/* Add more category cards as needed */}
      </div>
    </div>
  );
};

export default Categories;

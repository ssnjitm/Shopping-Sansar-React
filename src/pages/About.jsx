import React from 'react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">About Shopping Sansaar</h1>
      <div className="prose prose-lg dark:prose-invert">
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Welcome to Shopping Sansaar, your ultimate destination for premium online shopping in Nepal. 
          We're committed to providing you with the best products, with a focus on quality, 
          customer service, and unique features.
        </p>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Founded in 2023, Shopping Sansaar has come a long way from its beginnings. When we first started out, 
          our passion for providing the best shopping experience drove us to start our own business.
        </p>
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Our Mission</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          To provide high-quality products at competitive prices while delivering exceptional customer service. 
          We believe in building long-term relationships with our customers by offering a seamless 
          shopping experience.
        </p>
      </div>
    </div>
  );
};

export default About;

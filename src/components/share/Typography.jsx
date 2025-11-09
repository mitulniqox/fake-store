import React from 'react';

const H1 = ({ children, className = '', ...props }) => (
  <h1 className={`text-3xl text-gray-600 font-bold ${className}`} {...props}>
    {children}
  </h1>
);

const H2 = ({ children, className = '', ...props }) => (
  <h2 className={`text-2xl text-gray-600 font-bold ${className}`} {...props}>
    {children}
  </h2>
);

const H3 = ({ children, className = '', ...props }) => (
  <h3 className={`text-xl text-blue-800 font-semibold ${className}`} {...props}>
    {children}
  </h3>
);

const H4 = ({ children, className = '', ...props }) => (
  <h4 className={`text-lg text-blue-800 font-semibold ${className}`} {...props}>
    {children}
  </h4>
);

const P = ({ children, className = '', ...props }) => (
  <p className={`text-base text-gray-600 ${className}`} {...props}>
    {children}
  </p>
);

const Typography = { H1, H2, H3, H4, P };

export default Typography;

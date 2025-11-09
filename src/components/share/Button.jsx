import React from 'react';

const Button = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseClasses = 'rounded-md transition-all duration-300 tracking-wide text-base font-bold';

  const variantClasses = {
    primary: 'w-[180px] h-[50px] text-center px-4 py-3 font-semibold bg-bg-black text-white rounded-md hover:bg-bg-yellow hover:text-bg-black transition-colors',
    secondary: 'border-2 border-bg-yellow text-gray-600 hover:bg-bg-yellow hover:text-white'
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (typeof children === 'object' && children.type === 'a') {
    return (
      <button className={buttonClasses} {...props}>
        {React.cloneElement(children, {
          className: 'inline-block px-6 py-3'
        })}
      </button>
    );
  }

  return (
    <button className={buttonClasses} {...props}>
      {children}
    </button>
  );
};
export default Button;

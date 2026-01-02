import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'black';
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "relative px-8 py-4 font-black uppercase tracking-widest text-sm transition-all duration-300 transform skew-x-[-10deg] hover:skew-x-[-10deg] hover:-translate-y-1 active:translate-y-0 group overflow-hidden focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-brand-black";
  
  const variants = {
    primary: "bg-brand-accent text-brand-black hover:bg-white hover:text-black shadow-[0_0_20px_rgba(204,255,0,0.3)]",
    secondary: "bg-white text-black hover:bg-brand-gray hover:text-white",
    outline: "bg-transparent border-2 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-black",
    black: "bg-brand-black text-white hover:bg-gray-800 hover:text-white shadow-xl"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      <span className="block transform skew-x-[10deg]">{children}</span>
      <div className="absolute inset-0 -z-10 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
    </button>
  );
};

export default Button;
import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  diagonal?: boolean;
  diagonalDirection?: 'left' | 'right';
  id?: string;
}

const Section: React.FC<SectionProps> = ({ 
  children, 
  className = '', 
  diagonal = false, 
  diagonalDirection = 'left',
  id 
}) => {
  const diagonalClass = diagonal 
    ? `relative py-24 my-[-3rem] z-10 ${diagonalDirection === 'left' ? '-skew-y-3' : 'skew-y-3'}` 
    : 'relative py-20 z-0';

  const innerSkew = diagonal 
    ? diagonalDirection === 'left' ? 'skew-y-3' : '-skew-y-3' 
    : '';

  return (
    <section id={id} className={`${diagonalClass} ${className} overflow-hidden`}>
      <div className={`container mx-auto px-6 ${innerSkew}`}>
        {children}
      </div>
    </section>
  );
};

export default Section;
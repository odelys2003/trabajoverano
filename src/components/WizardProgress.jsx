import React from 'react';

export const WizardProgress = ({ pasoActual, totalPasos = 6 }) => {
  
 
  const getClassPaso = (numeroPaso) =>  {
    if (pasoActual > numeroPaso) return 'completed';
    if (pasoActual === numeroPaso) return 'active';
    return 'pending'
  }; 

  const getClassLinea = (numeroPaso) => pasoActual >= numeroPaso ? 'completed':'pending';

  return (
    <div className="progress-container">
      {Array.from({ length: totalPasos }, (_, i) => i + 1).map((num) => (
        <React.Fragment key={num}>
          <span className={`progress-step ${getClassPaso(num)}`}>{num}</span>
          {num < totalPasos && <div className={`progress-line ${getClassLinea(num + 1)}`}></div>}
        </React.Fragment>
      ))}
    </div>
  );
};
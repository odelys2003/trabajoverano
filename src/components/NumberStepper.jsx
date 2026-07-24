import React from 'react';

export const NumberStepper = ({ valor, alCambiar, min = 0, etiquetaPlural, etiquetaSingular }) => {
 
  const decrementar = () => alCambiar(valor > min ? valor - 1 : min);
  const incrementar = () => alCambiar(valor + 1);

  return (
    <div className="stepper-container">
      <button className="stepper-btn" onClick={decrementar} disabled={valor === min}>−</button>
      <div className="stepper-display">
        <span className="stepper-value">{valor || 0}</span>
    
        <span className="stepper-label">{valor === 1 ? etiquetaSingular : etiquetaPlural}</span> 
      </div>
      <button className="stepper-btn" onClick={incrementar}>+</button>
    </div>
  );
};
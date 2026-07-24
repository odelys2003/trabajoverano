import React from 'react';

export const SelectionGrid = ({ opciones, valorActual, alSeleccionar, columnas = 3, claseExtra = '' }) => {
  return (
    <div className={`selection-grid grid-cols-${columnas}`}>
      {opciones.map(opcion => (
        <button 
          key={opcion} 
          
          onClick={() => alSeleccionar(opcion)} 
         
          className={`selection-btn ${claseExtra} ${valorActual === opcion ? 'selected': ''}`}
        >
          {opcion}
        </button>
      ))}
    </div>
  );
};
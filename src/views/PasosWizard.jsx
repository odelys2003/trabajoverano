import React from 'react';
import { SelectionGrid } from '../components/SelectionGrid';
import { NumberStepper } from '../components/NumberStepper';
import { WizardProgress } from '../components/WizardProgress';

export const PasosWizard = ({ pasoActual, datosAuto, setDatosAuto }) => {
  
 
  const actualizarDato = (campo, valor) => {
    setDatosAuto(prev =>  ({
      ...prev,
      [campo]:valor

    }));
     console.log(`Intento de actualizar ${campo} con el valor: ${valor}`);
  };

  return (
    <div>
      <WizardProgress pasoActual={pasoActual} totalPasos={6} />

      {pasoActual === 1 && (
        <div className="animate-fade-in">
          <h2 className="step-title">Selecciona la marca</h2>
          <SelectionGrid
            opciones={['Acura', 'Audi', 'BMW', 'Chevrolet', 'Ford', 'Honda', 'Nissan', 'Toyota']}
            valorActual={datosAuto?.marca}
            alSeleccionar={(val) => actualizarDato('marca',val)} 
            columnas={4}
          />
        </div>
      )}

      {pasoActual === 2 && (
        <div className="animate-fade-in">
          <h2 className="step-title">Selecciona el modelo</h2>
          <p className="step-subtitle">Mostrando modelos para <strong>{datosAuto?.marca || 'la marca'}</strong>.</p>
          <SelectionGrid
            opciones={['Altima', 'Sentra', 'Rogue', 'Murano', 'Civic', 'Accord', 'CR-V']}
            valorActual={datosAuto?.modelo}
            alSeleccionar={(val) => actualizarDato('modelo',val)} 
            columnas={3}
          />
        </div>
      )}

      {pasoActual === 3 && (
        <div className="animate-fade-in">
          <h2 className="step-title center">Años de antigüedad</h2>
          <NumberStepper
            valor={datosAuto?.anios_antiguedad}
            alCambiar={(val) => actualizarDato('anios_antiguedad', val)}
            etiquetaSingular="Año de uso"
            etiquetaPlural="Años de uso"
          />
          <div>
            <p className="quick-select-label">Selección Rápida</p>
            <div className="quick-select-grid">
              {[{ label: 'Nuevo', val: 0 }, { label: '3 Años', val: 3 }, { label: '5 Años', val: 5 }, { label: '10 Años', val: 10 }].map(pill => (
                <button
                  key={pill.val}
                  onClick={() => actualizarDato('anios_antiguedad',pill.val)} 
                  className={`pill-btn ${datosAuto?.anios_antiguedad === pill.val ? 'selected' : ''}`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {pasoActual === 4 && (
        <div className="animate-fade-in">
          <h2 className="step-title">Kilometraje actual</h2>
          <div className="input-group">
            <input 
              type="number" 
              placeholder="Ej. 45000" 
              className="form-input large" 
             value={datosAuto?.kilometraje || ''}
             onChange={(e)=> actualizarDato('kilometraje', Number(e.target.value))}
            />
            <span className="input-suffix">km</span>
          </div>
          <div>
            <p className="step-subtitle center">O selecciona un valor aproximado:</p>
            <div className="selection-grid grid-cols-3">
              {[10000, 50000, 100000, 150000, 200000, 250000].map(km => (
                <button 
                  key={km} 
                  onClick={() => actualizarDato('kilometraje', km)} 
                  className={`selection-btn small ${datosAuto?.kilometraje === km ? 'selected' : ''}`}
                 
                >
                  {km.toLocaleString('es-MX')} km
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {pasoActual === 5 && (
        <div className="animate-fade-in">
          <h2 className="step-title">Especificaciones Mecánicas</h2>
          <h3 className="section-label">Combustible</h3>
          <SelectionGrid
            opciones={['Gasolina', 'Diesel','Gas natural']}
            valorActual={datosAuto?.combustible}
            alSeleccionar={(val) => actualizarDato('combustible',val)}
            columnas={3}
          />
          <h3 className="section-label">Transmisión</h3>
          <SelectionGrid
            opciones={['Automática', 'Manual']}
            valorActual={datosAuto?.transmision}
            alSeleccionar={(val) => actualizarDato('transmision',val)} 
            columnas={2}
          />
        </div>
      )}

      {pasoActual === 6 && (
        <div className="animate-fade-in">
          <h2 className="step-title">Vendedor, Precio e Historial</h2>

          <h3 className="section-label">Precio Actual</h3>
          <p className="step-subtitle"> 
          Ingresa el valor en <strong>cientos de miles de pesos </strong>.<br />
          Ejemplo: Para $250,000, MXN, ingresa <strong>2.5</strong>.</p>
          
          <div className="input-group">
            <input
              type="number"
              stop="0.1"
              min="0"
              placeholder="Ej. 2.5"
              className="form-input large"
              value={datosAuto?.precio_actual || ''}
              onChange={(e)=> actualizarDato('precio_actual', Number(e,target.value))}
            />
            <span className="input-suffix">x $100k MXN</span>
          </div>

          {datosAuto?.precio_actual > 0 &&(
            <div style={{ textAlign: "center", marginTop: "10px",fontSize: "0.95rem", color:'#64748b'}}>
              Equivale a:{' '}
              <strong style={{color:"#10b981", fontSize: '1.1rem'}}>
                ${(datosAuto.precio_actual * 100000).toLocaleString('es-MX')} MXN
              </strong>
            </div>
          )}

          <h3 className="section-label" style={{ marginTop: '24px'}}>Dueños Previos</h3>
          <NumberStepper
            valor={datosAuto?.duenos_previos || 0}
            alCambiar={(val) => actualizarDato('duenos_previos', val)}
            min={0}
            etiquetaSingular="Dueño previo"
            etiquetaPlural="Dueños previos"
            />

            <h3 className="section-label" style={{marginTop: '24px'}}>Tipo de vendedor</h3>
            <SelectionGrid
              opciones={['Agencia', 'Particular']}
              valorActual={datosAuto?.vendedor}
              alSeleccionar={(val)=> actualizarDato('vendedor', val)}
              columnas={2}
            />
        </div>
      )}
    </div>
  );
};
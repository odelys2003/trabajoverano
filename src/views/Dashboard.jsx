import React, { useEffect, useState } from 'react';

import { PasosWizard } from './PasosWizard';
import { ResultadosValuacion } from './ResultadosValuacion';
import api, { consultarPrediccion } from '../services/api';


export const Dashboard = () => {
 
  const [pasoActual, setPasoActual]= useState(1);      
  const [bakendActivo, setBakendActivo]= useState(false);   
  const [cargando, setCargando] =  useState(false);   
  const [error, setError] = useState(null);   
  const [resultadoIA, setresultadoIA] = useState(null);
  
  const [datosAuto, setDatosAuto]= useState({
    marca: '',
    modelo: '',
    antiguedad_anios: 0,
    kilometraje: 0,
    precio_actual:5.5,
    duenos_previos:1,
    combustible: 'gasolina',
    transmision: 'manual',
    vendedor: 'agencia'
  });

  useEffect(()=>{
  const verificarBakend =async () => {
    try{
      await api.get('/autos/status')
      setBakendActivo(true);    
    }catch (error){
    setBakendActivo(false);
    setError('Servidor de IA apagado. ');
    }  
  }
  verificarBakend();
  },[])
  
  const avanzarPaso = () => setPasoActual(prev => prev + 1);
  const retrocederPaso = () => setPasoActual(prev => prev - 1);

 
  const solicitarValuacion = async() => {
//validacion si es que esta conectado con el backend
    if(!bakendActivo)return;
    setCargando(true); setError(null);
//carga de datos
    const payloadBakend ={
      antiguedad_anios: datosAuto.antiguedad_anios,
      combustible: datosAuto.combustible,
      duenos_previos: datosAuto.duenos_previos,
      kilometraje: datosAuto.kilometraje,
      precio_actual: datosAuto.precio_actual,
      transmision: datosAuto.transmision,
      vendedor: datosAuto.vendedor
    }

    try{
      //enviar los datos del bakend
      const respuesta = await consultarPrediccion(payloadBakend)
      setresultadoIA(respuesta.precio_predicho)
      setPasoActual(7)
    }
    catch(error){
    console.error('Error al solicitar la aluación', 
      error.response?.data || error.message );
    setError('Error al solicitar la valuación. Intente de nuevo');

    }finally{
    setCargando(false);
  }
};

  

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2>AutoVal</h2>
        <div className="status-badge">
        
          <span className={`status-dot ${bakendActivo ? 'active': 'inactive'}`}></span>
          {bakendActivo ? 'Bakend activo' : 'Bakend Inactivo'}
        </div>
      </aside>
      
      <main>
        {pasoActual <= 6 ? (
          <div className="wizard-container">
             <div>
                <span className="wizard-badge">• VALORACIÓN INSTANTÁNEA</span>
                <h1 className="wizard-title">¿Cuánto vale tu coche?</h1>
                <p className="wizard-subtitle">Responda a preguntas rápidas y obtenga una estimación instantánea basada en el mercado.</p>
             </div>
             
          
             <PasosWizard pasoActual={pasoActual} datosAuto={datosAuto} setDatosAuto={setDatosAuto}/>

             <div className="wizard-footer">
                <button onClick={retrocederPaso} className="btn btn-back">
                  Atrás
                </button>
                
                {pasoActual < 6 ? (
                  <button onClick={avanzarPaso} className="btn btn-continue">
                    Continuar &gt;
                  </button>
                ) : (
                  <button 
                    onClick={solicitarValuacion} 
                    className="btn btn-valuation"
                  >
                    {cargando ? 'Calculando...' : 'Obtenga una valoración'}
                  </button>
                )}
             </div>
             
             {error && <p className="error-text">{error}</p>}
          </div>
        ) : (
          <ResultadosValuacion 
            resultado={resultadoIA}
            datosAuto={datosAuto}
            onNuevaConsulta={()=>setPasoActual(1)}
          />
        )}
      </main>
    </div>
  );
};
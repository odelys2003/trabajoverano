import React from 'react';

export const ResultadosValuacion = ({ resultado, datosAuto, onNuevaConsulta }) => {
 
  const cantidadReal = resultado ? Math.round(resultado*100000): 723200

  const formatearMoneda = (valor)=>{
    return new Intl.NumberFormat('es-MX',{
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
      
    }).format(valor);
  }
  const precioFormateado =formatearMoneda (cantidadReal);
  const lowEstimate = formatearMoneda (cantidadReal*0.88);
  const highEstimate = formatearMoneda (cantidadReal*1.12);
  const anioActual = new Date().getFullYear();
  const anioCalculado = anioActual -(datosAuto.anios_antiguedad || 0);

  return (
    <div className="results-container animate-fade-in">
      <button onClick={onNuevaConsulta} className="btn-link">
        &lt; Nueva valoración
      </button>
      
      <div className="results-header">
        <h2 className="results-title">
          {anioCalculado} {datosAuto.marca}{datosAuto.modelo}
        </h2>
        <span className="results-tag">
         {formatearMoneda(datosAuto.kilometraje)} km • Bueno 
        </span>
      </div>

      <div className="price-card">
        <p className="price-card-label">VALOR DE MERCADO ESTIMADO</p>
        <h1 className="price-main">$ {precioFormateado} <span className="text-currency">MXN</span></h1>
        
        <div className="price-breakdown">
          <div>
            <p className="price-stat-label">ESTIMACIÓN BAJA</p>
            <p className="price-stat-value">$ {lowEstimate}</p>
          </div>
          <div>
            <p className="price-stat-label text-green">PRECIO JUSTO</p>
            <p className="price-stat-value text-green">$ {precioFormateado}</p>
          </div>
          <div>
            <p className="price-stat-label">ESTIMACIÓN ALTA</p>
            <p className="price-stat-value">$ {highEstimate}</p>
          </div>
        </div>
      </div>

      <div className="stats-grid">
         <div className="stat-box">
            <p className="stat-box-title">Gama de precios</p>
            <p className="stat-box-value">$ {lowEstimate} - $ {highEstimate}</p>
            <p className="stat-box-sub">±12% de varianza</p>
         </div>
         <div className="stat-box">
            <p className="stat-box-title">Factor de edad</p>
            <p className="stat-box-value">{datosAuto.anios_antiguedad} años</p> 
            <p className="stat-box-sub">Bien envejecido</p>
         </div>
         <div className="stat-box">
            <p className="stat-box-title">Factor kilométrico</p>
            <p className="stat-box-value">Promedio</p>
            <p className="stat-box-sub">{formatearMoneda(datosAuto.kilometraje)} km recorridos</p> 
         </div>
      </div>
    </div>
  );
};
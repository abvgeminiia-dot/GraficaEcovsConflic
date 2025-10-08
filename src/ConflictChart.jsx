import React, { useState, useRef, useEffect, useMemo } from 'react';
import './ConflictChart.css'; // Asegúrate de que el CSS esté en la misma carpeta

const ConflictEconomicChart = () => {
  const MIN_ANGLE = 0;
  const MAX_ANGLE = 90;
  const ANGLE_STEP = 2.5; // Grados que se suman/restan con cada clic
  const SCROLL_SENSITIVITY = 0.5; // Sensibilidad del scroll ajustada

  const [angle, setAngle] = useState(25); // Estado ahora es un ángulo (0-90°)
  const graphRef = useRef(null);

  // Funciones para los botones
  const increaseConflict = () => {
    setAngle((prev) => Math.min(MAX_ANGLE, prev + ANGLE_STEP));
  };

  const decreaseConflict = () => {
    setAngle((prev) => Math.max(MIN_ANGLE, prev - ANGLE_STEP));
  };

  // Maneja el cambio desde el input numérico
  const handleInputChange = (e) => {
    let value = parseFloat(e.target.value);
    if (isNaN(value)) value = MIN_ANGLE;
    setAngle(Math.max(MIN_ANGLE, Math.min(MAX_ANGLE, value)));
  };

  // Maneja el cambio con la rueda del ratón (scroll)
  useEffect(() => {
    const graphElement = graphRef.current;
    if (!graphElement) return;

    const handleWheel = (e) => {
      e.preventDefault();
      const direction = e.deltaY < 0 ? 1 : -1;
      setAngle((prev) => {
        const newAngle = prev + direction * SCROLL_SENSITIVITY;
        return Math.max(MIN_ANGLE, Math.min(MAX_ANGLE, newAngle));
      });
    };

    graphElement.addEventListener('wheel', handleWheel, { passive: false });
    return () => graphElement.removeEventListener('wheel', handleWheel);
  }, []); // El array de dependencias puede estar vacío

  // Calcula el 'clip-path' para la zona de conflicto (roja)
  const conflictClipPath = useMemo(() => {
    // Caso especial: 90 grados. El conflicto es total, el área roja ocupa todo.
    if (angle >= 90) {
      return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
    }
    // Caso especial: 0 grados. No hay conflicto, el área roja es una línea.
     if (angle <= 0) {
      return 'polygon(0% 100%, 100% 100%, 100% 100%)';
    }

    const angleRad = angle * (Math.PI / 180);
    const tanValue = Math.tan(angleRad);
    
    // Si el ángulo es <= 45°, la recta intersecta el borde derecho.
    // La forma es un triángulo.
    if (angle <= 45) {
      const yPercentage = 100 - tanValue * 100;
      return `polygon(0% 100%, 100% 100%, 100% ${yPercentage}%)`;
    } 
    // Si el ángulo es > 45°, la recta intersecta el borde superior.
    // La forma ahora es un cuadrilátero para rellenar el área correctamente.
    else {
      const xPercentage = 100 / tanValue;
      return `polygon(0% 100%, 100% 100%, 100% 0%, ${xPercentage}% 0%)`;
    }
  }, [angle]);

  return (
    <div className="container">
      <h1 className="title">Visualizador de Actividad Económica vs. Conflicto</h1>
      <div className="chart-wrapper">
        <div className="graph-container" ref={graphRef}>
          <div className="area economic-area"></div>
          <div
            className="area conflict-area"
            style={{ clipPath: conflictClipPath }}
          ></div>
          <span className="axis-label y-axis-label">Actividad Económica</span>
          <span className="axis-label x-axis-label">Conflicto Bélico</span>
        </div>

        <div className="controls">
          <label htmlFor="angle-input">Ajustar Ángulo de Conflicto (0-90°)</label>
          <div className="button-group">
            <button onClick={decreaseConflict} aria-label="Bajar conflicto">
              -
            </button>
            <input
              id="angle-input"
              type="number"
              value={angle.toFixed(1)}
              onChange={handleInputChange}
              min={MIN_ANGLE}
              max={MAX_ANGLE}
              step="1"
            />
            <button onClick={increaseConflict} aria-label="Subir conflicto">
              +
            </button>
          </div>
          <small>También puedes usar la rueda del ratón sobre el gráfico.</small>
        </div>
      </div>
    </div>
  );
};

export default ConflictEconomicChart;
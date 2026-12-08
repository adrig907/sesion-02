import React, { useEffect, useRef, useState } from 'react';
import ListaInstantes, { type Instante } from './ListaInstantes';

const dosDigitos = (n: number) => String(n).padStart(2, '0');

const formatear = (fecha: Date) =>
  `${dosDigitos(fecha.getHours())}:${dosDigitos(fecha.getMinutes())}:${dosDigitos(fecha.getSeconds())}`;

const Reloj: React.FC = () => {
  const [ahora, setAhora] = useState<Date>(new Date());
  const [instantes, setInstantes] = useState<Instante[]>([]);
  const siguienteId = useRef(0);

  useEffect(() => {
    const intervalo = setInterval(() => setAhora(new Date()), 1000);
    return () => clearInterval(intervalo);
  }, []);

  const guardar = () => {
    const nuevo: Instante = { id: siguienteId.current++, texto: formatear(ahora) };
    setInstantes((anteriores) => [...anteriores, nuevo]);
  };

  return (
    <div className="reloj">
      <h1>{formatear(ahora)}</h1>
      <button onClick={guardar}>Guardar instante</button>
      <ListaInstantes instantes={instantes} />
    </div>
  );
};

export default Reloj;

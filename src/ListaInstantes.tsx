import React from 'react';

export interface Instante {
  id: number;
  texto: string;
}

interface ListaInstantesProps {
  instantes: Instante[];
}

const ListaInstantes: React.FC<ListaInstantesProps> = ({ instantes }) => (
  <ul>
    {instantes.map((instante) => (
      <li key={instante.id}>{instante.texto}</li>
    ))}
  </ul>
);

export default ListaInstantes;

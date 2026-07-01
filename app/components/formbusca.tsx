"use client";

import React, { useState, FormEvent } from 'react';

// Definimos que a propriedade 'onBuscar' é uma função que recebe uma string e não retorna nada (void)
interface FormBuscaProps {
  onBuscar: (username: string) => void;
}

export default function FormBusca({ onBuscar }: FormBuscaProps) {
  const [usuarioDigitado, setUsuarioDigitado] = useState<string>('');

  // FormEvent é o tipo correto para eventos de formulário no React
  const aoEnviar = (e: FormEvent) => {
    e.preventDefault(); 
    if (usuarioDigitado.trim() !== '') {
      onBuscar(usuarioDigitado); 
    }
  };

  return (
    <form onSubmit={aoEnviar} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Digite o username do GitHub..."
        value={usuarioDigitado}
        onChange={(e) => setUsuarioDigitado(e.target.value)}
        style={{ padding: '10px', width: '250px', borderRadius: '4px', border: '1px solid #ccc', color: '#000' }}
      />
      <button type="submit" style={{ padding: '10px 15px', marginLeft: '10px', cursor: 'pointer', color: '#000' }}>
        Buscar
      </button>
    </form>
  );
}
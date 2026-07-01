"use client"; // 1. Diz ao Next.js que este é um componente do lado do cliente

import React, { useState } from 'react';
import axios from 'axios';
import FormBusca from './components/formbusca';
import CardPerfil from './components/cardperfil';

// 2. Definimos a interface (tipo) dos dados que o GitHub retorna
interface PerfilGithub {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
}

export default function App() {
  // Definimos os tipos dos estados usando o <...>
  const [perfil, setPerfil] = useState<PerfilGithub | null>(null);
  const [carregando, setCarregando] = useState<boolean>(false);
  const [erro, setErro] = useState<string | null>(null);

  // Tipamos o parâmetro 'username' como string
  const buscarUsuarioNoGithub = async (username: string) => {
    setCarregando(true);
    setErro(null);
    setPerfil(null);

    try {
      const resposta = await axios.get<PerfilGithub>(`https://api.github.com/users/${username}`);
      setPerfil(resposta.data); 
    } catch (err: any) { // Tipamos o erro como 'any' para extrair a resposta do Axios
      if (err.response && err.response.status === 404) {
        setErro('Usuário não encontrado!');
      } else {
        setErro('Ocorreu um erro ao buscar os dados.');
      }
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>Buscador de Perfil do GitHub</h1>
      
      <FormBusca onBuscar={buscarUsuarioNoGithub} />

      {carregando && <p>Buscando informações...</p>}
      {erro && <p style={{ color: 'red', fontWeight: 'bold' }}>{erro}</p>}
      {perfil && <CardPerfil dados={perfil} />}
    </div>
  );
}
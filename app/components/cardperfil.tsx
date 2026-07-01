import React from 'react';

interface PerfilGithub {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface CardPerfilProps {
  dados: PerfilGithub;
}

export default function CardPerfil({ dados }: CardPerfilProps) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '20px',
      maxWidth: '350px',
      textAlign: 'center',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      backgroundColor: '#f9f9f9',
      color: '#333'
    }}>
      <img 
        src={dados.avatar_url} 
        alt={dados.name || dados.login} 
        style={{ width: '100px', borderRadius: '50%', marginBottom: '15px' }} 
      />
      <h2>{dados.name || dados.login}</h2>
      <p style={{ color: '#666' }}>{dados.bio || 'Sem biografia disponível.'}</p>
      
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '15px' }}>
        <div>
          <strong>Repositórios</strong>
          <p>{dados.public_repos}</p>
        </div>
        <div>
          <strong>Seguidores</strong>
          <p>{dados.followers}</p>
        </div>
      </div>
      
      <a 
        href={dados.html_url} 
        target="_blank" 
        rel="noreferrer"
        style={{ display: 'inline-block', marginTop: '15px', color: '#0070f3', textDecoration: 'none', fontWeight: 'bold' }}
      >
        Ver Perfil Completo
      </a>
    </div>
  );
}
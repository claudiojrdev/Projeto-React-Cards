// 1. Importamos o CSS para estilização e nosso novo componente.
import './App.css'; // Supondo que os estilos do card estejam aqui.
import ProfileCard from './components/ProfileCard';

function App() {
  // 2. Nossos dados continuam sendo um simples array de objetos.
  const profilesData = [
    {   
        id: 1,
        imageUrl: 'https://avatars.githubusercontent.com/u/171395985?v=4',
        name: 'Cláudio Júnior',
        title: 'Melhor aluno de Desenv. Web 😁',
        githubAccount: 'https://github.com/claudiojrdev',
        curso: 'Ciência da Computação',
    },
    {
        id: 2,
        imageUrl: 'https://avatars.githubusercontent.com/u/205088335?v=4',
        name: 'João Vithor Silva',
        title: 'Brabo João Vithor',
        githubAccount: 'https://github.com/joaovithor99',
        curso: 'Ciência da Computação',
    },
    {
        id: 3,
        imageUrl: 'https://avatars.githubusercontent.com/u/224887640?v=4',
        name: 'Yngrid',
        title: 'Braba Yngrid',
        githubAccount: 'https://github.com/yngrid02',
        curso: 'Ciência da Computação',
    },
    {
        id: 4,
        imageUrl: 'https://avatars.githubusercontent.com/u/224887669?v=4',
        name: 'Samuel',
        title: 'Brabo Samuca',
        githubAccount: 'https://github.com/sabdux',
        curso: 'Ciência da Computação',
    }
];

  // 3. A mágica do React: usamos .map() para transformar dados em componentes.
  return (
    <div className="App">
      <h1>Exemplo com React</h1>
      <div className="profiles-container">
        {profilesData.map(profile => (
          <ProfileCard
            key={profile.id} // Chave especial para o React otimizar a lista
            name={profile.name}
            title={profile.title}
            imageUrl={profile.imageUrl}
            githubAccount={profile.githubAccount}
            curso={profile.curso}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
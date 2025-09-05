import Image from 'next/image';

export default function Home() {
  return (

    <main className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-900 text-white">

      <Image
        src="/avatar.jpeg" 
        alt="Foto de Perfil do Pedro"
        width={144}
        height={144}
        className="rounded-full mb-4 border-4 border-violet-500"
      />

      <h1 className="text-2xl font-bold mb-1">Pedro Henrique Caldeira de Moraes</h1>
      <p className="text-gray-400 mb-8">Desenvolvedor Web</p>

      <div className="w-full max-w-md flex flex-col gap-4">
        <a 
          href="https://github.com/PedroMoraes39" 
          target="_blank"
          className="bg-gray-800 p-4 w-full text-center rounded-lg font-semibold hover:scale-105 transition-transform"
        >
          🐙 GitHub
        </a>
        <a 
          href="https://www.linkedin.com/in/pedrohcmoraes/" 
          target="_blank"
          className="bg-blue-600 p-4 w-full text-center rounded-lg font-semibold hover:scale-105 transition-transform"
        >
          💼 LinkedIn
        </a>

      </div>

    </main>
  );
}
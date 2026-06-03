import Editor from './components/Editor'

export default function App() {
  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% -10%, rgba(16,185,129,0.14) 0%, transparent 55%), linear-gradient(180deg, #0f172a 0%, #0b1120 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute top-[-12%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] opacity-[0.18] blur-[72px]"
        style={{ background: 'radial-gradient(ellipse, #10b981 0%, transparent 70%)' }}
      />

      <header className="relative z-10 px-6 py-10 flex flex-col items-center gap-3">
        <h1 className="font-logo select-none leading-none" aria-label="Lattes.ai">
          <span className="text-text-main font-extrabold text-5xl tracking-tight">Lattes</span>
          <span className="text-primary font-extrabold text-5xl tracking-tight">.ai</span>
        </h1>
        <p className="text-text-subtle text-sm tracking-[0.22em] uppercase font-medium select-none">
          IA para quem escreve de verdade
        </p>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center px-4 sm:px-6 pb-16">
        <Editor />
      </main>
    </div>
  )
}

import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'



function App() {
  return (
    <div className="min-h-screen bg-slate-900 p-8 text-slate-100 flex flex-col items-center">
      <header className="w-full max-w-6xl mb-12 flex justify-between items-center border-b border-slate-800 pb-6">
        
        {/* Rubrik */}
        <div className="text-left">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            AXIS <span className="text-yellow-400">EVENT</span> ANALYSIS
          </h1>
          <p className="text-slate-400 text-sm">Contextual AI Search</p>
        </div>

        {/* Meny */}
        <nav>
          <ul className="flex gap-6 text-sm font-bold tracking-wide">
            <li><Link to="/" className="text-yellow-400 hover:text-yellow-300 transition-colors">DASHBOARD</Link></li>
            <li><Link to="/info" className="text-slate-400 hover:text-white transition-colors">INFO</Link></li>
            <li><Link to="/database" className="text-slate-400 hover:text-white transition-colors">VÅRA RESULTAT</Link></li>
          </ul>
        </nav>
      </header>

      {/* Sidor i menyn */}
      <Routes>
        <Route path="/" element={<DashboardView />} />
        <Route path="/info" element={<InfoPage />} />
        <Route path="/database" element={<DatabasePage />} />
      </Routes>
    </div>
  )
}

function DashboardView() {
  return (
    <>
      <div className="flex flex-col items-center w-full">
        {/* Sökfält 1 */}
        <section className="mb-10 px-10 w-full">
          <h2 className="text-xl font-semibold mb-4 text-gray-100 text-center">Sök efter händelse</h2>
          <input 
            type="text" 
            placeholder="T.ex: 'Person som letar efter sina nycklar'..." 
            className="w-full bg-slate-800 border border-slate-600 p-4 rounded-full text-white placeholder-white text-center"
          />
        </section>

        {/* Sökfält 2 */}
        <section className="mb-10 px-10 w-full">
          <h2 className="text-xl font-semibold mb-4 text-gray-100 text-center">Övrig info</h2>
          <input 
            type="text" 
            placeholder="T.ex: 'Vilket datum och mellan vilka klockslag kan händelsen ha skett?" 
            className="w-full bg-slate-800 border border-slate-600 p-4 rounded-full text-white placeholder-white text-center"
          />
        </section>

        {/* Kommentaren måste ligga utanför själva taggen */}
        {/* Koppla till sökfunktionalitet senare */}
        <button 
          className="mb-12 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold py-3 px-12 rounded-full transition-transform active:scale-95 shadow-lg" 
          onClick={() => { console.log("Sök klickad!"); }}
        >
          SÖK
        </button>
      </div>



      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sektion 1: Snapshot */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-bold mb-2 border-b text-blue-950 border-blue-950">1. Snapshot Analysis</h2>
          <div className="aspect-video bg-gray-200 mb-4 flex items-center justify-center text-gray-400 italic">
            Snapshot-bild kommer här
          </div>
          <p className="text-sm text-gray-700 font-mono bg-gray-50 p-2">Väntar på metadata...</p>
        </div>

        {/* Sektion 2: Full Frame */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-bold mb-2 border-b text-blue-950 border-blue-950">2. Full Frame Context</h2>
          <div className="aspect-video bg-gray-200 mb-4 flex items-center justify-center text-gray-400 italic">
            Kontext-bild kommer här
          </div>
          <p className="text-sm text-gray-700 font-mono bg-gray-50 p-2 italic">Ingen kontext ännu.</p>
        </div>


        {/* Sektion 3: Event Sequence */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-bold mb-2 border-b text-blue-950 border-blue-950">3. Event Sequence</h2>
          
          {/* Vänsterpil */}
          <button className="bg-white/50 hover:bg-white p-1 rounded-full shadow-sm text-blue-950 font-bold z-10">
           ←
          </button>
          <div className="h-40 bg-gray-200 mb-4 flex items-center justify-center text-gray-400 italic text-center">
            Tidslinje med frames
            
          {/* Högerpil */}
          <button className="bg-white/50 hover:bg-white p-1 rounded-full shadow-sm text-blue-950 font-bold z-10">
            →
          </button>
        
          </div>
          <p className="text-sm text-gray-700 font-mono bg-gray-50 p-2 italic">Väntar på sekvensanalys.</p>
        </div>
      </main>
    </>
  )
}


const InfoPage = () => (
  <div className="p-12 text-center">
    <h2 className="text-3xl font-bold text-yellow-400">Projektinformation</h2>
    <p className="mt-4 text-slate-400">Detta projekt utvärderar hur visuell kontext påverkar AI-analys.</p>
  </div>
)

const DatabasePage = () => (
  <div className="p-12 text-center">
    <h2 className="text-3xl font-bold text-yellow-400">Händelsedatabas</h2>
    <p className="mt-4 text-slate-400">Här kommer sparade metadata-strömmar att listas.</p>
  </div>
)

export default App
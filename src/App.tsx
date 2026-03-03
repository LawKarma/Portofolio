import { useState } from 'react'
import { Home, FolderCode, FileText, Download, Github, Linkedin, Mail } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('home')

  const tabs = [
    { id: 'home', label: 'Accueil', icon: Home },
    { id: 'projects', label: 'Projets', icon: FolderCode },
    { id: 'cv', label: 'Mon CV', icon: FileText },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Mathis Bourgoin
          </div>
          <div className="flex gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full flex items-center gap-2 transition-all duration-300 ${activeTab === tab.id
                      ? 'bg-blue-500/10 text-blue-400'
                      : 'hover:bg-slate-800 text-slate-400'
                    }`}
                >
                  <Icon size={18} />
                  <span className="hidden sm:inline font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-32 pb-20 max-w-5xl mx-auto px-6">
        {activeTab === 'home' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-6">
                <h1 className="text-6xl font-extrabold tracking-tight">
                  Bonjour, je suis <span className="text-blue-500">Mathis</span>
                </h1>
                <p className="text-xl text-slate-400 leading-relaxed max-w-xl">
                  Développeur passionné par la création d'expériences numériques élégantes et performantes.
                  Bienvenue sur mon portfolio personnel.
                </p>
                <div className="flex gap-4 pt-4">
                  {[
                    { icon: Github, href: "#" },
                    { icon: Linkedin, href: "#" },
                    { icon: Mail, href: "mailto:mathis@example.com" }
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.href}
                      className="p-3 bg-slate-900 border border-slate-800 rounded-xl hover:border-blue-500/50 hover:bg-blue-500/5 transition-all"
                    >
                      <social.icon size={22} className="text-slate-400 hover:text-blue-400" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative w-64 h-64 bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center">
                  <div className="text-slate-700 font-bold text-4xl">PHOTO</div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'projects' && (
          <section className="grid md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group p-1 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-800 hover:border-blue-500/30 transition-all">
                <div className="aspect-video bg-slate-950 rounded-xl mb-4 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center text-slate-800 font-bold text-2xl tracking-widest uppercase">Project Preview</div>
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="text-xl font-bold">Projet Exceptionnel #{i}</h3>
                  <p className="text-slate-400">Une description courte mais percutante du projet réalisé avec amour et passion.</p>
                  <div className="flex gap-2 pt-2">
                    <span className="px-2 py-1 text-xs font-medium bg-blue-500/10 text-blue-400 rounded-md">Vite</span>
                    <span className="px-2 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-md">Tailwind</span>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {activeTab === 'cv' && (
          <section className="animate-in fade-in zoom-in-95 duration-700 flex flex-col items-center">
            <div className="w-full max-w-4xl bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden backdrop-blur-sm">
              <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                <span className="font-medium text-slate-300">Mon_CV_Mathis.pdf</span>
                <a
                  href="/cv.pdf"
                  download
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-bold transition-colors"
                >
                  <Download size={16} />
                  Télécharger
                </a>
              </div>
              <div className="aspect-[1/1.414] w-full">
                <iframe
                  src="/cv.pdf#toolbar=0"
                  className="w-full h-full border-none"
                  title="Portfolio CV"
                ></iframe>
              </div>
            </div>
            <div className="mt-8 text-slate-500 text-sm italic">
              Visualisation optimisée pour navigateur moderne.
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-900/50 text-center text-slate-600 text-sm">
        © {new Date().getFullYear()} Mathis Bourgoin. Build with React + Tailwind v4.
      </footer>
    </div>
  )
}

export default App

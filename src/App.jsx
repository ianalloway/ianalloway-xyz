import React, { useState } from 'react';

export default function App() {
 // We use state to track which project the user is currently interacting with
 const [activeProject, setActiveProject] = useState(null);

 // A simple array of your projects to easily map them into our grid
 const projects = [
 {
 id: 1,
 title: "AI Advantage Sports",
 description: "Machine learning models for predictive sports analytics and betting odds.",
 tech: "Python, TensorFlow, React",
 color: "border-blue-500"
 },
 {
 id: 2,
 title: "Mutant Intelligence",
 description: "Advanced data science algorithms pushing the boundaries of generative AI.",
 tech: "PyTorch, Next.js, Web3",
 color: "border-purple-500"
 },
 {
 id: 3,
 title: "Blockchain Analytics",
 description: "Smart contract auditing and on-chain data visualization.",
 tech: "Solidity, TypeScript, Tailwind",
 color: "border-green-500"
 }
 ];

 return (
 <div className="min-h-screen bg-gray-900 text-gray-100 font-sans selection:bg-purple-500">
 
 {/* Navigation / Header */}
 <header className="p-6 border-b border-gray-800 flex justify-between items-center">
 <h1 className="text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
 IANALLOWAY.XYZ
 </h1>
 <nav className="space-x-4">
 <button className="hover:text-purple-400 transition-colors">Projects</button>
 <button className="hover:text-purple-400 transition-colors">Research</button>
 <button className="hover:text-purple-400 transition-colors">Contact</button>
 </nav>
 </header>

 {/* Main Hero Section */}
 <main className="p-10 max-w-6xl mx-auto">
 <div className="mb-16 text-center">
 <h2 className="text-5xl font-extrabold mb-4">Bridging AI, Data & Web3</h2>
 <p className="text-xl text-gray-400 max-w-2xl mx-auto">
 Welcome to the command center. Exploring the intersection of predictive algorithms, decentralized networks, and modern engineering.
 </p>
 </div>

 {/* Project Grid */}
 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
 {projects.map((project) => (
 <div 
 key={project.id}
 onClick={() => setActiveProject(project.title)}
 className={`bg-gray-800 p-6 rounded-lg border-t-4 ${project.color} cursor-pointer hover:shadow-lg hover:shadow-blue-500/20 transition-all transform hover:-translate-y-1`}
 >
 <h3 className="text-xl font-bold mb-2">{project.title}</h3>
 <p className="text-gray-400 mb-4">{project.description}</p>
 <div className="text-xs font-mono text-gray-500 bg-gray-900 p-2 rounded">
 Stack: {project.tech}
 </div>
 </div>
 ))}
 </div>

 {/* Interactive Terminal / Status Area */}
 <div className="mt-16 bg-black p-6 rounded-lg border border-gray-700 shadow-inner">
 <div className="flex space-x-2 mb-4">
 <div className="w-3 h-3 bg-red-500 rounded-full"></div>
 <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
 <div className="w-3 h-3 bg-green-500 rounded-full"></div>
 </div>
 <div className="font-mono text-sm text-green-400">
 <p>&gt; System initialized...</p>
 <p>&gt; User identified: Guest</p>
 {activeProject ? (
 <p className="text-purple-400">&gt; Loading data for module: {activeProject}...</p>
 ) : (
 <p>&gt; Awaiting user input. Please select a project module above.</p>
 )}
 <span className="animate-pulse">_</span>
 </div>
 </div>
 </main>

 </div>
 );
}

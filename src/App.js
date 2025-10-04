import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Landing from "./pages/Landing";
import Create from "./pages/Create";
import Join from "./pages/Join";
import Around from "./pages/Around";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky z-50 flex top-0 bg-white shadow px-6 py-2 h-20 justify-center items-center">
        <Link to="/">
          <div className="absolute -top-20 -left-10 w-80 h-80 bg-[#0B4393] rounded-full flex items-center justify-center">
            <img src="/logo.png" alt="Volley Place" className="w-40 h-40" />
          </div>
        </Link>
          <div className="w-56">
            bait
          </div>
        <nav className="flex ml-auto gap-20">
          <Link to="/create" className="px-8 py-2 rounded-lg font-semibold transition hover:bg-[#0B4393] hover:text-white">Create</Link>
          <Link to="/join" className="px-8 py-2 rounded-lg font-semibold transition hover:bg-[#0B4393] hover:text-white">Join</Link>
          <Link to="/around" className="px-8 py-2 rounded-lg font-semibold transition hover:bg-[#0B4393] hover:text-white" >Around you</Link>
        </nav>

        <div className="flex ml-auto gap-2">
          <button className="px-4 py-2 rounded-2xl bg-blue-custom text-white transition hover:border hover:bg-white hover:text-black">Sign Up</button>
          <button className="px-4 py-2 rounded-2xl border transition hover:bg-blue-custom hover:text-white hover:border-none">Log In</button>
        </div>
        
      </header>
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/create" element={<Create />} />
          <Route path="/join" element={<Join />} />
          <Route path="/around" element={<Around />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-blue-custom text-white p-6 flex justify-between">
        <div>
          <p>Our social media</p>
          <div className="flex gap-3 mt-2">
            <img src="/instagram.png" alt="Instagram" className="w-10 w-10" />
            <img src="/tiktok.png" alt="TikTok" className="w-11 h-11" />
            <img src="/x.png" alt="X" className="w-10 h-10" />
          </div>
        </div>
        <div>
          <img src="/logo.png" alt="logo" className='w-40'/>
        </div>
        <div className="space-y-2">
          <a href="#">About us</a><br />
          <a href="#">Contact</a><br />
          <a href="#">Q&A</a><br />
          <a href="#">Policy and Security</a>
        </div>
      </footer>
      </div>
    </Router>
  );
}


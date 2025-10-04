import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Create from "./Create";
import Join from "./Join";
import Around from "./Around";

export default function Landing() {
  return (
  <div>
      {/* Hero */}
      <section className="text-center py-12">
        <h1 className="text-6xl font-bold italic">Join, create, discover.</h1>
        <p className="mt-6 text-2xl text-gray-600">Volley is all around you!</p>
      </section>

      {/* Cards */}
      <nav>         
  <section className="flex justify-center gap-6 py-8">
    
    <Link 
      to="/join" 
      className="bg-white shadow rounded-lg p-6 text-center w-[400px] h-[400px] hover:shadow-lg transition"
    >
      <img src="/join.png" alt="Join" className="w-[180px] h-[180px] mx-auto" />
      <p className="text-[55px] font-semibold italic ">Join</p>
      <p className="font-thin">Here you can join events created by other players. Matches, trainings, or tournaments — find what suits you!</p>
    </Link>

    <Link    
      to="/create" 
      className="bg-white shadow rounded-lg p-6 text-center w-[400px] h-[400px] hover:shadow-lg transition"
    >
      <img src="/create.png" alt="Create" className="w-[180px] h-[180px] mx-auto" />
      <p className="text-[55px] font-semibold italic ">Create</p>
       <p className="font-thin">Here you can create your own volleyball event. Invite others to join a match, a training session, or even a tournament!</p>
    </Link>

    <Link  
      to="/around" 
      className="bg-white shadow rounded-lg p-6 text-center w-[400px] h-[400px] hover:shadow-lg transition"
    >
      <img src="/around.png" alt="Around you" className="w-[180px] h-[180px] mx-auto" />
      <p className="text-[55px] font-semibold italic">Around you</p>
       <p className="font-thin">Here you can discover volleyball courts and events near you. Find the best spots to play around your location!</p>
    </Link>

  </section>
</nav>
      
    </div>  );
}
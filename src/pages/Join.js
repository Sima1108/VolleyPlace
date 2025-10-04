import { useState } from "react";

const eventsData = [
  { id: 1, title: "Friendly Match", type: "Match", location: "Paris", date: "2025-10-05" },
  { id: 2, title: "Training Session", type: "Training", location: "Lyon", date: "2025-10-06" },
  { id: 3, title: "Beach Volleyball Tournament", type: "Tournament", location: "Marseille", date: "2025-10-10" },
  { id: 4, title: "Evening Match", type: "Match", location: "Toulouse", date: "2025-10-07" },
  { id: 5, title: "Morning Training", type: "Training", location: "Nice", date: "2025-10-08" },
];

export default function Join() {
  const [filter, setFilter] = useState("All");

  const filteredEvents =
    filter === "All" ? eventsData : eventsData.filter((e) => e.type === filter);

  return (
    <div className="flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-6">Join an Event</h1>

      {/* Filtres */}
      <div className="flex gap-4 mb-6">
        {["All", "Match", "Training", "Tournament"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filter === f
                ? "bg-[#0B4393] text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Liste des events */}
      <div className="w-[90%] max-w-3xl h-[500px] overflow-y-auto space-y-4 p-4 border rounded-lg shadow-lg">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className="p-4 border rounded-lg shadow-sm hover:shadow-md transition text-left"
          >
            <h2 className="text-xl font-bold">{event.title}</h2>
            <p className="text-gray-600">
              {event.type} • {event.location}
            </p>
            <p className="text-sm text-gray-500">📅 {event.date}</p>
            <button className="mt-2 px-4 py-2 rounded-lg bg-[#0B4393] text-white hover:bg-[#08306b]">
              Join
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

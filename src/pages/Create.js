import { useState } from "react";

export default function Create() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    type: "Match",
    location: "",
    date: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Event Created:", formData);
    setShowModal(false);
    setFormData({
      title: "",
      type: "Match",
      location: "",
      date: "",
      description: "",
    });
  };

  return (
    <div className="flex flex-col items-center py-12">
      <h1 className="text-3xl font-bold mb-6">Create an Event</h1>

      {/* Bouton ouvrir modal */}
      <button
        onClick={() => setShowModal(true)}
        className="px-6 py-3 bg-[#0B4393] text-white rounded-lg font-semibold hover:bg-[#08306b] transition"
      >
        Create an event!
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
            <h2 className="text-2xl font-bold mb-4">New Event</h2>
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block font-medium">Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full border p-2 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-medium">Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full border p-2 rounded-lg"
                >
                  <option>Match</option>
                  <option>Training</option>
                  <option>Tournament</option>
                </select>
              </div>
              <div>
                <label className="block font-medium">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full border p-2 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-medium">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full border p-2 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-medium">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full border p-2 rounded-lg"
                  rows="3"
                ></textarea>
              </div>

              {/* Boutons */}
              <div className="flex justify-end gap-4 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0B4393] text-white rounded-lg hover:bg-[#08306b]"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

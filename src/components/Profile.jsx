import React, { useEffect, useState } from "react";

export default function Profile() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("yt_profile") || "null");
    if (stored) {
      setName(stored.name || "");
      setBio(stored.bio || "");
      setSaved(true);
    }
  }, []);

  const save = (e) => {
    e.preventDefault();
    localStorage.setItem("yt_profile", JSON.stringify({ name, bio }));
    setSaved(true);
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Your Profile</h2>

      {!saved ? (
        <form onSubmit={save} className="space-y-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full border px-3 py-2 rounded" />
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Bio" className="w-full border px-3 py-2 rounded" />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Save Profile</button>
        </form>
      ) : (
        <div className="border p-4 rounded bg-white">
          <h3 className="font-semibold">{name}</h3>
          <p className="text-gray-600 mt-2">{bio}</p>
        </div>
      )}
    </div>
  );
}

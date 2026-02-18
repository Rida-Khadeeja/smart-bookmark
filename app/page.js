"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const [user, setUser] = useState(null);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      if (data.user) fetchBookmarks(data.user.id);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
        if (session?.user) fetchBookmarks(session.user.id);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const login = async () => {
    toast.success("Redirecting to Google login...");
    await supabase.auth.signInWithOAuth({ provider: "google" });
  };

  const logout = async () => {
    
    await supabase.auth.signOut();
    setBookmarks([]);
  };

  const fetchBookmarks = async (userId) => {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    setBookmarks(data || []);
  };

  const addBookmark = async () => {
    if (!title || !url) {
  toast.error("Please enter both Title and URL");
  return;
}

    const { error } = await supabase.from("bookmarks").insert([
  { user_id: user.id, title, url },
]);

if (error) {
  toast.error("Failed to add bookmark");
} else {
  toast.success("Bookmark added!");
}


    setTitle("");
    setUrl("");
    fetchBookmarks(user.id);
  };

  const deleteBookmark = async (id) => {
    const { error } = await supabase.from("bookmarks").delete().eq("id", id);

if (error) {
  toast.error("Delete failed");
} else {
  toast.success("Bookmark deleted");
}

  };

return (
  <div className="min-h-screen font-serif bg-gradient-to-br ...">
  <Toaster position="top-right" />
    {/* HEADER */}
    <header className="bg-[#fffaf3]/80 backdrop-blur border-b border-[#c9b8a3] py-16 px-6 text-center shadow-sm fade-up">
      <h1 className="text-6xl text-[#4b3222] mb-4 tracking-wide">
        📜 Smart Bookmark
      </h1>

      {user && (
        <p className="text-lg text-[#6b4b36] mb-6">
          Logged in as <b>{user.email}</b>
        </p>
      )}

      {!user && (
        <button
          onClick={login}
          className="bg-[#7a4f2b] text-white px-12 py-3 rounded-full text-lg 
          hover:bg-[#5f3c20] transition-all duration-300 hover:scale-105 active:scale-95"
        >
          Sign in with Google
        </button>
      )}

      {user && (
        <button
          onClick={logout}
          className="bg-[#b08968] text-white px-12 py-3 rounded-full text-lg 
          hover:bg-[#8b5e3c] transition-all duration-300 hover:scale-105 active:scale-95"
        >
          Logout
        </button>
      )}
    </header>

    {/* MAIN */}
    {user && (
      <main className="px-10 py-12 max-w-5xl mx-auto">

        {/* FORM */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14 fade-up">

          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-[#c9b8a3] bg-[#fffdf8] px-6 py-4 rounded-xl text-lg shadow-sm 
            focus:ring-2 focus:ring-[#b08968] transition"
          />

          <input
            placeholder="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="border border-[#c9b8a3] bg-[#fffdf8] px-6 py-4 rounded-xl text-lg shadow-sm 
            focus:ring-2 focus:ring-[#b08968] transition"
          />

          <button
            onClick={addBookmark}
            className="bg-[#6f4a2f] text-white px-6 py-4 rounded-xl text-lg 
            hover:bg-[#5a3e2b] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            ➕ Add Bookmark
          </button>

        </div>

        {/* LIST */}
        <ul className="space-y-4">
          {bookmarks.map((b) => (
            <li
              key={b.id}
              className="flex justify-between items-center bg-[#fffaf3] border border-[#d8c8b3] p-6 rounded-xl shadow-md 
              hover:shadow-xl transition-all duration-300 hover:-translate-y-1 fade-up"
            >
              <a
              href={b.url}
                target="_blank"
                className="text-[#5a3e2b] font-semibold text-xl truncate"
              >
                {b.title}
              </a>

              <button
                onClick={() => deleteBookmark(b.id)}
                className="text-red-600 hover:text-red-800 text-2xl transition hover:scale-110"
              >
                ✖
              </button>
            </li>
          ))}
        </ul>

      </main>
    )}

  </div>
);
}



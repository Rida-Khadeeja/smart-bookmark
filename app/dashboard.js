'use client'
import { useEffect, useState } from 'react'
import { supabase } from  '../../lib/supabaseClient'

export default function Dashboard() {
  const [session, setSession] = useState(null)
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [bookmarks, setBookmarks] = useState([])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => setSession(session)
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session) fetchBookmarks()
  }, [session])

  async function fetchBookmarks() {
    const { data } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })

    setBookmarks(data || [])
  }

  useEffect(() => {
    const channel = supabase
      .channel('bookmarks')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'bookmarks' },
        () => fetchBookmarks()
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  async function addBookmark(e) {
    e.preventDefault()
    await supabase.from('bookmarks').insert({
      title,
      url,
      user_id: session.user.id,
    })
    setTitle('')
    setUrl('')
  }

  async function deleteBookmark(id) {
    await supabase.from('bookmarks').delete().eq('id', id)
  }

  async function logout() {
    await supabase.auth.signOut()
  }

  if (!session) return <div className="p-10 text-center">Please login</div>

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">My Bookmarks</h1>
        <button onClick={logout} className="text-red-500">Logout</button>
      </div>

      <form onSubmit={addBookmark} className="space-y-2 mb-4">
        <input
          className="w-full p-2 border"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
        <input
          className="w-full p-2 border"
          placeholder="URL"
          value={url}
          onChange={e => setUrl(e.target.value)}
          required
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Bookmark
        </button>
      </form>

      <ul className="space-y-2">
        {bookmarks.map(b => (
          <li key={b.id} className="bg-white p-3 flex justify-between">
            <a href={b.url} target="_blank" className="text-blue-600">
              {b.title}
            </a>
            <button
              onClick={() => deleteBookmark(b.id)}
              className="text-red-500"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

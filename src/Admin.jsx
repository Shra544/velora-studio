
import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import './Admin.css'

const ADMIN_ID = import.meta.env.VITE_ADMIN_USER_ID

export default function Admin() {
  const [session, setSession] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session?.user?.id === ADMIN_ID) {
      loadEnquiries()
    } else if (session) {
      setError('This account is not authorised as the VELORA admin.')
      setEnquiries([])
    }
  }, [session])

  async function login(e) {
    e.preventDefault()
    setError('')

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      setError(error.message)
      return
    }

    if (data.user.id !== ADMIN_ID) {
      await supabase.auth.signOut()
      setError('You are not authorised to access this dashboard.')
    }
  }

  async function loadEnquiries() {
    setLoading(true)
    const { data, error } = await supabase
      .from('client_enquiries')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) setError(error.message)
    else setEnquiries(data || [])

    setLoading(false)
  }

  async function updateStatus(id, status) {
    const { error } = await supabase
      .from('client_enquiries')
      .update({ status })
      .eq('id', id)

    if (error) {
      setError(error.message)
      return
    }

    loadEnquiries()
  }

  async function logout() {
    await supabase.auth.signOut()
    setEnquiries([])
  }

  if (loading && !session) return <main className="admin-page">Loading...</main>

  if (!session) {
    return (
      <main className="admin-page">
        <form className="admin-login" onSubmit={login}>
          <p className="admin-eyebrow">VELORA STUDIO</p>
          <h1>Welcome <i>back.</i></h1>
          <p>Private administrator access</p>

          <label>Email address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit">Sign In ↗</button>
          {error && <p className="admin-error">{error}</p>}
        </form>
      </main>
    )
  }

  if (session.user.id !== ADMIN_ID) {
    return (
      <main className="admin-page">
        <p className="admin-error">
          {error || 'This account is not authorised.'}
        </p>
        <button onClick={logout}>Logout</button>
      </main>
    )
  }

  const newCount = enquiries.filter(e => (e.status || 'New') === 'New').length
  const activeCount = enquiries.filter(e => e.status === 'In Progress').length
  const completedCount = enquiries.filter(e => e.status === 'Completed').length

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">VELORA STUDIO</p>
          <h1>Client <i>Dashboard.</i></h1>
        </div>
        <button onClick={logout}>Logout ↗</button>
      </header>

      <section className="admin-stats">
        <article><span>Total Enquiries</span><strong>{enquiries.length}</strong></article>
        <article><span>New</span><strong>{newCount}</strong></article>
        <article><span>In Progress</span><strong>{activeCount}</strong></article>
        <article><span>Completed</span><strong>{completedCount}</strong></article>
      </section>

      <section className="admin-list">
        <div className="admin-list-heading">
          <h2>Client Enquiries</h2>
          <button onClick={loadEnquiries}>Refresh ↻</button>
        </div>

        {error && <p className="admin-error">{error}</p>}
        {loading && <p>Loading enquiries...</p>}
        {!loading && enquiries.length === 0 && <p>No enquiries yet.</p>}

        {enquiries.map(item => (
          <article className="enquiry-card" key={item.id}>
            <div className="enquiry-top">
              <div>
                <h3>{item.name}</h3>
                <p>{item.business} · {item.business_type}</p>
              </div>

              <select
                value={item.status || 'New'}
                onChange={e => updateStatus(item.id, e.target.value)}
              >
                <option>New</option>
                <option>Contacted</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>

            <div className="enquiry-details">
              <p><b>Website:</b> {item.website_type}</p>
              <p><b>Budget:</b> {item.budget}</p>
              <p><b>Features:</b> {Array.isArray(item.features) ? item.features.join(', ') : item.features}</p>
              <p><b>Message:</b> {item.message || 'No message'}</p>
              <p><b>Date:</b> {new Date(item.created_at).toLocaleString()}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

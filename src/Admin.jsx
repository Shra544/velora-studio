
import { useEffect, useMemo, useState } from 'react'
import { supabase } from './supabase'
import './Admin.css'

const ADMIN_ID = import.meta.env.VITE_ADMIN_USER_ID

const STATUSES = ['New', 'Contacted', 'In Progress', 'Completed']
const PAYMENT_STATUSES = ['Pending', 'Partial', 'Paid']

export default function Admin() {
  const [session, setSession] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingEnquiries, setLoadingEnquiries] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    let mounted = true

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return
      if (error) setError(error.message)
      setSession(data?.session ?? null)
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        setSession(nextSession)
        setError('')
        setNotice('')
      }
    )

    return () => {
      mounted = false
      listener.subscription.unsubscribe()
    }
  }, [])

  const isAdmin = session?.user?.id === ADMIN_ID

  async function loadEnquiries() {
    setLoadingEnquiries(true)
    setError('')
    setNotice('')

    const { data, error } = await supabase
      .from('client_enquiries')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setEnquiries(data || [])
    }

    setLoadingEnquiries(false)
  }

  useEffect(() => {
    if (isAdmin) {
      loadEnquiries()
    } else {
      setEnquiries([])
    }
  }, [isAdmin])

  async function login(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    })

    setSubmitting(false)

    if (error) {
      setError(error.message)
      return
    }

    if (data.user.id !== ADMIN_ID) {
      await supabase.auth.signOut()
      setError('This account is not authorised as the VELORA admin.')
    }
  }

  async function logout() {
    await supabase.auth.signOut()
    setEnquiries([])
    setSearch('')
    setFilter('All')
  }

  async function updateField(id, field, value) {
    setError('')
    setNotice('')

    const { error } = await supabase
      .from('client_enquiries')
      .update({ [field]: value })
      .eq('id', id)

    if (error) {
      setError(error.message)
      return
    }

    setEnquiries(current =>
      current.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    )

    setNotice(
      field === 'status'
        ? 'Enquiry status updated successfully.'
        : 'Payment status updated successfully.'
    )
  }

  const filteredEnquiries = useMemo(() => {
    const term = search.trim().toLowerCase()

    return enquiries.filter(item => {
      const matchesStatus =
        filter === 'All' || (item.status || 'New') === filter

      const searchableText = [
        item.name,
        item.phone,
        item.business,
        item.business_type,
        item.website_type,
        item.budget,
        item.features,
        item.message,
        item.payment_status
      ].join(' ').toLowerCase()

      return matchesStatus && searchableText.includes(term)
    })
  }, [enquiries, search, filter])

  function exportCSV() {
    const headers = [
      'Name',
      'Phone',
      'Business',
      'Business Type',
      'Website Type',
      'Budget',
      'Features',
      'Message',
      'Status',
      'Payment Status',
      'Date'
    ]

    const escapeCSV = value =>
      `"${String(value ?? '').replace(/"/g, '""')}"`

    const rows = filteredEnquiries.map(item => [
      item.name,
      item.phone,
      item.business,
      item.business_type,
      item.website_type,
      item.budget,
      Array.isArray(item.features)
        ? item.features.join(', ')
        : item.features,
      item.message,
      item.status || 'New',
      item.payment_status || 'Pending',
      item.created_at
        ? new Date(item.created_at).toLocaleString()
        : ''
    ])

    const csv = [headers, ...rows]
      .map(row => row.map(escapeCSV).join(','))
      .join('\r\n')

    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;'
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'velora-client-enquiries.csv'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  function getWhatsAppLink(phone, name) {
    const digits = String(phone || '').replace(/\D/g, '')

    if (!digits) return ''

    const number =
      digits.length === 10 ? `91${digits}` : digits

    const message = `Hello ${name || 'there'}, this is VELORA Studio. We received your website enquiry. Let's discuss your project!`

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
  }

  if (loading) {
    return <main className="admin-page">Loading VELORA Admin...</main>
  }

  if (!session) {
    return (
      <main className="admin-page">
        <form className="admin-login" onSubmit={login}>
          <p className="admin-eyebrow">VELORA STUDIO</p>
          <h1>Welcome <i>back.</i></h1>
          <p className="admin-subtitle">Private administrator access</p>

          <label htmlFor="admin-email">Email address</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={event => setEmail(event.target.value)}
            required
          />

          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={event => setPassword(event.target.value)}
            required
          />

          <button type="submit" disabled={submitting}>
            {submitting ? 'Signing in...' : 'Sign In ↗'}
          </button>

          {error && <p className="admin-error">{error}</p>}
        </form>
      </main>
    )
  }

  if (!isAdmin) {
    return (
      <main className="admin-page">
        <section className="admin-login">
          <p className="admin-eyebrow">VELORA STUDIO</p>
          <h1>Access <i>restricted.</i></h1>
          <p className="admin-error">
            {error || 'This account is not authorised.'}
          </p>
          <button onClick={logout}>Sign Out</button>
        </section>
      </main>
    )
  }

  const count = status =>
    enquiries.filter(item => (item.status || 'New') === status).length

  const paymentCount = status =>
    enquiries.filter(
      item => (item.payment_status || 'Pending') === status
    ).length

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">VELORA STUDIO / PRIVATE</p>
          <h1>Client <i>Dashboard.</i></h1>
          <p className="admin-subtitle">
            Manage your website project enquiries.
          </p>
        </div>

        <button className="admin-dark-button" onClick={logout}>
          Logout ↗
        </button>
      </header>

      {error && <p className="admin-error admin-alert">{error}</p>}
      {notice && <p className="admin-notice">{notice}</p>}

      <section className="admin-stats">
        <article>
          <span>Total Enquiries</span>
          <strong>{enquiries.length}</strong>
        </article>
        <article>
          <span>New</span>
          <strong>{count('New')}</strong>
        </article>
        <article>
          <span>Contacted</span>
          <strong>{count('Contacted')}</strong>
        </article>
        <article>
          <span>In Progress</span>
          <strong>{count('In Progress')}</strong>
        </article>
        <article>
          <span>Completed</span>
          <strong>{count('Completed')}</strong>
        </article>
      </section>

      <section className="admin-stats payment-stats">
        <article>
          <span>Payment Pending</span>
          <strong>{paymentCount('Pending')}</strong>
        </article>
        <article>
          <span>Partially Paid</span>
          <strong>{paymentCount('Partial')}</strong>
        </article>
        <article>
          <span>Fully Paid</span>
          <strong>{paymentCount('Paid')}</strong>
        </article>
      </section>

      <section className="admin-list">
        <div className="admin-list-heading">
          <div>
            <p className="admin-eyebrow">INBOX</p>
            <h2>Client Enquiries</h2>
          </div>

          <div className="admin-actions">
            <button
              className="admin-light-button"
              onClick={loadEnquiries}
              disabled={loadingEnquiries}
            >
              {loadingEnquiries ? 'Refreshing...' : 'Refresh ↻'}
            </button>

            <button
              className="admin-dark-button"
              onClick={exportCSV}
              disabled={filteredEnquiries.length === 0}
            >
              Export CSV ↓
            </button>
          </div>
        </div>

        <div className="admin-filters">
          <input
            type="search"
            placeholder="Search name, phone, business, budget..."
            value={search}
            onChange={event => setSearch(event.target.value)}
            aria-label="Search enquiries"
          />

          <select
            value={filter}
            onChange={event => setFilter(event.target.value)}
            aria-label="Filter enquiries by status"
          >
            <option value="All">All statuses</option>
            {STATUSES.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        <p className="admin-result-count">
          Showing {filteredEnquiries.length} of {enquiries.length} enquiries
        </p>

        {loadingEnquiries && (
          <p className="admin-empty">Loading enquiries...</p>
        )}

        {!loadingEnquiries && enquiries.length === 0 && (
          <p className="admin-empty">No enquiries yet.</p>
        )}

        {!loadingEnquiries &&
          enquiries.length > 0 &&
          filteredEnquiries.length === 0 && (
            <p className="admin-empty">
              No enquiries match your search or filter.
            </p>
          )}

        {!loadingEnquiries && filteredEnquiries.map(item => {
          const whatsappLink = getWhatsAppLink(item.phone, item.name)

          return (
            <article className="enquiry-card" key={item.id}>
              <div className="enquiry-top">
                <div>
                  <h3>{item.name || 'Unnamed client'}</h3>
                  <p>
                    {item.business || 'Business not provided'}
                    {' · '}
                    {item.business_type || 'Type not provided'}
                  </p>
                </div>

                <label className="status-control">
                  <span>Status</span>
                  <select
                    value={item.status || 'New'}
                    onChange={event =>
                      updateField(item.id, 'status', event.target.value)
                    }
                  >
                    {STATUSES.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="enquiry-details">
                <p>
                  <b>Phone:</b> {item.phone || 'Not provided'}
                </p>

                <p>
                  <b>Website:</b> {item.website_type || 'Not specified'}
                </p>

                <p>
                  <b>Budget:</b> {item.budget || 'Not specified'}
                </p>

                <p>
                  <b>Features:</b>{' '}
                  {Array.isArray(item.features)
                    ? item.features.join(', ')
                    : item.features || 'Not specified'}
                </p>

                <p><b>Message:</b> {item.message || 'No message'}</p>

                <p>
                  <b>Date:</b>{' '}
                  {item.created_at
                    ? new Date(item.created_at).toLocaleString()
                    : 'Unavailable'}
                </p>
              </div>

              {whatsappLink && (
                <a
                  className="admin-whatsapp-button"
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message on WhatsApp ↗
                </a>
              )}

              <div className="payment-control">
                <label>
                  <span>Payment Status</span>
                  <select
                    value={item.payment_status || 'Pending'}
                    onChange={event =>
                      updateField(
                        item.id,
                        'payment_status',
                        event.target.value
                      )
                    }
                  >
                    {PAYMENT_STATUSES.map(status => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </article>
          )
        })}
      </section>
    </main>
  )
}

import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const iconPaths = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></>,
  chevronLeft: <path d="m15 18-6-6 6-6" />,
  chevronRight: <path d="m9 18 6-6-6-6" />,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  chevronDown: <path d="m7 10 5 5 5-5" />,
  check: <path d="m5 12 4 4L19 6" />,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
};

function Icon({ name, size = 18, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

function Brand({ inverse = false }) {
  return (
    <div className={`brand ${inverse ? 'brand-inverse' : ''}`}>
      <span className="brand-mark"><span /><span /><span /><span /></span>
      <span>Creators.app</span>
    </div>
  );
}

function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState('phone');
  const [contact, setContact] = useState('');
  const [code, setCode] = useState('');
  const [notice, setNotice] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const isVerify = mode === 'verify';
  const isEmail = mode === 'email';
  const contactValid = isEmail
    ? /^\S+@\S+\.\S+$/.test(contact)
    : contact.replace(/\D/g, '').length >= 10;

  function submitContact(event) {
    event.preventDefault();
    setNotice('');
    setCode('');
    setMode('verify');
  }

  function verifyCode(event) {
    event.preventDefault();
    if (code.replace(/\D/g, '').length !== 6) {
      setNotice('Enter the six-digit code to continue.');
      return;
    }
    onLogin();
  }

  return (
    <main className="auth-page">
      <h1 className="auth-page-title">Lo-Fi Dummy Headline Goes Here</h1>
      <div className="auth-stage">
        <div className="auth-stage-wash" />
        <section className="auth-card" aria-label="Creator sign in">
          <div className="auth-avatar"><Icon name="users" size={24} /></div>
          <h2>{isVerify ? 'OTP Verification' : 'Welcome to Creators.app'}</h2>
          <p className="auth-subtitle">{isVerify ? `Enter the code sent to ${isEmail ? contact : `${countryCode} ${contact}`}` : 'Please sign in or sign up below'}</p>

          {!isVerify ? (
            <form className="creator-auth-form" onSubmit={submitContact}>
              <label className="creator-auth-label" htmlFor="creator-contact">
                <span>{isEmail ? 'Email address' : 'Mobile number'}</span>
                <button className="creator-auth-switch" onClick={() => { setMode(isEmail ? 'phone' : 'email'); setNotice(''); }} type="button">{isEmail ? 'Use Phone' : 'Use Email'}</button>
              </label>
              {isEmail ? (
                <input autoComplete="email" className="creator-auth-input" id="creator-contact" onChange={(event) => setContact(event.target.value)} placeholder="Enter your email" type="email" value={contact} />
              ) : (
                <div className="creator-phone-input">
                  <select aria-label="Country calling code" onChange={(event) => setCountryCode(event.target.value)} value={countryCode}>
                    <option value="+1">🇺🇸 +1</option><option value="+44">🇬🇧 +44</option><option value="+91">🇮🇳 +91</option><option value="+61">🇦🇺 +61</option>
                  </select>
                  <input autoComplete="tel-national" className="creator-auth-input" id="creator-contact" inputMode="tel" onChange={(event) => setContact(event.target.value)} placeholder="(000) 000-0000" type="tel" value={contact} />
                </div>
              )}
              {notice && <p className="auth-form-notice" role="alert">{notice}</p>}
              <button className="creator-auth-submit" disabled={!contactValid} type="submit">{isEmail ? 'Continue with Email' : 'Send Code'}</button>
            </form>
          ) : (
            <form className="creator-auth-form" onSubmit={verifyCode}>
              <label className="creator-auth-label" htmlFor="verification-code"><span>Verification code</span><button className="creator-auth-switch" onClick={() => { setMode(isEmail ? 'email' : 'phone'); setNotice(''); }} type="button">Change</button></label>
              <input autoComplete="one-time-code" className="creator-auth-input code-input" id="verification-code" inputMode="numeric" maxLength="6" onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))} placeholder="• • • • • •" value={code} />
              {notice && <p className="auth-form-notice" role="alert">{notice}</p>}
              <button className="creator-auth-submit" disabled={code.length !== 6} type="submit">Verify Code</button>
              <button className="resend-code" onClick={() => setNotice('A new verification code has been sent.')} type="button">Didn’t receive a code? <b>Resend</b></button>
            </form>
          )}
        </section>
      </div>
      <footer className="creator-auth-footer"><span>Creators.app</span><span>Thoughtful tools for creative people</span></footer>
    </main>
  );
}

function startOfWeek(date) {
  const copy = new Date(date);
  const day = (copy.getDay() + 6) % 7;
  copy.setDate(copy.getDate() - day);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function dateOffset(date, offset) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + offset);
  return copy;
}

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function parseDateKey(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function formatDay(date, options = { weekday: 'short' }) {
  return new Intl.DateTimeFormat('en', options).format(date);
}

function formatTime(hour, minute = 0) {
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(date);
}

function makeBooking(id, dateValue, hour, minute, title, client, type, color, duration = 60) {
  return { id, dateValue, hour, minute, title, client, type, color, duration };
}

function BookingDialog({ onClose, onSave, booking }) {
  const [title, setTitle] = useState(booking?.title || '');
  const [client, setClient] = useState(booking?.client || '');
  const [type, setType] = useState(booking?.type || 'Portrait session');
  const [date, setDate] = useState(booking?.dateValue || dateKey(new Date()));
  const [time, setTime] = useState(booking?.timeValue || '10:00');
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();
    if (!title.trim() || !client.trim()) {
      setError('Add a session name and a client to continue.');
      return;
    }
    onSave({ title: title.trim(), client: client.trim(), type, date, time });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section aria-labelledby="dialog-title" aria-modal="true" className="booking-dialog" role="dialog">
        <div className="dialog-heading">
          <div><span className="eyebrow">MAKE A LITTLE SPACE</span><h2 id="dialog-title">{booking ? 'Booking details' : 'New booking'}</h2></div>
          <button aria-label="Close dialog" className="icon-button" onClick={onClose} type="button"><Icon name="close" /></button>
        </div>
        <p className="dialog-intro">{booking ? 'A closer look at this session.' : 'A few details, then it’s in the calendar.'}</p>
        <form className="booking-form" onSubmit={submit}>
          <label className="field"><span>Session name</span><input className="plain-input" placeholder="e.g. Portrait session" value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
          <div className="form-grid">
            <label className="field"><span>Client name</span><input className="plain-input" placeholder="Who’s coming along?" value={client} onChange={(event) => setClient(event.target.value)} required /></label>
            <label className="field"><span>Session type</span><span className="select-wrap"><select className="plain-input" value={type} onChange={(event) => setType(event.target.value)}><option>Portrait session</option><option>Creative consult</option><option>Studio hire</option><option>Workshop</option></select><Icon name="chevronDown" size={16} /></span></label>
          </div>
          <div className="form-grid">
            <label className="field"><span>Date</span><input className="plain-input" type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></label>
            <label className="field"><span>Start time</span><input className="plain-input" type="time" value={time} onChange={(event) => setTime(event.target.value)} required /></label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="dialog-actions"><button className="button button-subtle" onClick={onClose} type="button">Cancel</button><button className="button button-primary" type="submit">{booking ? 'Save changes' : 'Add to calendar'}<Icon name="arrow" size={17} /></button></div>
        </form>
      </section>
    </div>
  );
}

function BookingCard({ booking, dayIndex, onClick }) {
  const row = Math.floor(booking.hour - 9 + booking.minute / 60) + 2;
  const rowSpan = Math.max(1, Math.ceil((booking.minute + booking.duration) / 60));
  const color = {
    rose: 'var(--rose)',
    lilac: 'var(--lilac)',
    mint: 'var(--mint)',
    gold: 'var(--gold)',
    blue: 'var(--blue)',
  }[booking.color] || 'var(--rose)';
  const style = {
    '--booking-color': color,
    gridColumn: dayIndex + 2,
    gridRow: `${row} / span ${rowSpan}`,
    top: `${booking.minute}px`,
    height: `${Math.max(48, booking.duration - 8)}px`,
  };
  return (
    <button className="booking-card" onClick={() => onClick(booking)} style={style} type="button">
      <span className="booking-card-time">{formatTime(booking.hour, booking.minute)}</span>
      <strong>{booking.title}</strong>
      <span>{booking.client}</span>
    </button>
  );
}

function AvailabilitySettings({ onNotify }) {
  const [unavailableOpen, setUnavailableOpen] = useState(false);
  const [days, setDays] = useState([
    { name: 'Monday', enabled: true, start: '09:00', end: '17:00' },
    { name: 'Tuesday', enabled: true, start: '09:00', end: '17:00' },
    { name: 'Wednesday', enabled: true, start: '09:00', end: '17:00' },
    { name: 'Thursday', enabled: true, start: '09:00', end: '17:00' },
    { name: 'Friday', enabled: true, start: '09:00', end: '16:00' },
    { name: 'Saturday', enabled: false, start: '10:00', end: '14:00' },
    { name: 'Sunday', enabled: false, start: '10:00', end: '14:00' },
  ]);
  const [startDate, setStartDate] = useState(dateKey(new Date()));
  const [endDate, setEndDate] = useState(dateKey(new Date()));

  function updateDay(index, patch) {
    setDays((current) => current.map((day, dayIndex) => dayIndex === index ? { ...day, ...patch } : day));
  }

  return (
    <>
      <section className="availability-layout">
        <div className="availability-main">
          <div className="availability-section-heading">
            <div><h2>Weekly hours</h2><p>Set the hours you’re available for bookings.</p></div>
            <button className="small-action" onClick={() => onNotify('Hours added to your availability.')} type="button"><Icon name="plus" size={14} /> Add hours</button>
          </div>
          <div className="availability-days">
            {days.map((day, index) => (
              <div className={`availability-day ${day.enabled ? '' : 'availability-day-off'}`} key={day.name}>
                <label className="availability-day-name"><input checked={day.enabled} onChange={(event) => updateDay(index, { enabled: event.target.checked })} type="checkbox" /><span>{day.name}</span></label>
                {day.enabled ? (
                  <div className="hours-range"><input aria-label={`${day.name} start time`} onChange={(event) => updateDay(index, { start: event.target.value })} type="time" value={day.start} /><span>to</span><input aria-label={`${day.name} end time`} onChange={(event) => updateDay(index, { end: event.target.value })} type="time" value={day.end} /><button aria-label={`Add hours on ${day.name}`} className="add-hours-button" onClick={() => onNotify(`A second time range is ready for ${day.name}.`)} type="button"><Icon name="plus" size={14} /></button></div>
                ) : <span className="day-unavailable">Unavailable</span>}
              </div>
            ))}
          </div>
          <button className="unavailable-days-button" onClick={() => setUnavailableOpen(true)} type="button"><Icon name="calendar" size={15} /> Add unavailable days</button>
        </div>
        <aside className="availability-side">
          <section className="availability-side-card">
            <h3>Available slots</h3><p>Choose how clients can book time with you.</p>
            <label className="settings-field"><span>Appointment duration</span><select defaultValue="60"><option value="30">30 minutes</option><option value="45">45 minutes</option><option value="60">60 minutes</option><option value="90">90 minutes</option></select></label>
            <label className="settings-field"><span>Start times every</span><select defaultValue="30"><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="60">60 minutes</option></select></label>
          </section>
          <section className="availability-side-card">
            <h3>Booking rules</h3><p>A few helpful boundaries for your time.</p>
            <label className="settings-field"><span>Minimum notice</span><select defaultValue="24"><option value="0">No minimum</option><option value="24">24 hours</option><option value="48">48 hours</option></select></label>
            <label className="settings-field"><span>Buffer between sessions</span><select defaultValue="15"><option value="0">No buffer</option><option value="15">15 minutes</option><option value="30">30 minutes</option></select></label>
          </section>
        </aside>
      </section>
      {unavailableOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setUnavailableOpen(false); }}>
          <section aria-labelledby="unavailable-title" aria-modal="true" className="unavailable-dialog" role="dialog">
            <div className="dialog-heading"><div><span className="eyebrow">YOUR TIME, YOURS</span><h2 id="unavailable-title">Add unavailable days</h2></div><button aria-label="Close dialog" className="icon-button" onClick={() => setUnavailableOpen(false)} type="button"><Icon name="close" /></button></div>
            <p className="dialog-intro">Block dates when you’re away or taking a little time off.</p>
            <div className="form-grid">
              <label className="field"><span>From</span><input className="plain-input" onChange={(event) => setStartDate(event.target.value)} type="date" value={startDate} /></label>
              <label className="field"><span>Until</span><input className="plain-input" onChange={(event) => setEndDate(event.target.value)} type="date" value={endDate} min={startDate} /></label>
            </div>
            <div className="dialog-actions"><button className="button button-subtle" onClick={() => setUnavailableOpen(false)} type="button">Cancel</button><button className="button button-primary" onClick={() => { setUnavailableOpen(false); onNotify('Unavailable days have been saved.'); }} type="button">Save dates</button></div>
          </section>
        </div>
      )}
    </>
  );
}

function BookingApp({ onLogout }) {
  const today = useMemo(() => startOfWeek(new Date()), []);
  const [weekOffset, setWeekOffset] = useState(0);
  const [activeNav, setActiveNav] = useState('Bookings');
  const [view, setView] = useState('calendar');
  const [filter, setFilter] = useState('All bookings');
  const [query, setQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [toast, setToast] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [bookings, setBookings] = useState(() => [
    makeBooking('b1', dateKey(dateOffset(today, 0)), 10, 30, 'Portrait session', 'Mia Chen', 'Portrait session', 'rose', 60),
    makeBooking('b2', dateKey(dateOffset(today, 1)), 11, 0, 'Creative consult', 'Jordan Lee', 'Creative consult', 'lilac', 45),
    makeBooking('b3', dateKey(dateOffset(today, 2)), 14, 0, 'Studio hire', 'Sam Rivera', 'Studio hire', 'mint', 90),
    makeBooking('b4', dateKey(dateOffset(today, 3)), 9, 30, 'Brand portraits', 'Taylor Reed', 'Portrait session', 'gold', 60),
    makeBooking('b5', dateKey(dateOffset(today, 4)), 15, 0, 'Portfolio review', 'Avery Brooks', 'Creative consult', 'blue', 60),
  ]);
  const weekStart = dateOffset(today, weekOffset * 7);
  const weekDays = Array.from({ length: 7 }, (_, index) => dateOffset(weekStart, index));
  const visibleBookings = bookings.filter((booking) => {
    const matchesText = `${booking.title} ${booking.client} ${booking.type}`.toLowerCase().includes(query.toLowerCase());
    const bookingDate = parseDateKey(booking.dateValue);
    const dayInWeek = Math.floor((bookingDate - weekStart) / 86400000);
    return matchesText && dayInWeek >= 0 && dayInWeek < 7 && (filter === 'All bookings' || booking.color === filter.toLowerCase());
  });
  const monthLabel = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(weekStart);

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(''), 3000);
  }

  function saveBooking(values) {
    const chosenDate = parseDateKey(values.date);
    const [hour, minute] = values.time.split(':').map(Number);
    setWeekOffset(Math.round((startOfWeek(chosenDate) - today) / 604800000));
    const next = makeBooking(
      selectedBooking?.id || `b${Date.now()}`,
      dateKey(chosenDate),
      hour,
      minute,
      values.title,
      values.client,
      values.type,
      selectedBooking?.color || 'rose',
      selectedBooking?.duration || 60,
    );
    setBookings((current) => selectedBooking
      ? current.map((booking) => booking.id === selectedBooking.id ? next : booking)
      : [...current, next]);
    setDialogOpen(false);
    setSelectedBooking(null);
    notify(selectedBooking ? 'Your booking has been updated.' : 'Your booking has been added.');
  }

  function beginEdit(booking) {
    setSelectedBooking({
      ...booking,
      timeValue: `${String(booking.hour).padStart(2, '0')}:${String(booking.minute).padStart(2, '0')}`,
    });
    setDialogOpen(true);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-top"><Brand inverse /><button aria-label="Collapse navigation" className="collapse-button" type="button"><span /><span /></button></div>
        <div className="workspace-switch"><span className="workspace-avatar">S</span><span><b>Studio North</b><small>Creator workspace</small></span><Icon name="chevronDown" size={15} /></div>
        <span className="nav-section-label">WORKSPACE</span>
        <nav className="primary-nav" aria-label="Main navigation">
          <button className={`nav-link ${activeNav === 'Overview' ? 'nav-link-active' : ''}`} onClick={() => { setActiveNav('Overview'); setView('calendar'); }} type="button"><Icon name="grid" /><span>Overview</span></button>
          <button className={`nav-link ${activeNav === 'Bookings' ? 'nav-link-active' : ''}`} onClick={() => { setActiveNav('Bookings'); setView('calendar'); }} type="button"><Icon name="calendar" /><span>Bookings</span><span className="nav-count">{bookings.length}</span></button>
          <button className={`nav-link ${activeNav === 'Availability' ? 'nav-link-active' : ''}`} onClick={() => setActiveNav('Availability')} type="button"><Icon name="clock" /><span>Availability</span></button>
          <button className="nav-link" onClick={() => notify('Your client list is coming together.')} type="button"><Icon name="users" /><span>Clients</span></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip"><span className="tip-icon"><Icon name="spark" size={17} /></span><b>A little note</b><p>Leave some room between sessions. Your best ideas need a breather.</p><span className="tip-progress"><i /></span><small>1 of 3 studio notes</small></div>
          <button className="sidebar-account" onClick={onLogout} type="button"><span className="profile-avatar">A</span><span><b>Alex Morgan</b><small>Studio owner</small></span><Icon name="logout" size={17} /></button>
        </div>
      </aside>

      <main className="dashboard">
        <header className="topbar">
          <div className="breadcrumb"><span>Studio North</span><Icon name="chevronRight" size={14} /><b>Bookings</b></div>
          <div className="topbar-actions">
            <label className="search-box"><Icon name="search" size={17} /><input aria-label="Search bookings" placeholder="Search anything..." value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>⌘ K</kbd></label>
            <button className="help-button" onClick={() => notify('Need a hand? Write to hello@studio.example')} type="button">Help <span>↗</span></button>
            <div className="profile-menu-wrap">
              <button aria-label="Open account menu" aria-expanded={profileOpen} className="top-profile" onClick={() => setProfileOpen(!profileOpen)} type="button"><span className="profile-avatar">A</span><Icon name="chevronDown" size={14} /></button>
              {profileOpen && <div className="profile-menu"><b>Alex Morgan</b><span>alex@studionorth.co</span><button onClick={onLogout} type="button"><Icon name="logout" size={15} /> Sign out</button></div>}
            </div>
          </div>
        </header>

        <section className="page-content">
          <div className="page-title-row">
            <div><span className="eyebrow">CREATOR WORKSPACE</span><h1>{activeNav === 'Availability' ? 'Availability' : activeNav}</h1><p>{activeNav === 'Availability' ? 'Choose the hours you’d like to make available.' : 'Keep track of every session, all in one place.'}</p></div>
            <button className="button button-primary new-booking" onClick={() => {
              if (activeNav === 'Availability') {
                notify('Your availability has been saved.');
                return;
              }
              setSelectedBooking(null);
              setDialogOpen(true);
            }} type="button"><Icon name={activeNav === 'Availability' ? 'check' : 'plus'} size={18} /> {activeNav === 'Availability' ? 'Save availability' : 'New booking'}</button>
          </div>

          <div className="summary-row">
            <article className="summary-card"><span className="summary-icon summary-rose"><Icon name="calendar" size={17} /></span><span className="summary-label">THIS WEEK</span><strong>{visibleBookings.length.toString().padStart(2, '0')}<small> sessions</small></strong><span className="summary-foot"><i className="summary-live" /> A little space to do your best work</span></article>
            <article className="summary-card"><span className="summary-icon summary-lilac"><Icon name="clock" size={17} /></span><span className="summary-label">TIME BOOKED</span><strong>{visibleBookings.reduce((total, booking) => total + booking.duration, 0) / 60}<small> hours</small></strong><span className="summary-foot">Across your studio this week</span></article>
            <article className="summary-card summary-card-wide"><div className="weekly-art"><span /><span /><span /><span /><span /><span /><span /></div><div><span className="summary-label">A MOMENT TO PAUSE</span><strong>Make space between the sessions.</strong><span className="summary-foot">Your calendar has room to breathe.</span></div><span className="weekly-spark"><Icon name="spark" size={19} /></span></article>
          </div>

          {activeNav === 'Availability' ? <AvailabilitySettings onNotify={notify} /> : <section className="calendar-panel">
            <div className="calendar-toolbar">
              <div className="calendar-title"><div><h2>Your calendar</h2><p>Every good thing, in its own time.</p></div><div className="date-nav"><button aria-label="Previous week" className="icon-button" onClick={() => setWeekOffset(weekOffset - 1)} type="button"><Icon name="chevronLeft" /></button><strong>{monthLabel}</strong><button aria-label="Next week" className="icon-button" onClick={() => setWeekOffset(weekOffset + 1)} type="button"><Icon name="chevronRight" /></button><button className="today-button" onClick={() => setWeekOffset(0)} type="button">Today</button></div></div>
              <div className="calendar-controls">
                <label className="filter-select"><select aria-label="Filter bookings" value={filter} onChange={(event) => setFilter(event.target.value)}><option>All bookings</option><option value="rose">Portrait sessions</option><option value="lilac">Creative consults</option><option value="mint">Studio hire</option></select><Icon name="chevronDown" size={14} /></label>
                <div className="view-switch" role="group" aria-label="Calendar view">
                  <button aria-pressed={view === 'calendar'} className={view === 'calendar' ? 'view-active' : ''} onClick={() => setView('calendar')} type="button"><Icon name="calendar" size={15} /> Week</button>
                  <button aria-pressed={view === 'list'} className={view === 'list' ? 'view-active' : ''} onClick={() => setView('list')} type="button"><Icon name="grid" size={15} /> List</button>
                </div>
              </div>
            </div>

            {view === 'calendar' ? (
              <div className="calendar-scroll">
                <div className="week-grid">
                  <div className="week-corner"><span>GMT+5:30</span></div>
                  {weekDays.map((date, index) => <div className={`day-heading ${dateKey(date) === dateKey(new Date()) ? 'day-today' : ''}`} key={date.toISOString()}><span>{formatDay(date)}</span><b>{date.getDate()}</b></div>)}
                  {Array.from({ length: 10 }, (_, index) => (
                    <div className="time-label" key={`time-${index}`} style={{ gridRow: index + 2 }}><span>{formatTime(index + 9)}</span></div>
                  ))}
                  {weekDays.map((date, index) => <div className={`day-column ${dateKey(date) === dateKey(new Date()) ? 'day-column-today' : ''}`} key={`column-${date.toISOString()}`} style={{ gridColumn: index + 2, gridRow: '2 / 12' }} />)}
                  {visibleBookings.filter((booking) => booking.hour >= 9 && booking.hour < 19).map((booking) => <BookingCard booking={booking} dayIndex={(parseDateKey(booking.dateValue).getDay() + 6) % 7} key={booking.id} onClick={(item) => setSelectedBooking(item)} />)}
                  {visibleBookings.length === 0 && <div className="empty-calendar"><span className="empty-icon"><Icon name="calendar" size={21} /></span><b>No bookings just yet</b><span>Try a different search, or make a little space.</span><button className="text-button" onClick={() => setDialogOpen(true)} type="button">Add your first booking <Icon name="arrow" size={14} /></button></div>}
                </div>
              </div>
            ) : (
              <div className="booking-list">
                {visibleBookings.length ? visibleBookings.map((booking) => (
                  <button className="booking-list-row" key={booking.id} onClick={() => setSelectedBooking(booking)} type="button">
                    <span className={`list-date list-date-${booking.color}`}><b>{parseDateKey(booking.dateValue).getDate()}</b><small>{formatDay(parseDateKey(booking.dateValue), { month: 'short' })}</small></span>
                    <span className={`list-color list-color-${booking.color}`} />
                    <span className="list-info"><b>{booking.title}</b><small>{booking.client} · {booking.type}</small></span>
                    <span className="list-time">{formatTime(booking.hour, booking.minute)} <Icon name="chevronRight" size={16} /></span>
                  </button>
                )) : <div className="empty-list"><b>No bookings found</b><span>Try another search or add a new session.</span></div>}
              </div>
            )}
            <footer className="calendar-foot"><span><i className="legend-dot legend-rose" /> Portrait <i className="legend-dot legend-lilac" /> Consult <i className="legend-dot legend-mint" /> Studio</span><span>Showing {visibleBookings.length} of {bookings.length} sessions <Icon name="more" size={17} /></span></footer>
          </section>}
        </section>
      </main>

      {selectedBooking && !dialogOpen && (
        <div className="detail-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedBooking(null); }}>
          <aside aria-labelledby="detail-title" aria-modal="true" className="booking-detail" role="dialog">
            <div className="detail-top"><span className="eyebrow">A LITTLE TIME TOGETHER</span><button aria-label="Close details" className="icon-button" onClick={() => setSelectedBooking(null)} type="button"><Icon name="close" /></button></div>
            <span className={`detail-color detail-color-${selectedBooking.color}`}><Icon name="calendar" size={20} /></span>
            <h2 id="detail-title">{selectedBooking.title}</h2><p className="detail-subtitle">A good session, on the calendar.</p>
            <div className="detail-info"><span><Icon name="users" size={17} />Client</span><b>{selectedBooking.client}</b></div>
            <div className="detail-info"><span><Icon name="clock" size={17} />Time</span><b>{formatTime(selectedBooking.hour, selectedBooking.minute)} · {selectedBooking.duration} min</b></div>
            <div className="detail-info"><span><Icon name="calendar" size={17} />Date</span><b>{formatDay(parseDateKey(selectedBooking.dateValue), { weekday: 'long', month: 'long', day: 'numeric' })}</b></div>
            <div className="detail-actions"><button className="button button-subtle" onClick={() => { setSelectedBooking(null); notify('Booking cancelled.'); setBookings((current) => current.filter((item) => item.id !== selectedBooking.id)); }} type="button">Cancel booking</button><button className="button button-primary" onClick={() => beginEdit(selectedBooking)} type="button">Edit details <Icon name="arrow" size={16} /></button></div>
          </aside>
        </div>
      )}
      {dialogOpen && <BookingDialog booking={selectedBooking} onClose={() => { setDialogOpen(false); setSelectedBooking(null); }} onSave={saveBooking} />}
      {toast && <div className="toast" role="status"><span><Icon name="check" size={15} /></span>{toast}</div>}
    </div>
  );
}

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  return authenticated ? <BookingApp onLogout={() => setAuthenticated(false)} /> : <AuthScreen onLogin={() => setAuthenticated(true)} />;
}

createRoot(document.getElementById('root')).render(<App />);

import { useMemo, useState } from "react";

const initialDonors = [
  { name: "Olivia Rhye", initials: "OR", group: "O+", location: "Brooklyn, NY", donated: "Jun 12, 2025", status: "Available", color: "lavender" },
  { name: "Phoenix Baker", initials: "PB", group: "A+", location: "Manhattan, NY", donated: "Jun 08, 2025", status: "Available", color: "peach" },
  { name: "Lana Steiner", initials: "LS", group: "B−", location: "Queens, NY", donated: "May 27, 2025", status: "On cooldown", color: "mint" },
  { name: "Demi Wilkinson", initials: "DW", group: "AB+", location: "Brooklyn, NY", donated: "May 21, 2025", status: "Available", color: "sky" },
  { name: "Candice Wu", initials: "CW", group: "O−", location: "Bronx, NY", donated: "May 14, 2025", status: "Available", color: "rose" },
];

const initialRequests = [
  { patient: "Amelia Parker", hospital: "Mount Sinai Hospital", group: "O+", units: 2, urgency: "Critical", time: "12 min ago", status: "Matching" },
  { patient: "Ethan Brooks", hospital: "NYU Langone Health", group: "AB−", units: 1, urgency: "Urgent", time: "38 min ago", status: "Awaiting donor" },
  { patient: "Sophia Bennett", hospital: "NewYork-Presbyterian", group: "A+", units: 3, urgency: "Standard", time: "1 hr ago", status: "Matched" },
  { patient: "Noah Williams", hospital: "Mount Sinai Brooklyn", group: "B−", units: 2, urgency: "Urgent", time: "2 hrs ago", status: "Matching" },
  { patient: "Ava Martinez", hospital: "Lenox Hill Hospital", group: "O−", units: 1, urgency: "Standard", time: "3 hrs ago", status: "Awaiting donor" },
];

const inventory = [
  { group: "O+", units: 48, target: 60, status: "Healthy", color: "red" },
  { group: "O−", units: 9, target: 30, status: "Critical", color: "salmon" },
  { group: "A+", units: 32, target: 45, status: "Healthy", color: "gold" },
  { group: "A−", units: 11, target: 24, status: "Low", color: "green" },
  { group: "B+", units: 21, target: 32, status: "Low", color: "purple" },
  { group: "B−", units: 8, target: 20, status: "Critical", color: "blue" },
  { group: "AB+", units: 15, target: 24, status: "Low", color: "orange" },
  { group: "AB−", units: 6, target: 16, status: "Critical", color: "pink" },
];

const donationHistory = [
  { donor: "Olivia Rhye", initials: "OR", group: "O+", date: "Jun 12, 2025", center: "Metro General", units: 1, outcome: "Completed", color: "lavender" },
  { donor: "Phoenix Baker", initials: "PB", group: "A+", date: "Jun 08, 2025", center: "Metro General", units: 1, outcome: "Completed", color: "peach" },
  { donor: "Marcus Chen", initials: "MC", group: "O−", date: "Jun 06, 2025", center: "Downtown Mobile Drive", units: 1, outcome: "Completed", color: "mint" },
  { donor: "Demi Wilkinson", initials: "DW", group: "AB+", date: "Jun 04, 2025", center: "Metro General", units: 1, outcome: "Completed", color: "sky" },
  { donor: "Candice Wu", initials: "CW", group: "O−", date: "May 29, 2025", center: "Northside Clinic", units: 1, outcome: "Completed", color: "rose" },
  { donor: "Lana Steiner", initials: "LS", group: "B−", date: "May 27, 2025", center: "Metro General", units: 1, outcome: "Deferred", color: "mint" },
];

const inventoryMovements = [
  { title: "Donation received", detail: "O+ · 4 units · Metro General", time: "Today, 10:42 AM", kind: "in" },
  { title: "Request fulfilled", detail: "O− · 2 units · Mount Sinai Hospital", time: "Today, 9:18 AM", kind: "out" },
  { title: "Donation received", detail: "A+ · 3 units · Downtown Mobile Drive", time: "Yesterday, 4:35 PM", kind: "in" },
];

const navItems = [
  { label: "Overview", icon: "grid" },
  { label: "Donors", icon: "users", count: "248" },
  { label: "Requests", icon: "heart", count: "12" },
  { label: "Blood inventory", icon: "drop" },
  { label: "Donation history", icon: "clock" },
];

const pageCopy = {
  Overview: ["Good morning, Jordan", "Here's what's happening across your blood donation network today.", "YOUR COMMUNITY IS MAKING A DIFFERENCE"],
  Donors: ["Donor directory", "Find, review, and connect with donors in your community.", "248 REGISTERED DONORS"],
  Requests: ["Blood requests", "Track patient needs and coordinate the right donor match.", "12 ACTIVE REQUESTS"],
  "Blood inventory": ["Blood inventory", "Monitor supply levels and keep every blood type ready when needed.", "LIVE NETWORK STOCK"],
  "Donation history": ["Donation history", "A record of every contribution made across your network.", "COMMUNITY IMPACT"],
  Settings: ["Workspace settings", "Manage your blood center details and notification preferences.", "YOUR ORGANIZATION"],
};

const icons = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
  drop: <path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1.1l-.3 1.9h-2.8l-.3-1.9a8 8 0 0 1-1.8-1.1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1.1l.3-1.9h2.8l.3 1.9a8 8 0 0 1 1.8 1.1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 2Z" transform="translate(-1 -1)" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
  alert: <><path d="M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.6L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4m0 4h.01" /></>,
};

function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

function StatCard({ label, value, note, icon, tone = "people" }) {
  return <article className="stat-card"><div className="stat-top"><span className="stat-label">{label}</span><span className={`stat-icon stat-${tone}`}><Icon name={icon} size={18} /></span></div><div className="stat-value">{value}</div><div className="stat-foot">{note}</div></article>;
}

function PanelHeading({ title, subtitle, action }) {
  return <div className="panel-heading"><div><h2>{title}</h2><p>{subtitle}</p></div>{action}</div>;
}

function RequestTable({ requests, onUpdate }) {
  return <div className="request-table-wrap"><table className="request-table"><thead><tr><th>PATIENT / HOSPITAL</th><th>BLOOD TYPE</th><th>UNITS</th><th>URGENCY</th><th>REQUESTED</th><th>STATUS</th><th /></tr></thead><tbody>
    {requests.map((request, index) => <tr key={`${request.patient}-${index}`}><td><div className="patient-cell"><span className={`patient-avatar patient-${index % 3}`}>{request.patient.split(" ").map((word) => word[0]).join("")}</span><span><strong>{request.patient}</strong><small>{request.hospital}</small></span></div></td><td><span className="blood-type-pill">{request.group}</span></td><td>{request.units} {request.units === 1 ? "unit" : "units"}</td><td><span className={`urgency ${request.urgency.toLowerCase()}`}><i />{request.urgency}</span></td><td className="time-cell">{request.time}</td><td><span className={`request-status ${request.status.toLowerCase().replaceAll(" ", "-")}`}>{request.status}</span></td><td><button className="icon-button row-action" aria-label={`Update ${request.patient} request`} onClick={() => onUpdate(request.patient)}><Icon name={request.status === "Matched" ? "check" : "more"} size={18} /></button></td></tr>)}
    {!requests.length && <tr><td className="empty-state" colSpan="7">No requests match these filters.</td></tr>}
  </tbody></table></div>;
}

function DonorTable({ donors, onDonorAction }) {
  return <div className="donor-table-wrap"><table className="donor-table"><thead><tr><th>DONOR</th><th>BLOOD TYPE</th><th>LOCATION</th><th>LAST DONATION</th><th>AVAILABILITY</th><th /></tr></thead><tbody>
    {donors.length ? donors.map((donor) => <tr key={`${donor.name}-${donor.group}`}><td><div className="donor-name-cell"><span className={`donor-avatar ${donor.color}`}>{donor.initials}</span><strong>{donor.name}</strong></div></td><td><span className="blood-type-pill">{donor.group}</span></td><td><span className="location-cell"><Icon name="pin" size={14} />{donor.location}</span></td><td className="time-cell">{donor.donated}</td><td><span className={`availability ${donor.status === "Available" ? "available" : "cooldown"}`}><i />{donor.status}</span></td><td><button className="icon-button row-action" aria-label={`More options for ${donor.name}`} onClick={() => onDonorAction(donor.name)}><Icon name="more" size={18} /></button></td></tr>) : <tr><td className="empty-state" colSpan="6">No donors match your search. Try another name or blood type.</td></tr>}
  </tbody></table></div>;
}

function HistoryTable({ rows }) {
  return <div className="donor-table-wrap"><table className="donor-table history-table"><thead><tr><th>DONOR</th><th>BLOOD TYPE</th><th>DONATION DATE</th><th>DONATION CENTER</th><th>UNITS</th><th>OUTCOME</th></tr></thead><tbody>
    {rows.map((entry) => <tr key={`${entry.donor}-${entry.date}`}><td><div className="donor-name-cell"><span className={`donor-avatar ${entry.color}`}>{entry.initials}</span><strong>{entry.donor}</strong></div></td><td><span className="blood-type-pill">{entry.group}</span></td><td className="time-cell">{entry.date}</td><td>{entry.center}</td><td>{entry.units} unit</td><td><span className={`request-status ${entry.outcome === "Completed" ? "matched" : "awaiting-donor"}`}>{entry.outcome}</span></td></tr>)}
  </tbody></table></div>;
}

function App() {
  const [activeNav, setActiveNav] = useState("Overview");
  const [centerName, setCenterName] = useState("Metro General");
  const [donors, setDonors] = useState(initialDonors);
  const [requests, setRequests] = useState(initialRequests);
  const [groupFilter, setGroupFilter] = useState("All blood types");
  const [search, setSearch] = useState("");
  const [requestFilter, setRequestFilter] = useState("All requests");
  const [showDonorModal, setShowDonorModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [toast, setToast] = useState("");
  const [historyPeriod, setHistoryPeriod] = useState("All time");
  const [settings, setSettings] = useState({ urgent: true, weekly: true, matched: false });

  const filteredDonors = useMemo(() => donors.filter((donor) => {
    const matchesGroup = groupFilter === "All blood types" || donor.group === groupFilter;
    const matchesSearch = `${donor.name} ${donor.location} ${donor.group}`.toLowerCase().includes(search.toLowerCase());
    return matchesGroup && matchesSearch;
  }), [donors, groupFilter, search]);
  const filteredRequests = useMemo(() => requestFilter === "All requests" ? requests : requests.filter((request) => request.urgency === requestFilter), [requests, requestFilter]);
  const filteredHistory = useMemo(() => historyPeriod === "All time" ? donationHistory : donationHistory.filter((entry) => entry.date.startsWith(historyPeriod)), [historyPeriod]);
  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };
  const handleNavigation = (label) => setActiveNav(label);
  const updateRequest = (patient) => {
    setRequests((current) => current.map((request) => request.patient === patient ? { ...request, status: request.status === "Matched" ? "Awaiting donor" : "Matched" } : request));
    notify("Request status updated");
  };
  const addDonor = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name").trim();
    const group = data.get("group");
    const location = data.get("location").trim();
    const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    setDonors((current) => [{ name, initials, group, location, donated: "New donor", status: "Available", color: "rose" }, ...current]);
    setShowDonorModal(false);
    setSearch("");
    setGroupFilter("All blood types");
    notify(`${name} added to your donor network`);
  };
  const addRequest = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const patient = data.get("patient").trim();
    setRequests((current) => [{ patient, hospital: data.get("hospital").trim(), group: data.get("group"), units: Number(data.get("units")), urgency: data.get("urgency"), time: "Just now", status: "Awaiting donor" }, ...current]);
    setShowRequestModal(false);
    setRequestFilter("All requests");
    notify(`Blood request for ${patient} created`);
  };

  const [title, subtitle, eyebrow] = pageCopy[activeNav] ?? pageCopy.Overview;
  const action = activeNav === "Requests"
    ? <button className="primary-button" onClick={() => setShowRequestModal(true)}><Icon name="plus" size={18} /> New request</button>
    : activeNav === "Settings" ? null
      : <button className="primary-button" onClick={() => setShowDonorModal(true)}><Icon name="plus" size={18} /> Add new donor</button>;

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#" onClick={(event) => { event.preventDefault(); handleNavigation("Overview"); }}><span className="brand-mark"><Icon name="drop" size={23} /></span><span className="brand-name">blood<span>connect</span></span></a>
      <div className="workspace-label">WORKSPACE</div>
      <div className="workspace-switch"><span className="hospital-mark">M</span><span className="workspace-copy"><strong>{centerName}</strong><small>Blood center</small></span><span className="switch-arrows">⌃<br />⌄</span></div>
      <nav className="main-nav" aria-label="Main navigation"><div className="nav-section-label">MENU</div>{navItems.map((item) => <button key={item.label} className={`nav-item ${activeNav === item.label ? "active" : ""}`} onClick={() => handleNavigation(item.label)}><Icon name={item.icon} size={19} /><span>{item.label}</span>{item.count && <span className={`nav-count ${item.label === "Requests" ? "count-red" : ""}`}>{item.count}</span>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><Icon name="heart" size={17} /></div><strong>Every drop counts.</strong><p>Your network has helped save 84 lives this month.</p><button onClick={() => handleNavigation("Overview")}>See your impact <Icon name="arrow" size={14} /></button></div>
        <button className={`nav-item settings-link ${activeNav === "Settings" ? "active" : ""}`} onClick={() => handleNavigation("Settings")}><Icon name="settings" size={19} /><span>Settings</span></button>
        <div className="profile"><div className="profile-avatar">JD</div><div className="profile-copy"><strong>Jordan Davis</strong><small>Administrator</small></div><button aria-label="Profile options" className="icon-button profile-more" onClick={() => notify("Profile options") }><Icon name="more" size={19} /></button></div>
      </div>
    </aside>

    <main className="main-content">
      <header className="topbar"><div className="breadcrumbs"><span>Workspace</span><Icon name="chevron" size={15} /><strong>{activeNav}</strong></div><div className="topbar-actions"><div className="date-chip"><Icon name="calendar" size={15} /><span>Monday, June 16, 2025</span></div><button className="icon-button notification-button" aria-label="Notifications" onClick={() => notify("You're all caught up")}><Icon name="bell" size={19} /><i /></button><div className="top-avatar">JD</div></div></header>
      <div className="page-content">
        <section className="welcome-row"><div><div className="eyebrow"><span className="live-dot" /> {eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>{action}</section>

        {activeNav === "Overview" && <Overview donors={filteredDonors} requests={requests} updateRequest={updateRequest} setActiveNav={setActiveNav} notify={notify} setShowDonorModal={setShowDonorModal} setSearch={setSearch} setGroupFilter={setGroupFilter} />}

        {activeNav === "Donors" && <DonorsPage donors={filteredDonors} search={search} setSearch={setSearch} groupFilter={groupFilter} setGroupFilter={setGroupFilter} notify={notify} />}

        {activeNav === "Requests" && <RequestsPage requests={filteredRequests} allRequests={requests} requestFilter={requestFilter} setRequestFilter={setRequestFilter} updateRequest={updateRequest} />}

        {activeNav === "Blood inventory" && <InventoryPage notify={notify} />}

        {activeNav === "Donation history" && <HistoryPage rows={filteredHistory} period={historyPeriod} setPeriod={setHistoryPeriod} notify={notify} />}

        {activeNav === "Settings" && <SettingsPage centerName={centerName} setCenterName={setCenterName} settings={settings} setSettings={setSettings} notify={notify} />}

        <footer className="footer-note"><span>Made with care for every life in need.</span><span>BloodConnect <i>·</i> Helping communities save lives</span></footer>
      </div>
    </main>

    {showDonorModal && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowDonorModal(false); }}><form className="donor-modal" onSubmit={addDonor}><div className="modal-title-row"><div><span className="modal-icon"><Icon name="drop" size={20} /></span><h2>Add a new donor</h2></div><button type="button" className="icon-button" aria-label="Close dialog" onClick={() => setShowDonorModal(false)}><Icon name="close" size={20} /></button></div><p className="modal-description">Grow your community and help connect more donors with people in need.</p><label className="form-label">Full name<input name="name" required placeholder="e.g. Taylor Morgan" autoFocus /></label><label className="form-label">Blood type<select name="group" defaultValue="O+" required>{["O+", "O−", "A+", "A−", "B+", "B−", "AB+", "AB−"].map((group) => <option key={group}>{group}</option>)}</select></label><label className="form-label">City or neighborhood<input name="location" required placeholder="e.g. Brooklyn, NY" /></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowDonorModal(false)}>Cancel</button><button type="submit" className="primary-button"><Icon name="plus" size={17} /> Add donor</button></div></form></div>}
    {showRequestModal && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowRequestModal(false); }}><form className="donor-modal" onSubmit={addRequest}><div className="modal-title-row"><div><span className="modal-icon"><Icon name="heart" size={20} /></span><h2>Create a blood request</h2></div><button type="button" className="icon-button" aria-label="Close dialog" onClick={() => setShowRequestModal(false)}><Icon name="close" size={20} /></button></div><p className="modal-description">Add a patient request to the network and start finding a matching donor.</p><label className="form-label">Patient name<input name="patient" required placeholder="e.g. Taylor Morgan" autoFocus /></label><label className="form-label">Hospital<input name="hospital" required placeholder="Hospital or care center" /></label><div className="form-row"><label className="form-label">Blood type<select name="group" defaultValue="O+" required>{["O+", "O−", "A+", "A−", "B+", "B−", "AB+", "AB−"].map((group) => <option key={group}>{group}</option>)}</select></label><label className="form-label">Units needed<input name="units" type="number" min="1" max="20" defaultValue="1" required /></label></div><label className="form-label">Urgency<select name="urgency" defaultValue="Urgent"><option>Critical</option><option>Urgent</option><option>Standard</option></select></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowRequestModal(false)}>Cancel</button><button type="submit" className="primary-button"><Icon name="plus" size={17} /> Create request</button></div></form></div>}
    {toast && <div className="toast"><span className="toast-check"><Icon name="check" size={15} /></span>{toast}</div>}
  </div>;
}

function Overview({ donors, requests, updateRequest, setActiveNav, notify, setShowDonorModal, setSearch, setGroupFilter }) {
  return <>
    <section className="stats-grid" aria-label="Network statistics"><StatCard label="Total donors" value="1,248" note="↑ 12.8% vs. last month" icon="users" tone="people" /><StatCard label="Active requests" value={String(requests.length + 7).padStart(2, "0")} note="2 critical · Needs attention" icon="heart" tone="requests" /><StatCard label="Units collected" value="384" note="↑ 8.2% this month" icon="drop" tone="units" /><StatCard label="Lives impacted" value="1,092" note="↑ 16.4% and counting" icon="heart" tone="lives" /></section>
    <section className="content-grid">
      <InventorySummary setActiveNav={setActiveNav} />
      <ActivitySummary notify={notify} />
    </section>
    <section className="panel requests-panel"><div className="panel-heading requests-heading"><PanelHeading title="Urgent blood requests" subtitle="Patients waiting for a life-saving connection" action={<button className="text-button" onClick={() => setActiveNav("Requests")}>View all requests <Icon name="chevron" size={15} /></button>} /><span className="heading-count">{requests.length.toString().padStart(2, "0")}</span></div><RequestTable requests={requests.slice(0, 3)} onUpdate={updateRequest} /></section>
    <section className="panel donors-panel"><div className="panel-heading donors-heading"><PanelHeading title="Available donors" subtitle="People ready to make a difference" action={<button className="view-all-button" onClick={() => { setSearch(""); setGroupFilter("All blood types"); setActiveNav("Donors"); }}>View all</button>} /><button className="text-button" onClick={() => setShowDonorModal(true)}><Icon name="plus" size={15} /> Add donor</button></div><DonorTable donors={donors.slice(0, 5)} onDonorAction={(name) => notify(`Donor profile: ${name}`)} /></section>
  </>;
}

function InventorySummary({ setActiveNav }) {
  return <article className="panel inventory-panel"><PanelHeading title="Blood availability" subtitle="Current inventory across your network" action={<button className="text-button" onClick={() => setActiveNav("Blood inventory")}>Full inventory <Icon name="chevron" size={15} /></button>} /><div className="inventory-content"><div className="inventory-chart"><svg viewBox="0 0 160 160" role="img" aria-label="Blood inventory chart"><circle cx="80" cy="80" r="60" fill="none" stroke="#f2efed" strokeWidth="15" /><circle cx="80" cy="80" r="60" fill="none" stroke="#c94e56" strokeWidth="15" strokeDasharray="89 288" strokeDashoffset="0" strokeLinecap="round" /><circle cx="80" cy="80" r="60" fill="none" stroke="#e9a29e" strokeWidth="15" strokeDasharray="59 318" strokeDashoffset="-98" strokeLinecap="round" /><circle cx="80" cy="80" r="60" fill="none" stroke="#e8c39b" strokeWidth="15" strokeDasharray="43 334" strokeDashoffset="-166" strokeLinecap="round" /><circle cx="80" cy="80" r="60" fill="none" stroke="#b7c8b0" strokeWidth="15" strokeDasharray="67 310" strokeDashoffset="-218" strokeLinecap="round" /><text x="80" y="76" textAnchor="middle" className="donut-number">150</text><text x="80" y="95" textAnchor="middle" className="donut-caption">units available</text></svg></div><div className="inventory-legend">{inventory.slice(0, 4).map((item) => <div className="inventory-row" key={item.group}><span className={`legend-dot ${item.color}`} /><strong>{item.group}</strong><span className="inventory-amount">{item.units} units</span><span className={`inventory-status ${item.status.toLowerCase()}`}>{item.status}</span></div>)}</div></div><div className="inventory-alert"><span className="alert-mark">!</span><span><strong>3 blood types are running low.</strong> Help us restock before the weekend.</span><button aria-label="View inventory alert" onClick={() => setActiveNav("Blood inventory")}><Icon name="chevron" size={16} /></button></div></article>;
}

function ActivitySummary({ notify }) {
  return <article className="panel impact-panel"><PanelHeading title="Donation activity" subtitle="Lives touched through your network" action={<select className="period-select" aria-label="Select activity period" defaultValue="This week" onChange={() => notify("Activity period updated")}><option>This week</option><option>This month</option><option>This year</option></select>} /><div className="activity-total"><strong>84</strong><span>donations this week</span><span className="activity-growth"><Icon name="arrow" size={13} /> 18% <i>vs. last week</i></span></div><div className="activity-chart"><div className="y-labels"><span>30</span><span>20</span><span>10</span><span>0</span></div><div className="plot-area">{[0, 1, 2, 3].map((line) => <div key={line} className={`grid-line grid-${line}`} />)}<svg viewBox="0 0 460 135" preserveAspectRatio="none" aria-label="Weekly donation activity chart" role="img"><defs><linearGradient id="area-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#c94e56" stopOpacity=".17" /><stop offset="100%" stopColor="#c94e56" stopOpacity="0" /></linearGradient></defs><path d="M0 94 C30 89 39 61 76 72 S126 99 153 67 201 78 230 51 272 67 306 48 351 57 383 25 422 39 460 12 L460 135 L0 135Z" fill="url(#area-fill)" /><path d="M0 94 C30 89 39 61 76 72 S126 99 153 67 201 78 230 51 272 67 306 48 351 57 383 25 422 39 460 12" fill="none" stroke="#c94e56" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /><circle cx="383" cy="25" r="4.5" fill="#fff" stroke="#c94e56" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg><div className="x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div></div></article>;
}

function DonorsPage({ donors, search, setSearch, groupFilter, setGroupFilter, notify }) {
  const availableCount = donors.filter((donor) => donor.status === "Available").length;
  return <>
    <section className="stats-grid"><StatCard label="Registered donors" value="1,248" note="Across 6 nearby communities" icon="users" /><StatCard label="Ready to donate" value={availableCount + 183} note="Eligible donors right now" icon="check" tone="units" /><StatCard label="New this month" value="86" note="↑ 14% from last month" icon="arrow" tone="lives" /><StatCard label="Donor retention" value="78%" note="Returned within 12 months" icon="heart" tone="requests" /></section>
    <section className="panel directory-panel"><div className="panel-heading donors-heading"><PanelHeading title="All donors" subtitle="Search and filter your registered donor network" /><div className="donor-controls"><label className="search-field"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search donors..." aria-label="Search donors" /></label><select value={groupFilter} onChange={(event) => setGroupFilter(event.target.value)} aria-label="Filter by blood type" className="blood-filter"><option>All blood types</option>{["O+", "O−", "A+", "A−", "B+", "B−", "AB+", "AB−"].map((group) => <option key={group}>{group}</option>)}</select><button className="view-all-button" onClick={() => notify("Donor list is up to date")}>Refresh</button></div></div><DonorTable donors={donors} onDonorAction={(name) => notify(`Donor profile: ${name}`)} /><div className="table-footer"><span>Showing <strong>{donors.length}</strong> registered donors in this demo</span><button className="text-button" onClick={() => notify("Donor export prepared") }><Icon name="download" size={14} /> Export list</button></div></section>
    <section className="content-grid donor-insights"><article className="panel insight-panel"><PanelHeading title="Donors by blood type" subtitle="Distribution across registered donors" />{[["O+", 38], ["A+", 27], ["B+", 16], ["AB+", 9]].map(([group, percent]) => <div className="group-bar-row" key={group}><span>{group}</span><div className="group-bar"><i style={{ width: `${percent}%` }} /></div><strong>{percent}%</strong></div>)}</article><article className="panel insight-panel"><div className="insight-highlight"><span className="stat-icon stat-requests"><Icon name="calendar" size={18} /></span><div><strong>Upcoming donor drive</strong><p>Saturday, June 21 · 9:00 AM</p><small>Downtown Community Center</small></div></div><button className="text-button" onClick={() => notify("Event details opened")}>View event details <Icon name="chevron" size={15} /></button></article></section>
  </>;
}

function RequestsPage({ requests, allRequests, requestFilter, setRequestFilter, updateRequest }) {
  const critical = allRequests.filter((request) => request.urgency === "Critical").length;
  const awaiting = allRequests.filter((request) => request.status === "Awaiting donor").length;
  return <>
    <section className="stats-grid"><StatCard label="Open requests" value={allRequests.length + 7} note="Across 9 hospitals" icon="heart" tone="requests" /><StatCard label="Critical priority" value={critical + 2} note="Requires immediate matching" icon="alert" /><StatCard label="Awaiting donor" value={awaiting + 4} note="Matching in progress" icon="users" /><StatCard label="Matched today" value="18" note="↑ 6 from yesterday" icon="check" tone="units" /></section>
    <section className="panel requests-panel"><div className="panel-heading requests-heading"><PanelHeading title="Patient requests" subtitle="Review urgency and update donor matching status" /><select className="blood-filter" aria-label="Filter requests by urgency" value={requestFilter} onChange={(event) => setRequestFilter(event.target.value)}><option>All requests</option><option>Critical</option><option>Urgent</option><option>Standard</option></select></div><RequestTable requests={requests} onUpdate={updateRequest} /><div className="table-footer"><span>Showing <strong>{requests.length}</strong> requests in this demo</span><span>Last updated just now</span></div></section>
    <section className="content-grid"><article className="panel insight-panel"><PanelHeading title="Matching overview" subtitle="How open requests are progressing" /><div className="matching-row"><span className="match-dot matched-dot" /><span>Donor matched</span><strong>18</strong><small>of 29 requests</small></div><div className="matching-row"><span className="match-dot pending-dot" /><span>Waiting for donor</span><strong>8</strong><small>active searches</small></div><div className="matching-row"><span className="match-dot critical-dot" /><span>Needs attention</span><strong>3</strong><small>critical requests</small></div></article><article className="panel insight-panel"><PanelHeading title="Partner hospitals" subtitle="Request activity by care center" /><div className="hospital-row"><strong>Mount Sinai Hospital</strong><span>8 requests</span></div><div className="hospital-row"><strong>NYU Langone Health</strong><span>6 requests</span></div><div className="hospital-row"><strong>NewYork-Presbyterian</strong><span>5 requests</span></div></article></section>
  </>;
}

function InventoryPage({ notify }) {
  const totalUnits = inventory.reduce((total, item) => total + item.units, 0);
  const lowCount = inventory.filter((item) => item.status !== "Healthy").length;
  return <>
    <section className="stats-grid"><StatCard label="Total units on hand" value={totalUnits} note="Across all blood groups" icon="drop" tone="units" /><StatCard label="Critical stock types" value={inventory.filter((item) => item.status === "Critical").length} note="Below emergency reserve" icon="alert" /><StatCard label="Low stock types" value={lowCount} note="Restock recommended" icon="heart" tone="requests" /><StatCard label="Incoming today" value="14 units" note="5 scheduled donations" icon="arrow" tone="lives" /></section>
    <section className="panel inventory-management"><div className="panel-heading inventory-page-heading"><PanelHeading title="Stock by blood type" subtitle="Current units compared with recommended target" /><button className="view-all-button" onClick={() => notify("Inventory report prepared")}><Icon name="download" size={14} /> Export report</button></div><div className="inventory-table">{inventory.map((item) => <div className="stock-row" key={item.group}><span className="blood-type-pill">{item.group}</span><div className="stock-level"><div className="stock-label"><span><strong>{item.units}</strong> units <i>/ {item.target} target</i></span><span className={`stock-status ${item.status.toLowerCase()}`}>{item.status}</span></div><div className="stock-track"><i className={`stock-fill ${item.color} ${item.status.toLowerCase()}`} style={{ width: `${Math.min(item.units / item.target * 100, 100)}%` }} /></div></div><span className="stock-demand">Need {Math.max(item.target - item.units, 0)} more</span></div>)}</div><div className="inventory-alert inventory-page-alert"><span className="alert-mark">!</span><span><strong>Restock priority:</strong> O−, B− and AB− are below emergency reserve. Contact eligible donors today.</span><button onClick={() => notify("Eligible donors for critical types identified")}>Find donors <Icon name="chevron" size={15} /></button></div></section>
    <section className="panel movements-panel"><div className="panel-heading"><PanelHeading title="Recent stock movements" subtitle="Latest donations and fulfilled requests" /><button className="text-button" onClick={() => notify("Showing latest stock movements")}>View activity <Icon name="chevron" size={15} /></button></div>{inventoryMovements.map((movement) => <div className="movement-row" key={movement.title + movement.time}><span className={`movement-icon ${movement.kind}`}><Icon name={movement.kind === "in" ? "arrow" : "heart"} size={17} /></span><div><strong>{movement.title}</strong><small>{movement.detail}</small></div><time>{movement.time}</time></div>)}</section>
  </>;
}

function HistoryPage({ rows, period, setPeriod, notify }) {
  return <>
    <section className="stats-grid"><StatCard label="Donations this month" value="384" note="↑ 8.2% vs. last month" icon="drop" tone="units" /><StatCard label="Successful donations" value="96%" note="Donor appointments completed" icon="check" /><StatCard label="Units collected" value="412" note="Whole blood and components" icon="heart" tone="requests" /><StatCard label="Active donation centers" value="8" note="Across your local network" icon="pin" tone="lives" /></section>
    <section className="panel directory-panel"><div className="panel-heading donors-heading"><PanelHeading title="Donation records" subtitle="Completed and deferred donation appointments" /><div className="donor-controls"><select className="blood-filter" aria-label="Filter donation history" value={period} onChange={(event) => setPeriod(event.target.value)}><option>All time</option><option>Jun</option><option>May</option></select><button className="view-all-button" onClick={() => notify("Donation report prepared")}><Icon name="download" size={14} /> Export</button></div></div><HistoryTable rows={rows} /><div className="table-footer"><span>Showing <strong>{rows.length}</strong> donation records</span><span>Updated June 16, 2025</span></div></section>
    <section className="content-grid"><article className="panel insight-panel"><PanelHeading title="Monthly collection goal" subtitle="Progress toward June target" /><div className="goal-total"><strong>384</strong><span>of 450 units</span><b>85%</b></div><div className="goal-track"><i /></div><p className="goal-note">66 more units needed to reach this month's collection goal.</p></article><article className="panel insight-panel"><PanelHeading title="Top donation centers" subtitle="By units collected this month" /><div className="hospital-row"><strong>Metro General</strong><span>142 units</span></div><div className="hospital-row"><strong>Downtown Mobile Drive</strong><span>96 units</span></div><div className="hospital-row"><strong>Northside Clinic</strong><span>73 units</span></div></article></section>
  </>;
}

function SettingsPage({ centerName, setCenterName, settings, setSettings, notify }) {
  const [draftName, setDraftName] = useState(centerName);
  const toggleSetting = (key) => setSettings((current) => ({ ...current, [key]: !current[key] }));
  return <section className="settings-layout">
    <article className="panel settings-panel"><PanelHeading title="Blood center profile" subtitle="Information shown to donors and partner hospitals" /><label className="form-label">Organization name<input value={draftName} onChange={(event) => setDraftName(event.target.value)} /></label><label className="form-label">Contact email<input type="email" defaultValue="care@metrogeneral.org" /></label><label className="form-label">Location<input defaultValue="Brooklyn, New York" /></label><label className="form-label">Administrator<input defaultValue="Jordan Davis" /></label><button className="primary-button" onClick={() => { if (draftName.trim()) { setCenterName(draftName.trim()); notify("Workspace details saved"); } }}>Save changes</button></article>
    <article className="panel settings-panel"><PanelHeading title="Notification preferences" subtitle="Choose which updates you receive" />{[["urgent", "Critical blood requests", "Get notified when a hospital submits a critical request."], ["weekly", "Weekly network summary", "Receive a weekly digest of donation activity and stock."], ["matched", "Donor match updates", "Get a notification when a donor accepts a request."]].map(([key, label, description]) => <div className="preference-row" key={key}><div><strong>{label}</strong><p>{description}</p></div><button className={`toggle ${settings[key] ? "on" : ""}`} role="switch" aria-checked={settings[key]} aria-label={label} onClick={() => toggleSetting(key)}><i /></button></div>)}<p className="settings-footnote">Changes are saved in this prototype session.</p></article>
    <article className="panel settings-callout"><span className="help-icon"><Icon name="heart" size={17} /></span><div><strong>Need help with your workspace?</strong><p>Our community support team can help you set up your donor network.</p></div><button className="text-button" onClick={() => notify("Support request started")}>Contact support <Icon name="chevron" size={15} /></button></article>
  </section>;
}

export default App;


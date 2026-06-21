import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router';
import { useParams } from 'react-router';

function UseProfile() {
  const { id } = useParams();
  return (
    <div className="container mt-4">
      <h1>User Profile</h1>
      <p className="text-muted">Showing user with ID: <strong>{id}</strong></p>
    </div>
  );
}

function Member() {
  const { teamID, memberID } = useParams();
  return (
    <div className="container mt-4">
      <p>Team: <strong>{teamID}</strong> — Member: <strong>{memberID}</strong></p>
    </div>
  );
}

function Home()  { return <div className="container mt-4"><h1>Welcome home!</h1></div>; }
function About() { return <div className="container mt-4"><h1>About us</h1></div>; }

function DashboardHome() { return <h2>Dashboard home</h2>; }
function Settings()      { return <h2>Settings page</h2>; }
function Profile()       { return <h2>Profile page</h2>; }

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <span className="navbar-brand">MyApp</span>
      <div className="navbar-nav">
        <Link className="nav-link text-white" to="/">Home</Link>
        <Link className="nav-link text-white" to="/about">About</Link>
        <Link className="nav-link text-white" to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}

function DashboardLayout() {
  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <aside className="col-md-2">
          <div className="list-group">
            <Link to="/dashboard" className="list-group-item list-group-item-action">Home</Link>
            <Link to="/dashboard/settings" className="list-group-item list-group-item-action">Settings</Link>
            <Link to="/dashboard/profile" className="list-group-item list-group-item-action">Profile</Link>
          </div>
        </aside>
        <main className="col-md-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users/:id" element={<UseProfile />} />
        <Route path="/team/:teamID/:memberID" element={<Member />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
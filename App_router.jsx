import { BrowserRouter, Routes, Route, Link, Outlet} from 'react-router';
import { useParams } from 'react-router';

function UseProfile(){
  const {id} = useParams();
  return(
   <div>
    <h1>User Profile</h1>
    <p>Showing user with ID: {id}</p>
   </div>
  );
}

function Member(){
  const {teamID, memberID} = useParams();
  return (
    <p> Team: {teamID} Member: {memberID}</p>
  )
}

function Home() {
  return <h1>Welcome home!</h1>;
}

function About() {
  return <h1>About us</h1>;
}

function Navbar(){
  return(
  <nav>
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
  </nav>
  )
}

function DashboardLayout(){
  return(
    <div><aside>
      <Link to="/dashboard">Home</Link>
      <Link to="/dashboard/settings">Settings</Link>
      <Link to="/dashboard/profile">Profile</Link>
    </aside>
    <main>
      <Outlet></Outlet>
    </main>
    </div>
    
  )
}

function DashboardHome() { return <h2>Dashboard home</h2>; }
function Settings()      { return <h2>Settings page</h2>; }
function Profile()       { return <h2>Profile page</h2>; }

function App() {
  return (
    <BrowserRouter>
      <Navbar/>

      <Routes>
        <Route path="/users/:id" element={<UseProfile/>}/>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About />} />
        <Route path="/team/:teamID/:memberID" element={<Member/>}/>

        <Route path="/dashboard" element={<DashboardLayout/>}>
          <Route index element={<DashboardHome/>}/>
          <Route path="settings" element={<Settings/>}/>
          <Route path="profile" element={<Profile/>}/>
        </Route>
      </Routes>
      
    </BrowserRouter>
  );
}
export default App

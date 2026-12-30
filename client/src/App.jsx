import { useEffect } from 'react';
import Sidebar from './components/layout/Sidebar.jsx';
import Topbar from './components/layout/Topbar.jsx';
import ProfileDialog from './components/layout/ProfileDialog.jsx';
import Popups from './components/layout/Popups.jsx';
import AuthDialog from './components/auth/AuthDialog.jsx';

export default function App() {
  // studio.js needs the layout in the DOM; the module itself only runs once
  useEffect(() => { import('./legacy/studio.js'); }, []);

  return (
    <>
      <div className="app">
        <Sidebar />
        <div className="mainwrap">
          <Topbar />
          <main id="main"></main>
        </div>
      </div>
      <ProfileDialog />
      <Popups />
      <AuthDialog />
    </>
  );
}

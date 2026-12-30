export default function Topbar() {
  return (
<header className="topbar">
<button className="menu" id="menu" aria-label="Toggle navigation">☰</button>
<div className="crumb">Workspace <span>/</span> <b id="crumb">Dashboard</b></div>
<div className="topright">
<button className="topauth" id="topAuthBtn" data-go="login">Sign in</button>
<button className="avatar" id="profile" aria-label="Set student profile">S</button>
</div>
</header>
  );
}

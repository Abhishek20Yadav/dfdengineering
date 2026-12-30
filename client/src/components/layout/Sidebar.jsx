export default function Sidebar() {
  return (
<aside className="sidebar" id="sidebar">
<a className="brand" href="#dashboard"><span className="brandmark">d<span>f</span>d</span><span>engineering<small>PLACEMENT STUDIO</small></span></a>
<div className="navlabel">WORKSPACE</div>
<nav id="nav">
<a href="#dashboard" data-page="dashboard" className="active"><i data-icon="grid"></i>Dashboard</a>
<a href="#roadmap" data-page="roadmap"><i data-icon="route"></i>Learning roadmap</a>
<a href="#dsa" data-page="dsa"><i data-icon="target"></i>DSA lab</a>
<a href="#projects" data-page="projects"><i data-icon="code"></i>Project lab</a>
<a href="#subjects" data-page="subjects"><i data-icon="layers"></i>Core subjects</a>
<a href="#resume" data-page="resume"><i data-icon="file"></i>Resume builder</a>
<a href="#assistant" data-page="assistant"><i data-icon="spark"></i>AI study guide</a>
<a href="#login" data-page="login"><i data-icon="user"></i>Account &amp; login</a>
</nav>
<div className="sidebottom"><div className="sidecard"><div className="sidecardicon">✦</div><strong>Placement mindset</strong><p>Small steps today. Big opportunities tomorrow.</p><button data-go="assistant">Ask study guide <span>↗</span></button></div><div className="sidefoot">dfdengineering <span>© 2026</span></div></div>
</aside>
  );
}

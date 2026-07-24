import "./App.css";

function App() {
  const statusCards = [
    { title: "Frontend", status: "Running", icon: "🌐" },
    { title: "Backend API", status: "Healthy", icon: "🟢" },
    { title: "Docker", status: "2 Containers", icon: "🐳" },
    { title: "Jenkins", status: "Pipeline Success", icon: "⚙️" },
    { title: "AWS EC2", status: "Active", icon: "☁️" },
    { title: "Docker Hub", status: "Images Available", icon: "📦" },
  ];

  const technologies = [
    "React",
    "Node.js",
    "Express",
    "Docker",
    "Jenkins",
    "GitHub",
    "Docker Hub",
    "AWS EC2",
  ];

  const highlights = [
    "Automated CI/CD Pipeline",
    "GitHub Webhook Integration",
    "Dockerized Frontend & Backend",
    "Automatic Docker Image Deployment",
    "AWS EC2 Hosting",
    "Zero Manual Deployment",
  ];

  return (
    <div className="app">

      {/* Hero Section */}

      <header className="hero">
        <h1>🚀 DevOps CI/CD Automation Platform</h1>

        <p>
          End-to-End Deployment Pipeline using React, Node.js, Docker,
          Jenkins, GitHub & AWS EC2
        </p>

        <div className="production">
          <span className="green-dot"></span>
          Production Environment - Healthy
        </div>
      </header>

      {/* Status Cards */}

      <section className="cards">

        {statusCards.map((card, index) => (

          <div className="card" key={index}>

            <div className="icon">
              {card.icon}
            </div>

            <h3>{card.title}</h3>

            <p>{card.status}</p>

          </div>

        ))}

      </section>

      {/* Pipeline */}

      <section className="pipeline">

        <h2>⚙️ CI/CD Pipeline Workflow</h2>

        <div className="pipeline-flow">

          <div className="step">
            <span>🐙</span>
            <h4>GitHub</h4>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <span>⚙️</span>
            <h4>Jenkins</h4>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <span>🐳</span>
            <h4>Docker Build</h4>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <span>📦</span>
            <h4>Docker Hub</h4>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <span>☁️</span>
            <h4>AWS EC2</h4>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <span>🌍</span>
            <h4>Production</h4>
          </div>

        </div>

      </section>

      {/* Metrics */}

      <section className="metrics">

        <div className="metric-card">
          <h3>CPU Usage</h3>
          <p>18%</p>
        </div>

        <div className="metric-card">
          <h3>Memory</h3>
          <p>42%</p>
        </div>

        <div className="metric-card">
          <h3>Containers</h3>
          <p>2 Running</p>
        </div>

        <div className="metric-card">
          <h3>Environment</h3>
          <p>Production</p>
        </div>

      </section>

      {/* Technology Stack */}

      <section className="tech">

        <h2>🛠 Technology Stack</h2>

        <div className="tech-grid">

          {technologies.map((tech, index) => (

            <div className="tech-card" key={index}>
              {tech}
            </div>

          ))}

        </div>

      </section>

      {/* Highlights */}

      <section className="highlights">

        <h2>📋 Project Highlights</h2>

        <ul>

          {highlights.map((item, index) => (

            <li key={index}>
              ✅ {item}
            </li>

          ))}

        </ul>

      </section>

      {/* API Button */}

      <section className="api">

        <a
          href="http://54.224.216.238:3000/api"
          target="_blank"
          rel="noreferrer"
        >
          View Backend API
        </a>

      </section>

      {/* Footer */}

      <footer>

        <p>Built by Rutuja Tandel</p>

        <p>
          DevOps Engineer Portfolio Project
        </p>

      </footer>

    </div>
  );
}

export default App;

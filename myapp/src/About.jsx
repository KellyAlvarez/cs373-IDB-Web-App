import React, { useEffect, useState } from "react";
import "./App.css";
import "./About.css";
import kellyImg from "./images/kelly.jpg";
import wenzheImg from "./images/wenzhe.jpeg";
import sakshiImg from "./images/sakshi.jpeg";
import wajeehImg from "./images/wajeeh.jpg";
import NavigationBar from "./NavigationBar";
import axios from "axios";

export default function About() {
  const initialTeamMembers = [
    {
      name: "Sakshi Patel",
      photo: sakshiImg,
      role: "Frontend, worked on About page",
      bio: "I am from Dallas, Texas and my favorite coding language is Java.",
      commits: 0,
      issues: 0,
      tests: 0,
    },
    {
      name: "Rohith Karthikeyan",
      photo: "/images/rohith.jpg",
      role: "Backend",
      bio: "Backend & data integration",
      commits: 0,
      issues: 0,
      tests: 0,
    },
    {
      name: "Wenzhe Zhou",
      photo: wenzheImg,
      role: "Frontend, worked on Model pages",
      bio: "I am from Shanghai, China and my favorite coding language is Java.",
      commits: 0,
      issues: 0,
      tests: 0,
    },
    {
      name: "Kelly Alvarez",
      photo: kellyImg,
      role: "Frontend, worked on Instance pages",
      bio: "I am from Eagle Pass, Texas and my favorite coding language is Python.",
      commits: 0,
      issues: 0,
      tests: 0,
    },
    {
      name: "Wajeeh Jafry",
      photo: wajeehImg,
      role: "Fullstack, worked on Home/Landing page",
      bio: "I am from Sugarland, Texas and my favorite coding language is Java.",
      commits: 0,
      issues: 0,
      tests: 0,
    },
  ];

  const [teamMembers, setTeamMembers] = useState(initialTeamMembers);

  useEffect(() => {
    // Example: fetch GitLab stats (replace URL with your backend)
    axios
      .get("http://localhost:4000/api/stats")
      .then((res) => {
        const updatedMembers = teamMembers.map((member) => {
          const contributor = res.data.find((c) =>
            c.name.includes(member.name.split(" ")[0])
          );
          return {
            ...member,
            commits: contributor ? contributor.commits : 0,
          };
        });
        setTeamMembers(updatedMembers);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <NavigationBar />
      <div className="about-page">
        {/* Hero */}
        <header className="hero" style={{ backgroundColor: "#3b82f6" }}>
          <p className="badge">About MyHealthMatters</p>
          <h1>Connecting Families to Affordable Healthcare</h1>
        </header>

        <main>
          {/* Mission */}
          <section className="about-section mission" style={{ background: "#f0f8ff" }}>
            <div className="container">
              <h2>Our Mission</h2>
              <p>
                MyHealthMatters provides a platform where families can access
                low-cost clinics, health services, and pharmacies. We hope to make
                lives of families, volunteers, and local health agencies across
                Austin, Texas easier by connecting them to affordable healthcare
                resources.
              </p>
            </div>
          </section>

          {/* Team */}
          <section className="about-section team" style={{ background: "#e0f2fe" }}>
            <div className="container">
              <h2>Meet the Team</h2>
              <div className="team-grid">
                {teamMembers.map((member) => (
                  <div key={member.name} className="team-card">
                    <img src={member.photo} alt={member.name} className="team-photo" />
                    <div className="team-info">
                      <h3>{member.name}</h3>
                      <span className="role-badge">{member.role}</span>
                      <p>{member.bio}</p>
                      <div className="team-stats">
                        <div className="stat">
                          <strong>{member.commits}</strong>
                          <span>Commits </span>
                        </div>
                        <div className="stat">
                          <strong>{member.issues}</strong>
                          <span>Issues</span>
                        </div>
                        <div className="stat">
                          <strong>{member.tests}</strong>
                          <span>Unit Tests</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Data Sources & Tools */}
          <section className="about-section tools" style={{ background: "#f8fafc" }}>
            <div className="container">
              <h2>Data & Tools</h2>
              <p>
                We use one public API for clinic and pharmacy data (scraping
                methodology in Phase II).
              </p>
              <div className="tool-grid">
                <div className="tool-card">React 18 - Frontend UI</div>
                <div className="tool-card">Vite - Dev & Build</div>
                <div className="tool-card">Postman - API Documentation</div>
                <div className="tool-card">GitLab - Version Control & CI/CD</div>
                <div className="tool-card">Docker - Optional Local Environment</div>
              </div>
            </div>
          </section>

          {/* Links */}
          <section className="about-section links" style={{ background: "#e0f2fe" }}>
            <div className="container">
              <h2>Project Links</h2>
              <div className="link-grid">
                <a href="https://gitlab.com/your-repo" className="link-card">
                  GitLab Repo
                </a>
                <a
                  href="https://documenter.getpostman.com/view/your-public-postman-doc"
                  className="link-card"
                >
                  Postman API
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

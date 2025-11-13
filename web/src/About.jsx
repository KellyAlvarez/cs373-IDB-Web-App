import React, { useEffect, useState } from "react";
import "./App.css";
import "./About.css";
import kellyImg from "./images/kelly.jpg";
import wenzheImg from "./images/wenzhe.jpeg";
import sakshiImg from "./images/sakshi.jpeg";
import wajeehImg from "./images/wajeeh.jpg";
import rohithImg from "./images/rohith.jpg";
import NavigationBar from "./NavigationBar";
import axios from "axios";


const ALIASES = {
  "Sakshi Patel": ["Sakshi Patel", "sakshibpatelUT", "sakshi@"],
  "Rohith Karthikeyan": ["Rohith Karthikeyan", "Rohith K", "rkarthikeyan", "rohith@"],
  "Wenzhe Zhou": ["Wenzhe Zhou", "wenzhe zhou", "wenzhe@"],
  "Kelly Alvarez": ["Kelly Alvarez", "Kelly", "kelly@"],
  "Wajeeh Jafry": ["Wajeeh Jafry", "WajeehJ", "wajeeh@"],
};

function normalizeString(value) {
  if (typeof value !== "string") return "";
  return value.toLowerCase().trim();
}

function getAliasListForMember(memberName, ALIASES) {
  const list = ALIASES[memberName];
  if (Array.isArray(list) && list.length > 0) {
    const copy = [];
    for (let i = 0; i < list.length; i++) copy.push(list[i]);
    return copy;
  }
  return [memberName];
}

function commitMatchesMember(commit, memberName, ALIASES) {
  const aliases = getAliasListForMember(memberName, ALIASES);

  const authorName = normalizeString(commit && commit.author_name);
  const authorEmail = normalizeString(commit && commit.author_email);

  for (let i = 0; i < aliases.length; i++) {
    const a = normalizeString(aliases[i]);
    if (!a) continue;

    const nameMatches = authorName && (authorName === a || authorName.indexOf(a) !== -1);
    const emailMatches = authorEmail && (authorEmail === a || authorEmail.indexOf(a) !== -1);

    if (nameMatches || emailMatches) return true;
  }
  return false;
}

function issueMatchesMember(issue, memberName, ALIASES) {
  const aliases = getAliasListForMember(memberName, ALIASES);

  const authorName = normalizeString(issue?.author?.name);
  const authorUsername = normalizeString(issue?.author?.username);

  for (let i = 0; i < aliases.length; i++) {
    const a = normalizeString(aliases[i]);
    if (!a) continue;

    const nameMatches = authorName && (authorName === a || authorName.indexOf(a) !== -1);
    const userMatches = authorUsername && (authorUsername === a || authorUsername.indexOf(a) !== -1);

    if (nameMatches || userMatches) return true;
  }
  return false;
}

export default function About() {
  const initialTeamMembers = [
    {
      name: "Sakshi Patel",
      photo: sakshiImg,
      role: "Fullstack, worked on About page",
      bio: "I am from Dallas, Texas and my favorite coding language is Java.",
      commits: 0,
      issues: 0,
      tests: 37,
    },
    {
      name: "Rohith Karthikeyan",
      photo: rohithImg,
      role: "Backend/DevOps, set up CI/CD and AWS",
      bio: "I am from Coppell, Texas and my favorite coding language is Python.",
      commits: 0,
      issues: 0,
      tests: 0,
    },
    {
      name: "Wenzhe Zhou",
      photo: wenzheImg,
      role: "Fullstack, worked on Model pages",
      bio: "I am from Shanghai, China and my favorite coding language is Java.",
      commits: 0,
      issues: 0,
      tests: 15,
    },
    {
      name: "Kelly Alvarez",
      photo: kellyImg,
      role: "Fullstack, worked on Instance pages",
      bio: "I am from Eagle Pass, Texas and my favorite coding language is Python.",
      commits: 0,
      issues: 0,
      tests: 43,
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
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    async function fetchAllStats() {
      setIsLoading(true);
      setLoadError("");

      const rawProjectPath = "sakshibpatelUT/cs373-fall-2025-55085_04";
      const encodedProjectPath = encodeURIComponent(rawProjectPath);

      const commitsBase = `https://gitlab.com/api/v4/projects/${encodedProjectPath}/repository/commits`;
      const commitsParams = `?all=true&per_page=100`;
      const issuesBase = `https://gitlab.com/api/v4/projects/${encodedProjectPath}/issues`;
      const issuesParams = `?state=all&per_page=100`;

      const EXCLUDE_MERGE_COMMITS = true;

      try {
        async function getAllCommits() {
          const all = [];
          let page = 1;
          while (true) {
            const url = `${commitsBase}${commitsParams}&page=${page}`;
            const resp = await axios.get(url);
            if (!resp || !Array.isArray(resp.data)) break;

            for (let i = 0; i < resp.data.length; i++) {
              const c = resp.data[i];
              if (EXCLUDE_MERGE_COMMITS && Array.isArray(c.parent_ids) && c.parent_ids.length > 1) {
                continue;
              }
              all.push(c);
            }

            const nextPage = resp.headers && (resp.headers["x-next-page"] || resp.headers["X-Next-Page"]);
            if (!nextPage) break;
            page = parseInt(nextPage, 10);
            if (!page) break;
          }
          return all;
        }

        async function getAllIssues() {
          const all = [];
          let page = 1;
          while (true) {
            const url = `${issuesBase}${issuesParams}&page=${page}`;
            const resp = await axios.get(url);
            if (!resp || !Array.isArray(resp.data)) break;

            for (let i = 0; i < resp.data.length; i++) {
              const issue = resp.data[i];
              all.push(issue);
            }

            const nextPage = resp.headers && (resp.headers["x-next-page"] || resp.headers["X-Next-Page"]);
            if (!nextPage) break;
            page = parseInt(nextPage, 10);
            if (!page) break;
          }
          return all;
        }

        const [allCommits, allIssues] = await Promise.all([
          getAllCommits(),
          getAllIssues(),
        ]);

        const newTeamArray = [];
        for (let i = 0; i < initialTeamMembers.length; i++) {
          const member = initialTeamMembers[i];

          let commitCount = 0;
          for (let j = 0; j < allCommits.length; j++) {
            if (commitMatchesMember(allCommits[j], member.name, ALIASES)) {
              commitCount++;
            }
          }

          let issueCount = 0;
          for (let j = 0; j < allIssues.length; j++) {
            if (issueMatchesMember(allIssues[j], member.name, ALIASES)) {
              issueCount++;
            }
          }

          newTeamArray.push({
            ...member,
            commits: commitCount,
            issues: issueCount,
          });
        }

        setTeamMembers(newTeamArray);
      } catch (err) {
        console.error("[Stats] Failed to load commits/issues:", err);
        setLoadError("Could not load stats. See console for details.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchAllStats();
  }, []); 


  // user story 7: view dynamically updated health resource statistics on the About page.
  const [instanceStats, setInstanceStats] = useState({ clinics: 0, services: 0, pharmacies: 0 });
  const [instanceStatsError, setInstanceStatsError] = useState("");

  useEffect(() => {
    async function fetchInstanceStats() {
      setInstanceStatsError("");

      try {
        const clinicsResp = await axios.get(`/api/clinics`);
        const servicesResp = await axios.get(`/api/services`);
        const pharmaciesResp = await axios.get(`/api/pharmacies`);

        const clinicsCount = clinicsResp.data.total;
        const servicesCount = servicesResp.data.total;
        const pharmaciesCount = pharmaciesResp.data.total;

        setInstanceStats({
          clinics: clinicsCount,
          services: servicesCount,
          pharmacies: pharmaciesCount,
        });

      } catch (err) {
        console.error("Failed to fetch instance stats:", err);
        setInstanceStatsError("Could not load instance stats.");
      }
    }

    fetchInstanceStats();
  }, []);


  return (
    <>
      <NavigationBar />
      <div className="about-page">
        {isLoading && (
          <div style={{ padding: "8px 12px", background: "#fff7ed", color: "#9a3412" }}>
            Loading contributor stats…
          </div>
        )}
        {loadError && (
          <div style={{ padding: "8px 12px", background: "#fee2e2", color: "#991b1b" }}>
            {loadError}
          </div>
        )}

        <header className="hero" style={{ backgroundColor: "#3b82f6" }}>
          <p className="badge">About MyHealthMatters</p>
          <h1>Connecting Families to Affordable Healthcare</h1>
        </header>

        <main>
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
              <h2>An interesting result of integrating disparate data</h2>
              <p>
                By combining clinic, health service, and pharmacy data from multiple sources, 
                our platform creates a comprehensive view of healthcare resources in one place. 
                Integrating this data allows users to quickly find cost-effective and geographically 
                convenient options, turning previously scattered information into a seamless and 
                organized experience. This integration also lets us dynamically show real-time team 
                contributions, unit tests, and API usage metrics which helps visitors see the ongoing 
                development and reliability of our platform.
              </p>
            </div>
          </section>

          <section className="about-section instance-stats" style={{ background: "#f0f9ff" }}>
            <div className="container">
              <h2>Health Resource Statistics</h2>
              {instanceStatsError && <p style={{ color: "red" }}>{instanceStatsError}</p>}
              <div className="stats-grid">
                <div className="stat-card">
                  <strong>{instanceStats.clinics}</strong>
                  <span>Clinics</span>
                </div>
                <div className="stat-card">
                  <strong>{instanceStats.services}</strong>
                  <span>Health Services</span>
                </div>
                <div className="stat-card">
                  <strong>{instanceStats.pharmacies}</strong>
                  <span>Pharmacies</span>
                </div>
              </div>
            </div>
          </section>


          <section className="about-section team" style={{ background: "#e0f2fe" }}>
            <div className="container">
              <h2>Meet the Team</h2>
              <div className="team-grid">
                {teamMembers.map(function (member) {
                  return (
                    <div key={member.name} className="team-card">
                      <img src={member.photo} alt={member.name} className="team-photo" />
                      <div className="team-info">
                        <h3>{member.name}</h3>
                        <span className="role-badge">{member.role}</span>
                        <p>{member.bio}</p>
                        <div className="team-stats">
                          <div className="stat">
                            <strong>{member.commits}</strong>
                            <span> Commits</span>
                          </div>
                          <div className="stat">
                            <strong>{member.issues}</strong>
                            <span> Issues</span>
                          </div>
                          <div className="stat">
                            <strong>{member.tests}</strong>
                            <span> Unit Tests</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="about-section tools" style={{ background: "#f8fafc" }}>
            <div className="container">
              <h2>Data &amp; Tools</h2>
              <p>
                Data Source used in Phase 1:&nbsp;
                <ul>
                  <li>
                    <a href = "https://data.austintexas.gov/Health-and-Community-Services/Austin-Public-Health-Locations/6v78-dj3u/about_data">
                     Austin Public Health Locations
                    </a>
                  </li>
                   <li>
                    <a href = "https://data.hrsa.gov/tools/web-services">
                     HRSA (Health Resources and Services Administration) Data API
                    </a>
                  </li>
                   <li>
                    <a href = "https://developers.google.com/maps/documentation/routes">
                     Google Maps Routes API
                    </a>
                  </li>
                  <li>
                    <a href = "https://findtreatment.gov/">
                     FindTreatment (treatment options)
                    </a>
                  </li>
                  <li>
                    <a href = "https://data.cms.gov/api-docs">
                     Centers for Medicare & Medicaid Services Data API
                    </a>
                  </li>
                </ul>

              </p>
              <div className="tool-grid">
                <div className="tool-card">AWS - Website Hosting</div>
                <div className="tool-card">NameCheap - Domain Name</div>
                <div className="tool-card">React - Built UI and Frontend</div>
                <div className="tool-card">Vite - Dev &amp; Build</div>
                <div className="tool-card">Postman - API Documentation</div>
                <div className="tool-card">GitLab - Version Control &amp; CI/CD</div>
              </div>
            </div>
          </section>

          <section className="about-section links" style={{ background: "#e0f2fe" }}>
            <div className="container">
              <h2>Project Links</h2>
              <div className="link-grid">
                <a
                  href="https://gitlab.com/sakshibpatelUT/cs373-fall-2025-55085_04"
                  className="link-card"
                >
                  GitLab Repo
                </a>
                <a
                  href="https://documenter.getpostman.com/view/37184496/2sB3QDvsw9"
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

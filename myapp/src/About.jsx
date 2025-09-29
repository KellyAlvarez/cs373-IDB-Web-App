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

/**
 * Map each teammate to every name/username/email variant that can appear
 * in GitLab's contributors list. Add more entries as you discover them
 * in your console logs. Matching is case-insensitive and allows partial matches.
 */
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

// returns true if a commit (author_name/email) matches any alias for this member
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

/**
 * Sum commits across ALL contributor rows that match ANY alias for this member.
 * Prevents double counting when multiple aliases match the same row.
 */
function sumCommitsForMember(contributors, memberName) {
  const aliases = getAliasListForMember(memberName);

  // pre-normalize aliases
  const normalizedAliases = [];
  for (let i = 0; i < aliases.length; i++) {
    normalizedAliases.push(normalizeString(aliases[i]));
  }

  let total = 0;
  const countedIndexes = new Set();

  for (let i = 0; i < contributors.length; i++) {
    const c = contributors[i];
    const name = normalizeString(c && c.name);
    const email = normalizeString(c && c.email);

    for (let j = 0; j < normalizedAliases.length; j++) {
      const a = normalizedAliases[j];

      const nameMatches = name && (name === a || name.indexOf(a) !== -1);
      const emailMatches = email && (email === a || email.indexOf(a) !== -1);

      if ((nameMatches || emailMatches) && !countedIndexes.has(i)) {
        const commits = typeof c.commits === "number" ? c.commits : 0;
        total += commits;
        countedIndexes.add(i); // don't count this contributor row again
        break; // stop checking aliases for this row
      }
    }
  }

  return total;
}

export default function About() {
  // Your original members list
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
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

useEffect(() => {
  async function fetchAllCommitsAndCount() {
    setIsLoading(true);
    setLoadError("");

    const rawProjectPath = "sakshibpatelUT/cs373-fall-2025-55085_04";
    const encodedProjectPath = encodeURIComponent(rawProjectPath);

    // Get ALL commits across ALL refs (not just main)
    // per_page=100 (max), follow pagination via X-Next-Page
    const base = `https://gitlab.com/api/v4/projects/${encodedProjectPath}/repository/commits`;
    const params = `?all=true&per_page=100`; // all=true is the key to include all branches

    // Toggle this if you want to exclude merge commits (similar to contributors endpoint)
    const EXCLUDE_MERGE_COMMITS = true;

    try {
      // Pull every page of commits
      const allCommits = [];
      let page = 1;

      // Loop pages
      // NOTE: GitLab uses pagination headers; we’ll loop until X-Next-Page is empty
      while (true) {
        const url = `${base}${params}&page=${page}`;
        // console.log("[Commits] GET", url);
        const resp = await axios.get(url);

        if (!resp || !Array.isArray(resp.data)) break;

        // Optionally filter out merge commits (multiple parents)
        // Some responses don’t include parent_ids without ?stats=true,
        // but GitLab commonly includes them. If not present, we’ll keep the commit.
        for (let i = 0; i < resp.data.length; i++) {
          const c = resp.data[i];
          if (EXCLUDE_MERGE_COMMITS && Array.isArray(c.parent_ids) && c.parent_ids.length > 1) {
            continue; // skip merge commit
          }
          allCommits.push(c);
        }

        const nextPage = resp.headers && (resp.headers["x-next-page"] || resp.headers["X-Next-Page"]);
        if (!nextPage) break;
        page = parseInt(nextPage, 10);
        if (!page) break;
      }

      // console.log("[Commits] Total collected (after filtering):", allCommits.length);

      // Count per member using aliases
      const newTeamArray = [];
      for (let i = 0; i < initialTeamMembers.length; i++) {
        const member = initialTeamMembers[i];
        let count = 0;

        for (let j = 0; j < allCommits.length; j++) {
          const commit = allCommits[j];
          if (commitMatchesMember(commit, member.name, ALIASES)) {
            count += 1;
          }
        }

        const updated = {
          name: member.name,
          photo: member.photo,
          role: member.role,
          bio: member.bio,
          commits: count,
          issues: member.issues,
          tests: member.tests,
        };

        // console.log("[Commits] Counted", member.name, "→", count);
        newTeamArray.push(updated);
      }

      setTeamMembers(newTeamArray);
    } catch (err) {
      // console.error("[Commits] Failed to load commits:", err);
      setLoadError("Could not load commit stats. See console for details.");
    } finally {
      setIsLoading(false);
    }
  }

  fetchAllCommitsAndCount();
}, []); // run once
  return (
    <>
      <NavigationBar />
      <div className="about-page">
        {/* Optional: simple load/error banners for debugging */}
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

          {/* Data Sources & Tools */}
          <section className="about-section tools" style={{ background: "#f8fafc" }}>
            <div className="container">
              <h2>Data &amp; Tools</h2>
              <p>
                We use one public API for clinic and pharmacy data (scraping
                methodology in Phase II).
              </p>
              <div className="tool-grid">
                <div className="tool-card">React 18 - Frontend UI</div>
                <div className="tool-card">Vite - Dev &amp; Build</div>
                <div className="tool-card">Postman - API Documentation</div>
                <div className="tool-card">GitLab - Version Control &amp; CI/CD</div>
                <div className="tool-card">Docker - Optional Local Environment</div>
              </div>
            </div>
          </section>

          {/* Links */}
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

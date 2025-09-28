import express from 'express';
import cors from 'cors';
import { Gitlab } from '@gitbeaker/node';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
const port = 4000;

const api = new Gitlab({
  token: process.env.GITLAB_TOKEN,
});

const PROJECT_ID = process.env.PROJECT_ID;

// List of team members with GitLab usernames
const teamMembers = [
  { name: "Sakshi Patel", username: "sakshibpatelUT" },
  { name: "Rohith Karthikeyan", username: "rohith-k" },
  { name: "Wenzhe Zhou", username: "WenzheZ" },
  { name: "Kelly Alvarez", username: "kelly69141" },
  { name: "Wajeeh Jafry", username: "wajeehjafry" },
];

app.get('/team-stats', async (req, res) => {
  try {
    const stats = await Promise.all(
      teamMembers.map(async (member) => {
        const commits = await api.Commits.all(PROJECT_ID, { author: member.username });
        const issues = await api.Issues.all({ author_username: member.username, project_id: PROJECT_ID });
        return {
          name: member.name,
          commits: commits.length,
          issues: issues.length,
        };
      })
    );
    res.json(stats);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

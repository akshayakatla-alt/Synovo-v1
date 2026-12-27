import bcrypt from "bcryptjs";

const seedJobData = [
  ["Full Stack Developer", "full-stack-developer", "Engineering", "Expression of Interest", "Flexible", "Build responsive web experiences and reliable backend services.", ["React", "Node.js", "APIs", "Databases"]],
  ["Frontend Developer", "frontend-developer", "Engineering", "Expression of Interest", "Flexible", "Create accessible, responsive and polished user interfaces.", ["React", "JavaScript", "Tailwind CSS"]],
  ["AI/ML Engineer", "ai-ml-engineer", "Artificial Intelligence", "Expression of Interest", "Flexible", "Explore applied AI systems and responsible product integrations.", ["Python", "Machine Learning", "LLMs"]],
  ["Cybersecurity Engineer", "cybersecurity-engineer", "Security", "Expression of Interest", "Flexible", "Contribute to application security and risk analysis.", ["Application Security", "Threat Modeling", "Risk Analysis"]],
  ["UI/UX Designer", "ui-ux-designer", "Design", "Expression of Interest", "Flexible", "Design clear, accessible and useful digital experiences.", ["Figma", "User Research", "Prototyping"]],
  ["Research Intern", "research-intern", "Research", "Expression of Interest", "Flexible", "Support research on AI, security and software engineering.", ["Research", "Technical Writing", "AI or Security"]]
];

export function seedJobs(db) {
  const insert = db.prepare(`
    INSERT INTO jobs (title, slug, department, type, mode, description, requirements_json, status, accepting_applications)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'active', 1)
    ON CONFLICT(slug) DO NOTHING
  `);
  const transaction = db.transaction(() => {
    for (const [title, slug, department, type, mode, description, requirements] of seedJobData) {
      insert.run(title, slug, department, type, mode, description, JSON.stringify(requirements));
    }
  });
  transaction();
}

export async function bootstrapAdmin(db, config) {
  if (!config.adminEmail || !config.adminPassword) return;
  const existing = db.prepare("SELECT id FROM admins WHERE email = ?").get(config.adminEmail.toLowerCase());
  if (existing) return;
  const passwordHash = await bcrypt.hash(config.adminPassword, 12);
  db.prepare(`
    INSERT INTO admins (email, full_name, password_hash)
    VALUES (?, ?, ?)
  `).run(config.adminEmail.toLowerCase(), config.adminName, passwordHash);
}

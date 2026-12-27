import { ArrowUpRight, Database, LayoutTemplate, MessageSquare, Briefcase } from 'lucide-react';

const projects = [
  {
    title: "LeadFlow AI",
    role: "Base for a WhatsApp sales assistant (early version)",
    icon: <MessageSquare size={20} className="text-accent" />,
    problem: "Shops that sell on WhatsApp can lose leads when follow-up depends on memory.",
    approach: "Started with the records a sales assistant needs: customers, conversations, messages and leads.",
    solution: "A server that receives WhatsApp messages and saves the customer, the conversation and the lead. The AI replies are planned, not built yet.",
    impact: "Early version. No business is using it yet.",
    tech: ["TypeScript", "Fastify", "PostgreSQL", "Drizzle ORM"]
  },
  {
    title: "Victor's LinkedIn Engine",
    role: "Writing workspace for my own posts",
    icon: <LayoutTemplate size={20} className="text-accent" />,
    problem: "AI drafts can sound generic, and they can make things up.",
    approach: "A 9-stage process that interviews me first and questions weak ideas before anything is drafted.",
    solution: "A workspace that can use different AI models, keeps context during a session, and needs my approval before a post is scheduled.",
    impact: "Built for my own posts. I haven't measured its effect.",
    tech: ["React", "LLM APIs (Anthropic/Gemini)", "Publora API", "Context Engineering"]
  },
  {
    title: "McDaves Company Brain",
    role: "Shared knowledge base for McDaves Opticals",
    icon: <Database size={20} className="text-accent" />,
    problem: "Prices, decisions and ways of working were spread across chats, files and memory.",
    approach: "Sorted what the business knows into facts, policies and procedures, each kept with its source.",
    solution: "A knowledge base with a full history of changes, which AI agents read before they work, plus a private admin app for orders and products.",
    impact: "In use at McDaves, where I run technology and data. It doesn't manage stock.",
    tech: ["Next.js", "Supabase", "React", "PostgreSQL", "Knowledge Architecture"]
  },
  {
    title: "Struxel",
    role: "Project tracker for engineering teams",
    icon: <Briefcase size={20} className="text-accent" />,
    problem: "It's hard to see how an engineering project is going when its tasks live in different places.",
    approach: "Put projects, stages, tasks and people in one place.",
    solution: "A web app with projects, stages, tasks, roles and a log of changes.",
    impact: "Built. No team is using it yet.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"]
  }
];

export default function Projects() {
  return (
    <section id="systems" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-4">What I've Built</h2>
        <p className="text-gray-400 max-w-2xl text-lg">
          Systems I've built, with where each one stands today.
        </p>
      </div>

      <div className="space-y-8">
        {projects.map((project, idx) => (
          <div key={idx} className="bg-card border border-border p-8 rounded-xl hover:border-gray-700 transition-colors group">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-background rounded-lg border border-border">
                  {project.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <span className="text-sm font-medium text-accent">{project.role}</span>
                </div>
              </div>
              <ArrowUpRight size={20} className="text-gray-600 group-hover:text-white transition-colors" />
            </div>

            <div className="space-y-4 text-sm text-gray-300 mb-6">
              <div><strong className="text-white">The Problem:</strong> {project.problem}</div>
              <div><strong className="text-white">The Approach:</strong> {project.approach}</div>
              <div><strong className="text-white">The Solution:</strong> {project.solution}</div>
              <div><strong className="text-white">Where it stands:</strong> {project.impact}</div>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="text-xs font-medium text-gray-400 bg-background border border-border px-2 py-1 rounded">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

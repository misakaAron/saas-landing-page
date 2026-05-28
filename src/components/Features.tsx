import { Workflow, Zap, Shield, BarChart3, Globe, Users } from 'lucide-react'

const features = [
  {
    icon: Workflow,
    title: 'Visual Workflow Builder',
    desc: 'Drag and drop to create complex automations. Connect any app in minutes, not days.',
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    icon: Zap,
    title: 'AI-Powered Triggers',
    desc: 'Smart triggers that learn from your patterns and suggest optimizations automatically.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II certified. End-to-end encryption with role-based access control.',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    desc: 'Track every automation with detailed metrics. See exactly how much time you are saving.',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    icon: Globe,
    title: '200+ Integrations',
    desc: 'Connect Slack, Gmail, Notion, Salesforce, and hundreds more with one click.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    desc: 'Share workflows, set permissions, and build automations together with your team.',
    color: 'bg-pink-100 text-pink-600',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Everything You Need to{' '}
            <span className="gradient-text">Scale</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to automate your entire workflow, from simple tasks to complex business processes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center mb-5`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
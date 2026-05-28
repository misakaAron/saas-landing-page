import { ArrowRight, Play, CheckCircle } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
            <span>Now with AI-powered automation</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Automate Your{' '}
            <span className="gradient-text">Workflow</span>
            <br />With Intelligence
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            FlowAI connects your tools, automates repetitive tasks, and gives you back hours every week.
            No code required. Just results.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href="#pricing" className="gradient-bg text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition-all hover:scale-105 inline-flex items-center space-x-2">
              <span>Start Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <button className="flex items-center space-x-2 text-gray-700 px-8 py-4 rounded-full text-lg font-medium border-2 border-gray-200 hover:border-gray-300 transition-all">
              <Play className="w-5 h-5" />
              <span>Watch Demo</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
            {['No credit card required', '14-day free trial', 'Cancel anytime'].map(t => (
              <span key={t} className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>{t}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Dashboard mockup */}
        <div className="mt-20 max-w-5xl mx-auto animate-slide-up">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="bg-gray-50 px-6 py-3 flex items-center space-x-2 border-b">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-4 text-sm text-gray-400">FlowAI Dashboard</span>
            </div>
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { label: 'Tasks Automated', value: '12,847', color: 'bg-indigo-500' },
                  { label: 'Hours Saved', value: '3,421', color: 'bg-purple-500' },
                  { label: 'Active Workflows', value: '247', color: 'bg-pink-500' },
                ].map(stat => (
                  <div key={stat.label} className="bg-gray-50 rounded-xl p-6">
                    <div className={`w-3 h-3 ${stat.color} rounded-full mb-3`} />
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="font-semibold">Recent Automations</p>
                  <span className="text-sm text-indigo-500">View all</span>
                </div>
                <div className="space-y-3">
                  {[
                    { name: 'Invoice Processing', time: '2 min ago', status: 'Success' },
                    { name: 'Email Campaign', time: '15 min ago', status: 'Success' },
                    { name: 'Data Sync', time: '1 hour ago', status: 'Running' },
                  ].map(item => (
                    <div key={item.name} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-400">{item.time}</p>
                      </div>
                      <span className={`text-sm px-3 py-1 rounded-full ${
                        item.status === 'Success' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`}>{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
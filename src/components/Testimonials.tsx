import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at TechVentures',
    content: 'FlowAI saved our team 40+ hours per week. The visual builder made it easy for non-technical team members to create automations.',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Founder at GrowthLab',
    content: 'We tried Zapier, Make, and others. FlowAI is the only one that handles our complex multi-step workflows without breaking.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Operations Lead at ScaleUp',
    content: 'The AI suggestions are genuinely useful. It spotted inefficiencies in our pipeline that we had missed for months.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Trusted by{' '}
            <span className="gradient-text">Thousands</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See why teams choose FlowAI to automate their most critical workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(t => (
            <div key={t.name} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="flex mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">"{t.content}"</p>
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
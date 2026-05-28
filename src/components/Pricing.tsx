import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '29',
    desc: 'Perfect for individuals getting started with automation.',
    features: ['5 active workflows', '100 tasks/month', 'Basic integrations', 'Email support', '7-day history'],
    popular: false,
  },
  {
    name: 'Professional',
    price: '79',
    desc: 'For growing teams that need advanced automation.',
    features: ['Unlimited workflows', '10,000 tasks/month', 'All integrations', 'Priority support', '30-day history', 'Team collaboration', 'Custom triggers'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '199',
    desc: 'For organizations with complex automation needs.',
    features: ['Everything in Pro', 'Unlimited tasks', 'SSO & SAML', 'Dedicated support', 'Unlimited history', 'Custom integrations', 'SLA guarantee', 'On-premise option'],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Simple,{' '}
            <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start free for 14 days. No credit card required. Upgrade when you are ready.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map(plan => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 border-2 transition-all duration-300 hover:shadow-xl ${
                plan.popular
                  ? 'border-indigo-500 shadow-lg scale-105'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 gradient-bg text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-gray-500 text-sm mb-6">{plan.desc}</p>

              <div className="mb-6">
                <span className="text-5xl font-bold">${plan.price}</span>
                <span className="text-gray-500">/month</span>
              </div>

              <a
                href="#"
                className={`block text-center py-3 rounded-xl font-semibold transition-all mb-8 ${
                  plan.popular
                    ? 'gradient-bg text-white hover:opacity-90'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                Get Started
              </a>

              <ul className="space-y-3">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center space-x-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
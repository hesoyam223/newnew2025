import { Bot, Globe, Settings } from 'lucide-react';

const services = [
  {
    icon: Bot,
    title: 'AI Automation Setup',
    description: 'Automate repetitive business tasks and integrate software tools to streamline workflows.',
  },
  {
    icon: Globe,
    title: 'Website & Landing Page Design',
    description: 'Clean, conversion-focused websites and landing pages tailored to business objectives. We offer a 48-hour express website creation service.',
  },
  {
    icon: Settings,
    title: 'Workflow Optimization & Systems Consulting',
    description: 'Analysis and redesign of internal business processes to make work faster and simpler.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">What We Do</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-black hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black transition-colors">
                  <Icon className="w-7 h-7 text-black group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

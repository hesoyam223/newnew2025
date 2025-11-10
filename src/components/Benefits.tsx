import { CheckCircle } from 'lucide-react';

const benefits = [
  'Reduce manual workload',
  'Improve customer response times',
  'Create more predictable operations',
  'Systems built to scale as your business grows',
];

export default function Benefits() {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Why Work With Us</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start space-x-4 bg-white p-6 rounded-xl">
              <CheckCircle className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1" />
              <p className="text-lg text-gray-700">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CTA() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-gray-900 to-slate-800 rounded-3xl p-16">
        <h2 className="text-4xl font-bold text-white mb-8">Ready to Improve Your Workflow?</h2>
        <button
          onClick={() => scrollToSection('contact')}
          className="bg-white text-black px-10 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg"
        >
          Book a Free Consultation
        </button>
      </div>
    </section>
  );
}

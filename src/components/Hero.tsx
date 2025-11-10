export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Smarter Systems. Faster Workflows.
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We help businesses automate processes, integrate tools, and streamline daily operations using efficient digital systems and AI-driven solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-black text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors font-medium text-lg"
              >
                Book a Consultation
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="bg-white text-black px-8 py-4 rounded-lg border-2 border-black hover:bg-gray-50 transition-colors font-medium text-lg"
              >
                View Services
              </button>
            </div>
          </div>

          <div className="relative">
            <img src="/src/assets/6e2a1ec8-0494-43f9-b10f-d0318b2b78dc.png" alt="Robot automation illustration" className="w-full h-auto rounded-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

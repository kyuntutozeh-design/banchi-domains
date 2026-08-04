export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
          <h1 className="text-3xl font-bold">
            Banchi Domains
          </h1>

          <nav className="space-x-6">
            <a href="#" className="hover:text-yellow-300">Home</a>
            <a href="#" className="hover:text-yellow-300">Domains</a>
            <a href="#" className="hover:text-yellow-300">Hosting</a>
            <a href="#" className="hover:text-yellow-300">Business Email</a>
            <a href="#" className="hover:text-yellow-300">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center py-24 bg-white">

        <h2 className="text-5xl font-bold text-gray-900">
          Find Your Perfect Domain Name
        </h2>

        <p className="mt-6 text-xl text-gray-600">
          Register domains, build websites, host your business online and grow with AI.
        </p>

        <div className="mt-10 flex justify-center">

          <input
            type="text"
            placeholder="Search your domain..."
            className="border p-4 rounded-l-lg w-96"
          />

          <button className="bg-blue-700 text-white px-8 rounded-r-lg hover:bg-blue-900">
            Search
          </button>

        </div>

      </section>

      {/* Services */}

      <section className="py-20">

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h3 className="text-2xl font-bold">🌐 Domains</h3>
            <p className="mt-4">
              Register .com, .org, .net, .ng and hundreds more.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h3 className="text-2xl font-bold">☁ Hosting</h3>
            <p className="mt-4">
              Fast and secure web hosting for businesses.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h3 className="text-2xl font-bold">📧 Business Email</h3>
            <p className="mt-4">
              Professional email addresses for your company.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h3 className="text-2xl font-bold">🤖 AI Website Builder</h3>
            <p className="mt-4">
              Build your website with AI in just a few minutes.
            </p>
          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-blue-900 text-white text-center py-8">

        <p>
          © 2026 Banchi Domains. All Rights Reserved.
        </p>

      </footer>

    </main>
  );
}
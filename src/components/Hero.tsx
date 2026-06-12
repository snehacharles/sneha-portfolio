export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="text-center px-6">

        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Hi, I'm
          <span className="text-blue-600"> Sneha Charles</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 mb-6">
          AI & Data Science Student
        </p>

        <p className="max-w-2xl mx-auto text-gray-500 mb-8">
          Passionate about Artificial Intelligence,
          Machine Learning, Data Analytics and
          Software Development.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">

          <a
            href="#projects"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:scale-105 transition"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition"
          >
            Download Resume
          </a>

        </div>

      </div>

    </section>
  );
}
export default function Projects() {
  const projects = [
    {
      title: "AI Resume Analyzer",
      desc: "Analyzes resumes using NLP and provides feedback.",
      tech: "Python, NLP, Machine Learning",
    },
    {
      title: "Student Management System",
      desc: "Manage student records efficiently.",
      tech: "Java, MySQL",
    },
    {
      title: "Portfolio Website",
      desc: "Personal portfolio built using modern web technologies.",
      tech: "Next.js, Tailwind CSS",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition"
          >
            <h3 className="text-2xl font-semibold mb-3">
              {project.title}
            </h3>

            <p className="text-gray-600 mb-4">
              {project.desc}
            </p>

            <p className="font-medium text-blue-600">
              {project.tech}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

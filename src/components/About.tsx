import { GraduationCap, Code, Palette, Zap } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'React.js', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'Tailwind CSS', level: 95 },
    { name: 'JavaScript', level: 90 },
    { name: 'HTML/CSS', level: 95 },
    { name: 'Node.js', level: 75 },
    { name: 'Git', level: 85 },
    { name: 'Responsive Design', level: 90 },
  ];

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      year: '2023 - 2026',
      icon: GraduationCap,
    },
     {
      degree: 'Bachelor of Science in Computer Science',
      school: 'Board Of Technical Education Uttar Pradesh',
      year: '2020 - 2023',
      icon: GraduationCap,
    },
  ];

  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Creating beautiful and intuitive user interfaces',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing applications for speed and efficiency',
    },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900 dark:text-white">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
               Frontend Developer with 1 year of industrial training experience building responsive, user-friendly web interfaces using HTML, CSS, and modern JavaScript frameworks.
                Passionate about writing clean, maintainable code, continuous learning, and collaborating with cross-functional teams to deliver high-quality frontend solutions.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
             Hands-on expertise in developing reusable components, implementing responsive designs, and optimizing performance to enhance user experience.  Strong experience with API-first development, backend architecture, and seamless front-end integration. 
              </p>

              <div className="pt-4">
                {education.map((edu, index) => {
                  const Icon = edu.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-4 mt-2 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 transition-colors duration-300"
                    >
                      <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                        <Icon className="text-blue-600 dark:text-blue-400" size={24} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {edu.degree}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">{edu.school}</p>
                        <p className="text-gray-500 dark:text-gray-500 text-sm">{edu.year}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
                  Skills
                </h3>
                <div className="space-y-4">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-700 dark:text-gray-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="p-3 bg-white dark:bg-gray-900 rounded-lg w-fit mb-4">
                    <Icon className="text-blue-600 dark:text-blue-400" size={28} />
                  </div>
                  <h4 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                    {highlight.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">{highlight.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

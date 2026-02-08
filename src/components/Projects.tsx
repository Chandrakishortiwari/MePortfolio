import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  techStack: string[];
  liveLink: string;
  githubLink: string;
  image: string;
}

const Projects = () => {
  const projects: Project[] = [
  {
    title: 'Bug Tracker – Bugs Watch My Product',
    description:
      'A web-based bug tracking application designed to help teams report, track, and manage bugs efficiently throughout the product development lifecycle.',
    techStack: [
      'ReactJS',
      'Express.js',
      'NodeJS',
      'Tailwind CSS',
      'Axios',
      'Yup',
      'MySQL',
      'HTML5',
      'CSS',
    ],
    liveLink: 'https://bugs.watchmyproduct.com/',
    githubLink: '',
    image:
      'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'BookMyGhar – Airoli Living',
    description:
      'A rental platform that helps users find and book PGs and hostels based on location, budget, and amenities with a smooth and intuitive user experience.',
    techStack: [
      'ReactJS',
      'Tailwind CSS',
      'Axios',
      'Yup',
      'PHP',
      'CodeIgniter',
      'MySQL',
      'HTML5',
      'CSS',
    ],
    liveLink: 'https://bookmyghar.co.in/',
    githubLink: '',
    image:
      'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Oxo Stay',
    description:
      'A platform to discover, compare, and book PGs, hostels, and co-living spaces with transparent pricing, digital rent payment, and flexible stay options.',
    techStack: ['Next.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS'],
    liveLink: 'https://oxostay.com/',
    githubLink: '',
    image:
      'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'CoLiving Spaces',
    description:
      'A marketing-focused landing page built to generate leads for flat and co-living accommodations through clean UI and strong call-to-action sections.',
    techStack: ['Next.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS'],
    liveLink: 'https://colivingspaces.in/',
    githubLink: '',
    image:
      'https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'SSR Stay',
    description:
      'A web platform that allows users to search and book PGs, hostels, and rental rooms with responsive design and optimized performance.',
    techStack: ['Next.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS'],
    liveLink: 'https://ssrstays.in/',
    githubLink: '',
    image:
      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Orange Stay',
    description:
      'A booking platform for PGs, hostels, and rental rooms featuring dynamic listings, filtering, search, and optimized frontend performance.',
    techStack: ['Next.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS'],
    liveLink: 'https://orangestays.in/',
    githubLink: '',
    image:
      'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Atoma Health Service',
    description:
      'A health-focused digital service platform providing health tips, tele-doctor guidance, and value-added services for Afghan users.',
    techStack: [
      'React.js',
      'Tailwind CSS',
      'Axios',
      'PHP',
      'CodeIgniter',
      'MySQL',
      'JavaScript',
      'HTML5',
      'CSS',
    ],
    liveLink: 'https://healthcare.atoma.com.af/',
    githubLink: '',
    image:
      'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Pixabay Clone',
    description:
      'A self-learning React project that allows users to search and browse images using the Pixabay API with a responsive gallery layout.',
    techStack: [
      'React.js',
      'Tailwind CSS',
      'Material UI',
      'Axios',
      'JavaScript',
      'HTML5',
      'CSS',
    ],
    liveLink: 'https://pixabay-clone-pearl.vercel.app/',
    githubLink: '',
    image:
      'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Movie-Zone',
    description:
      'A React-based movie browsing application that allows users to search, explore popular movies, and view detailed movie information using a public API.',
    techStack: [
      'React.js',
      'Tailwind CSS',
      'Axios',
      'Material UI',
      'JavaScript',
      'HTML5',
      'CSS',
    ],
    liveLink: 'https://movie-zone-iota.vercel.app/',
    githubLink: '',
    image:
      'https://images.pexels.com/photos/7991318/pexels-photo-7991318.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];


  return (
    <section
      id="projects"
      className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900 dark:text-white">
            Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  {projects.map((project, index) => (
    <div
      key={index}
      className="group bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col"
    >
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
            {project.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.map((tech, techIndex) => (
              <span
                key={techIndex}
                className="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-auto">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600 dark:hover:border-blue-400 dark:hover:text-blue-400 transition-colors duration-300"
            >
              <Github size={16} />
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  ))}
</div>

        </div>
      </div>
    </section>
  );
};

export default Projects;

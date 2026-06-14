import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";
import project6 from "../assets/project6.png";

const Projects = ({ darkMode }) => {
  const projects = [
    {
      id: 1,
      title: "Car Rental System",
      desc: "Explore the world of car rentals with the Car Rental System, a Java-based console application designed to simulate real-life vehicle rentals while providing a hands-on learning experience. This project utilizes object-oriented principles to manage cars, customers, and rental transactions seamlessly.",
      image: project1,
      tags: ["Java, OOPs"],
      links: "https://github.com/JasvanthMajjari/Car-Rental-System",
      code: "https://github.com/JasvanthMajjari/Car-Rental-System",
    },

    {
      id: 2,
      title: "SkyCast Application",
      desc: "SkyCast is a simple, modern weather forecasting web application built using HTML, CSS, and JavaScript, enhanced with Bootstrap and Bootstrap Icons. It fetches real-time weather data using the OpenWeatherMap API.",
      image: project2,
      tags: ["HTML, CSS, JavaScript, Bootstrap"],
      links: "https://sky-cast-application.vercel.app/",
      code: "https://github.com/JasvanthMajjari/SkyCast_Application",
    },

    {
      id: 3,
      title: "Email Subscription using Google Sheets",
      desc: "This is a simple Coming Soon landing page that allows users to subscribe with their email addresses. Submissions are sent directly to Google Sheets using form-to-google-sheets. This project is a minimal and modern Coming Soon webpage featuring an email subscription form. Built with vanilla HTML, CSS, and JavaScript, and styled using Bootstrap Icons, it allows visitors to subscribe for updates. Submitted emails are stored directly into a connected Google Sheet via Google Apps Script, eliminating the need for a traditional backend or database.",
      image: project3,
      tags: ["HTML, CSS, JavaScript, Bootstrap"],
      links: "https://emai-subscription-using-google-shee.vercel.app/",
      code: "https://github.com/JasvanthMajjari/Emai-Subscription-using-Google-Sheets",
    },

    {
      id: 4,
      title: "Text to Voice Convertor",
      desc: "A simple and responsive web application that converts text into speech using the Web Speech API. Users can type any text, choose a voice, and listen to the output instantly with one click. Built using HTML, CSS, and JavaScript, this project runs directly in the browser without any external libraries or backend. It helps understand how browser speech features work and is useful for basic text-to-speech needs like reading or learning pronunciation.",
      image: project4,
      tags: ["HTML, CSS, JavaScript"],
      links: "https://text-voice-convertor.vercel.app/",
      code: "https://github.com/JasvanthMajjari/Text-Voice-Convertor",
    },

    {
      id: 5,
      title: "Image Search Engine",
      desc: "A simple and responsive image search engine built using HTML, CSS, and JavaScript that fetches high-quality images from the Unsplash API based on user search queries. Users can enter any keyword and instantly view a clean, organized grid of relevant images. It also includes a “Show More” feature to dynamically load additional results without refreshing the page, ensuring a smooth browsing experience. This project demonstrates API integration, asynchronous JavaScript, and dynamic DOM manipulation, making it a practical example of a real-world frontend application.",
      image: project5,
      tags: ["HTML, CSS, JavaScript"],
      links: "https://image-search-engine-gold-nine.vercel.app/",
      code: "https://github.com/JasvanthMajjari/Image-Search-Engine",
    },

    {
      id: 6,
      title: "Real Estate Management System",
      desc: "A modern and feature-rich full-stack Real Estate web application developed using the MERN Stack. This platform enables users to explore, search, wishlist, and communicate about properties in real-time through a responsive and interactive user interface. The project is designed with scalable architecture and integrates multiple modern technologies including secure authentication, cloud-based image management, real-time communication, online APIs, and advanced property management features.",
      image: project6,
      tags: ["ReactJs, NodeJs, ExpressJs, TailwindCSS, TypeScript, MongoDB"],
      links: "https://real-estate-management-system-lemon.vercel.app/",
      code: "https://github.com/JasvanthMajjari/RealEstate-Management-System",
    },
  ];
  return (
    <section
      id="projects"
      style={{
        backgroundColor: darkMode ? "#111827" : "#f9fafb",
      }}
      className="relative py-24"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-10" data-aos="fade-up">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-3"
            style={{
              color: darkMode ? "white" : "#1f2937",
            }}
          >
            My{" "}
            <span
              style={{
                background: "linear-gradient(to right, #f97316, #f59e0b)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Projects
            </span>
          </h2>
          <p
            className="max-w-xl mx-auto"
            style={{
              color: darkMode ? "#d1d5db" : "#6b7280",
            }}
          >
            A collection of projects that demonstrate my experience with the
            MERN stack, Java, and modern web technologies. These projects
            highlight my ability to transform ideas into functional and
            user-friendly applications.
          </p>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-2
        lg:grid-cols-3 gap-5 mb-12"
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              style={{
                background: darkMode
                  ? "linear-gradient(to right, #1f2937, #111827)"
                  : "linear-gradient(to right, #ffffff, #f9fafb)",
                borderColor: darkMode ? "#374151" : "#e5e7eb",
              }}
              className="group rounded-xl border duration-300
              hover:border-orange-500/50 transition-all"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="h-36 overflow-hidden rounded-t-xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover
                group-hover:scale-110 transition-transform
                duration-500"
                />
              </div>
              <div className="p-4">
                <h3
                  className="text-lg font-bold mb-2"
                  style={{
                    color: darkMode ? "white" : "#1f2937",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-sm mb-3"
                  style={{
                    color: darkMode ? "#d1d5db" : "#6b7280",
                  }}
                >
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      style={{
                        backgroundColor: darkMode ? "#374151" : "#f3f4f6",
                        color: darkMode ? "#d1d5db" : "#4b5563",
                      }}
                      className="px-2 py-1 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <a
                    href={project.code}
                    target="_blank"
                    style={{
                      backgroundColor: darkMode ? "#374151" : "#f3f4f6",
                      color: darkMode ? "white" : "#374151",
                    }}
                    className="flex-1 flex items-center
                  justify-center gap-1.5 px-3 py-2
                  text-sm rounded-lg hover:opacity-90
                  transition-colors"
                    data-aos="zoom-in"
                    data-aos-delay="300"
                  >
                    <FaGithub className="text-sm" />
                    <span>Code</span>
                  </a>
                  {/*Demo*/}
                  <a
                    href={project.links}
                    target="blank"
                    style={{
                      background: "linear-gradient(to right, #f97316, #f59e0b)",
                    }}
                    className="flex-1 flex items-center
                  justify-center gap-1.5 px-3 py-2 text-white
                  text-sm rounded-lg hover:shadow-lg
                  hover:shadow-orange-500/25 transition-all"
                    data-aos="zoom-in"
                    data-aos-delay="300"
                  >
                    <FaExternalLinkAlt className="text-sm" />
                    <span>Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a
            href="https://github.com/JasvanthMajjari?page=1&tab=repositories"
            target="_blank"
            style={{
              background: "linear-gradient(to right, #f97316, #f59e0b)",
            }}
            className="inline-flex items-center font-semibold
                  gap-2 px-7 py-4 text-white
                  text-sm rounded-full hover:shadow-lg
                  hover:shadow-orange-500/25 transition-all"
            data-aos="zoom-in"
            data-aos-delay="300"
          >
            <FaGithub />
            <span>View All Projects</span>
            <FaExternalLinkAlt />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

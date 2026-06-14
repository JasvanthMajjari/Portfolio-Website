import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook.png";
import github from "../assets/github.png";
import leetcode from "../assets/leetcode.png";
import hackerrank from "../assets/hackerrank.png";
import cv from "../assets/Jasvanth Kumar Majjari Resume.pdf";
import { DownloadIcon, Mail } from "lucide-react";
import hero from "../assets/hero.png";
import hi from "../assets/hi.png";
import { TypeAnimation } from "react-type-animation";

const Hero = ({ darkMode }) => {
  const socialIcons = [
    {
      icon: instagram,
      alt: "Instagram",
      link: "https://www.instagram.com/jasvanth_majjari/",
    },
    {
      icon: facebook,
      alt: "facebook",
      link: "https://www.facebook.com/jasvanth.majjari",
    },
    {
      icon: github,
      alt: "github",
      link: "https://github.com/JasvanthMajjari/",
    },
    {
      icon: leetcode,
      alt: "leetcode",
      link: "https://leetcode.com/u/MajjariJasvanthKumar/",
    },
    {
      icon: hackerrank,
      alt: "hackerrank",
      link: "https://www.hackerrank.com/profile/majjari970",
    },
  ];

  const darkTheme = {
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    buttonSecondary:
      "text-white border-2 border-orange-500 hover:bg-orange-600",
    decorativeCircel: "bg-orange-500 opacity-10",
  };

  const lightTheme = {
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-700",
    buttonSecondary:
      "text-gray-800 border-2 border-orange-500 hover:bg-orange-500 hover:text-white",
    decorativeCircel: "bg-orange-400 opacity-20",
  };

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <div className="relative overflow-hidden min-h-screen flex flex-col">
      <section
        id="home"
        data-aos="fade-up"
        data-aos-delay="250"
        className="body-font z-10"
      >
        <div
          className="container mx-auto flex 
        px-4 sm:px-8 lg:px-14 py-12 lg:py-14 flex-col 
        lg:flex-row items-center justify-center gap-12 lg:mt-14 mt-14"
        >
          <div
            className="lg:w-1/2 w-full flex flex-col items-center 
         lg:items-start text-center lg:text-left mb-12 lg:mb-0"
          >
            <div
              className="flex justify-center lg:justify-start
          gap-4 sm:gap-6 mb-6 sm:mb-7 w-full"
            >
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  data-aos-delay={`${400 + index * 100}`}
                  className="transform hover:scale-110 transition-transform duration-300"
                >
                  <img
                    src={social.icon}
                    alt={social.alt}
                    className={`w-8 h-8 sm:w-10 sm:h-10
                  object-contain ${darkMode ? "" : "filter brightness-75"}`}
                  />
                </a>
              ))}
            </div>
            <div
              className="inline-block px-4 py-2 mb-4 rounded-full
  bg-orange-100 text-orange-600 font-medium"
            >
              Open to Software Developer Opportunities
            </div>
            <h1
              className={`title-font text-3xl sm:text-4xl
            lg:text-5xl mb-4 font-bold ${theme.textPrimary}`}
              data-aos="fade-up"
              data-aos-delay="500"
            >
              Hi, I'm <span className="text-orange-500">Jasvanth KM</span>
            </h1>
            <h2
              className={`text-xl sm:text-2xl lg:text-3xl font-semibold  mb-4
                transition-all duration-500 text-black dark:text-white`}
            >
              <TypeAnimation
                sequence={[
                  "Frontend Developer",
                  3000,
                  "React Developer",
                  3000,
                  "UI Developer",
                  3000,
                  "Java Full Stack Developer",
                  3000,
                  "MERN Stack Developer",
                  3000,
                  "Full Stack Developer",
                  3000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </h2>
            <p
              className={`mb-6 sm:mb-8 leading-relaxed max-w-md
             sm:max-w-lg ${theme.textSecondary}`}
              data-aos="fade-up"
              data-aos-delay="600"
            >
              Computer Science graduate specializing in Full Stack Development.
              Skilled in Java, Spring Boot, React.js, Node.js, MySQL, Oracle
              SQL, and MongoDB. I enjoy building secure, responsive, and
              high-performance applications that solve real-world problems and
              deliver exceptional user experiences.
            </p>
            {/*Button*/}
            <div className="w-full pt-4 sm:pt-6">
              <div
                className="flex flex-col sm:flex-row justify-center
             lg:justify-start gap-3 sm:gap-4"
                data-aos="fade-up"
                data-aos-delay="700"
              >
                <a href={cv} download className="w-full sm:w-auto">
                  <button
                    className="w-full sm:w-auto
                inline-flex items-center justify-center text-white
                bg-linear-to-r from-orange-500 to-amber-500 border-0
                py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgb(255,165,0,0.7)]
                rounded-full text-base sm:text-lg font-semibold transition-all
                duration-300 transform"
                  >
                    <DownloadIcon className="w-4 h-4 sm:h-5 sm:w-5 mr-2" />
                    Download CV
                  </button>
                </a>
                <a href="#contact" className="w-full sm:w-auto">
                  <button
                    className={`w-full sm:w-auto inline-flex
                 items-center ${theme.buttonSecondary} justify-center 
                 border-0 py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgb(255, 165,0,0.7)] 
                 rounded-full text-base sm:text-lg font-semibold transition-all
                 duration-300 transform`}
                  >
                    <Mail className="w-4 h-4 sm:h-5 sm:w-5 mr-2" />
                    Contact Me
                  </button>
                </a>
              </div>
            </div>
          </div>
          {/*Image*/}
          <div
            className="lg:w-1/2 w-full max-w-md lg:max-w-lg mt-8
          lg:mt-0 flex justify-center"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <div className="relative w-4/5 sm:w-3/4 lg:w-full">
              <div className="relative overflow-hidden">
                <img
                  src={hero}
                  alt="Hero Image"
                  className="w-100 h-auto object-cover rounded-2xl
                   transform hover:scale-105 
                  transition-all duration-500"
                />
              </div>
              <img
                src={hi}
                alt="Hi Image"
                className="absolute top-2 sm:-top-4 left-12
              sm:left-20 w-14 h-14 sm:w-20 sm:h-20 object-contain
              animate-bounce opacity-90 z-10"
              />
            </div>
          </div>
        </div>
        <div
          className={`absolute -top-20 -left-20 w-40 h-40
        sm:w-64 sm:h-64 ${theme.decorativeCircel} rounded-full
        mix-blend-multiply filter blur-3xl opacity-10
        animate-pulse delay-1000 hidden sm:block`}
        ></div>
      </section>
    </div>
  );
};

export default Hero;

import { motion } from "motion/react";
import { useInView } from "@/app/hooks/useInView";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  gradient: string;
}

const projects: Project[] = [
  {
    title: "Xpenso",
    description: "Built a responsive daily expense tracker with React.js, offline support via IndexedDB, weekly expense storage, and live deployment on Vercel.",
    tech: ["React", "IndexedDB", "Vercel"],
    liveUrl: "https://xpenso-vs.vercel.app/",
    githubUrl: "https://github.com/vishwas-sanyal/Expense-Track.git",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "WebTor",
    description: "Built a BitTorrent client with core P2P networking, peer discovery, parallel connections, chunk-based downloads, real-time progress tracking, and a web-based management interface.",
    tech: ["React", "Node.js", "Socket.io", "Express.js"],
    liveUrl: "https://web-tor-ten.vercel.app/",
    githubUrl: "https://github.com/vishwas-sanyal/WebTor.git",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "WebMeet",
    description: "Developed a real-time video calling web app using Socket.IO, a Node.js backend deployed on Render, and a React.js frontend for smooth communication.",
    tech: ["React", "Node.js", "Socket.io", "Express.js", "Render"],
    liveUrl: "https://web-meet-app.vercel.app/",
    githubUrl: "https://github.com/vishwas-sanyal/WebMeet.git",
    gradient: "from-orange-500 to-yellow-500",
  },
  {
    title: "Virtual Jazz",
    description: "Built an offline gesture-controlled virtual instrument app using Python, OpenCV, and MediaPipe to play drums, guitar, and piano via webcam hand tracking.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    // liveUrl: "#",
    githubUrl: "https://github.com/vishwas-sanyal/Virtual-Instrument.git",
    gradient: "from-green-500 to-teal-500",
  },
  {
    title: "ASL Detector",
    description: "Built a real-time ASL hand-gesture recognition system using MediaPipe and OpenCV, detecting common signs with live webcam overlay and extensible design.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    // liveUrl: "#",
    githubUrl: "#",
    gradient: "from-indigo-500 to-purple-500",
  },
  // {
  //   title: "Blog CMS",
  //   description: "Content management system with markdown support, SEO optimization, and analytics.",
  //   tech: ["Next.js", "MongoDB", "Vercel"],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   gradient: "from-pink-500 to-rose-500",
  // },
];

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

export default function Experience() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-10"
    >
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="relative bg-[#272a66] rounded-[30px] shadow-[0px_17px_17px_0px_rgba(0,0,0,0.25)] p-6 sm:p-8 lg:p-10 overflow-hidden"
        >
          {/* Header with Resume Button */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <motion.h2
              variants={containerVariants}
              className="font-['Aclonica',sans-serif] text-[#dce2ff] text-2xl sm:text-3xl lg:text-4xl"
            >
              Professional Experience
            </motion.h2>

            <motion.a
              href="https://docs.google.com/document/d/1F6egZrbi39Ki4lNn7dRfofF1YiPV-oVrRrAhiRCvY1A/edit?tab=t.0"
              whileHover={{ scale: 1.05, backgroundColor: "#ffffff" }}
              whileTap={{ scale: 0.95 }}
              target="_blank"
              className="bg-[#f7f6ff] px-6 py-2 rounded-[30px] font-['Aclonica',sans-serif] text-black text-sm sm:text-base hover:shadow-lg transition-all duration-300"
            >
              Resume
            </motion.a>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                custom={index}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative bg-[#f7f6ff] rounded-[30px] shadow-[0px_15px_20px_0px_rgba(0,0,0,0.25)] p-6 overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0px_20px_30px_0px_rgba(0,0,0,0.4)]"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="font-['Aclonica',sans-serif] text-lg sm:text-xl text-black mb-3">
                    {project.title}
                  </h3>

                  <p className="text-sm text-gray-700 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 bg-[#272a66] text-[#dce2ff] rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center gap-1 text-sm text-[#272a66] hover:text-purple-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={16} />
                        <span>Live</span>
                      </motion.a>
                    )}
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center gap-1 text-sm text-[#272a66] hover:text-purple-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Github size={16} />
                        <span>Code</span>
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-[30px] border-2 border-transparent group-hover:border-[#272a66] transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

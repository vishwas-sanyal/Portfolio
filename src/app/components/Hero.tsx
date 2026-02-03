import { motion } from "motion/react";
import { Github, Linkedin, Mail } from "lucide-react";
import me from "./../../imports/Me.jpg"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function Hero() {
  const socialLinks = [
    // { icon: <Globe className="w-full h-full" />, href: "#", label: "Portfolio" },
    { icon: <Github className="w-full h-full" />, href: "https://github.com/vishwas-sanyal", label: "GitHub" },
    { icon: <Linkedin className="w-full h-full" />, href: "https://www.linkedin.com/in/vishwas-sanyal/", label: "LinkedIn" },
    { icon: <Mail className="w-full h-full" />, href: "mailto:vishwassanyal2006@gmail.com", label: "Email" },
  ];

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative min-h-[300px] px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 lg:pt-[50px]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Main Header Container */}
        <motion.div
          variants={itemVariants}
          className="relative bg-[#272a66] rounded-[50px] sm:rounded-[80px] lg:rounded-[100px] shadow-[0px_20px_20px_0px_rgba(0,0,0,0.25)] overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-0 p-6 sm:p-8 lg:p-0 min-h-[200px]">
            {/* Profile Picture */}
            <motion.div
              whileHover={{ scale: 1.40 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex-shrink-0 bg-[#f7f6ff] rounded-full w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] lg:w-[200px] lg:h-[200px] shadow-lg lg:m-0"
            >
              {/* Profile image placeholder */}

              <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-300 to-blue-200"><img src={me} alt="Me" className="rounded-full" /></div>
            </motion.div>

            {/* Name and Title */}
            <div className="flex-1 flex flex-col items-center lg:items-start justify-center text-center lg:text-left lg:ml-8 xl:ml-12">
              <motion.h1
                variants={itemVariants}
                className="font-['Aclonica',sans-serif] text-[#dce2ff] mt-7 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl leading-tight mb-0"
              >
                Vishwas
                <br />
                Sanyal
              </motion.h1>
            </div>

            {/* Bio and Social Links */}
            <div className="flex-1 flex flex-col items-center lg:items-end justify-center gap-4 lg:pr-8 xl:pr-12 max-w-full lg:max-w-[600px]">
              <motion.p
                variants={itemVariants}
                className="font-['Aclonica',sans-serif] text-[#dce2ff] text-sm sm:text-base mt-7 leading-relaxed text-center lg:text-right px-4 lg:px-0"
              >
                {/* I'm a MERN Stack Developer with an unstoppable passion for learning and growing every single day. I love building projects that solve real-world problems and make a real impact. For me, coding isn't just a skill, it's a way to create change. */}
                Final-year BCA student with a strong interest in web development, focused on building practical digital solutions and continuously improving technical skills.

              </motion.p>

              {/* Social Links */}
              <motion.div
                variants={itemVariants}
                className="flex gap-3 sm:gap-4"
              >
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className=" w-[35px] h-[35px] sm:w-[40px] sm:h-[40px] text-white overflow-hidden ml-7 hover:shadow-xl transition-shadow duration-300"
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

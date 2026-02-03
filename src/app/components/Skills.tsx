import { motion } from "motion/react";
import { useInView } from "@/app/hooks/useInView";

const skillsData = {
  "Front-end": ["HTML", "CSS", "JavaScript", "React.js"],
  "Back-end": ["Node.js", "Express.js", "Socket.io", "MongoDB", "Python"],
  "Tools": ["Github", "Figma"],
};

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

const listItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
};

export default function Skills() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-[41px]"
    >
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="relative bg-[#272a66] rounded-[30px] shadow-[0px_17px_17px_0px_rgba(0,0,0,0.25)] p-6 sm:p-8 lg:p-10 min-h-[300px] lg:min-h-[439px]"
        >
          {/* Title */}
          <motion.h2
            variants={containerVariants}
            className="font-['Aclonica',sans-serif] text-[#dce2ff] text-2xl sm:text-3xl lg:text-4xl mb-6 sm:mb-8 text-center lg:text-left"
          >
            Skills
          </motion.h2>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-1">
            {Object.entries(skillsData).map(([category, skills], categoryIndex) => (
              <motion.div
                key={category}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                custom={categoryIndex}
                variants={listItemVariants}
                className="space-y-3"
              >
                <h3 className="font-['Aclonica',sans-serif] text-[#dce2ff] text-lg sm:text-xl mb-3">
                  {category}
                </h3>
                <ul className="space-y-2">
                  {skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skill}
                      custom={categoryIndex * 3 + skillIndex + 3}
                      variants={listItemVariants}
                      className="font-['Aclonica',sans-serif] text-[#dce2ff] text-base sm:text-lg flex items-center gap-2 group"
                    >
                      <motion.span
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.3 }}
                        className="w-2 h-2 bg-[#dce2ff] rounded-full flex-shrink-0"
                      />
                      <motion.span
                        whileHover={{ x: 5, color: "#ffffff" }}
                        transition={{ duration: 0.2 }}
                      >
                        {skill}
                      </motion.span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

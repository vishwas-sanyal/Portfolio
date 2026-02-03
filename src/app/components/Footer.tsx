import { motion } from "motion/react";
import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative px-4 sm:px-6 lg:px-10 py-8">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 text-[#dce2ff] mb-2">
            <span className="font-['Aclonica',sans-serif] text-sm">Made with</span>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              <Heart size={16} className="fill-red-500 text-red-500" />
            </motion.div>
            <span className="font-['Aclonica',sans-serif] text-sm">by Vishwas Sanyal</span>
          </div>
          
          <p className="text-[#dce2ff] text-xs opacity-70">
            © {currentYear} All rights reserved
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

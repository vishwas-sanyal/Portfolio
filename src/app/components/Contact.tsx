import { motion } from "motion/react";
import { useInView } from "./../hooks/useInView";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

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

const formVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

export default function Contact() {
  const { ref, isInView } = useInView({ threshold: 0.2 });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 3000);
  };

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
          className="relative bg-[#272a66] rounded-[30px] shadow-[0px_17px_17px_0px_rgba(0,0,0,0.25)] p-6 sm:p-8 lg:p-12 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Heading */}
            <motion.div
              variants={containerVariants}
              className="text-center lg:text-left"
            >
              <h2 className="font-['Aclonica',sans-serif] text-[#dce2ff] text-4xl sm:text-5xl lg:text-6xl leading-tight">
                Let's
                <br />
                <span className="inline-block ml-0 sm:ml-8 lg:ml-12">get in</span>
                <br />
                <span className="inline-block ml-0 sm:ml-16 lg:ml-24">Touch</span>
              </h2>
            </motion.div>

            {/* Right Side - Form */}
            <div className="w-full max-w-[600px] mx-auto lg:mx-0">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <CheckCircle size={64} className="text-green-400 mb-4" />
                  </motion.div>
                  <p className="font-['Aclonica',sans-serif] text-[#dce2ff] text-xl">
                    Message sent successfully!
                  </p>
                  <p className="text-[#dce2ff] text-sm mt-2 opacity-80">
                    I'll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
                  {/* Name Input */}
                  <motion.div custom={0} variants={formVariants}>
                    <div className="relative">
                      <input
                        {...register("name", {
                          required: "Name is required",
                          minLength: {
                            value: 2,
                            message: "Name must be at least 2 characters",
                          },
                        })}
                        type="text"
                        placeholder="Name"
                        className="w-full bg-[#f7f6ff] rounded-[50px] px-6 sm:px-8 py-3 sm:py-4 font-['Aclonica',sans-serif] text-base sm:text-xl text-[rgba(0,0,0,0.7)] placeholder:text-[rgba(0,0,0,0.5)] focus:outline-none focus:ring-2 focus:ring-[#dce2ff] transition-all duration-300"
                      />
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-300 text-sm mt-2 ml-4"
                        >
                          {errors.name.message}
                        </motion.p>
                      )}
                    </div>
                  </motion.div>

                  {/* Email Input */}
                  <motion.div custom={1} variants={formVariants}>
                    <div className="relative">
                      <input
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address",
                          },
                        })}
                        type="email"
                        placeholder="Email"
                        className="w-full bg-[#f7f6ff] rounded-[50px] px-6 sm:px-8 py-3 sm:py-4 font-['Aclonica',sans-serif] text-base sm:text-xl text-[rgba(0,0,0,0.7)] placeholder:text-[rgba(0,0,0,0.5)] focus:outline-none focus:ring-2 focus:ring-[#dce2ff] transition-all duration-300"
                      />
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-300 text-sm mt-2 ml-4"
                        >
                          {errors.email.message}
                        </motion.p>
                      )}
                    </div>
                  </motion.div>

                  {/* Message Input */}
                  <motion.div custom={2} variants={formVariants}>
                    <div className="relative">
                      <textarea
                        {...register("message", {
                          required: "Message is required",
                          minLength: {
                            value: 10,
                            message: "Message must be at least 10 characters",
                          },
                        })}
                        placeholder="Message"
                        rows={5}
                        className="w-full bg-[#f7f6ff] rounded-[50px] px-6 sm:px-8 py-4 sm:py-5 font-['Aclonica',sans-serif] text-base sm:text-xl text-[rgba(0,0,0,0.7)] placeholder:text-[rgba(0,0,0,0.5)] focus:outline-none focus:ring-2 focus:ring-[#dce2ff] transition-all duration-300 resize-none"
                      />
                      {errors.message && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-300 text-sm mt-2 ml-4"
                        >
                          {errors.message.message}
                        </motion.p>
                      )}
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div custom={3} variants={formVariants} className="flex justify-end">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05, backgroundColor: "#1a1a1a" }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-[#323232] hover:bg-[#1a1a1a] text-white px-8 sm:px-10 py-2 sm:py-3 rounded-[30px] font-['Aclonica',sans-serif] text-sm sm:text-base flex items-center gap-2 shadow-lg transition-all duration-300"
                    >
                      <span>Submit</span>
                      <Send size={16} />
                    </motion.button>
                  </motion.div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

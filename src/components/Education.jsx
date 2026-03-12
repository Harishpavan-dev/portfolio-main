import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import ScrollReveal from "./ui/ScrollReveal";

const educationData = [
  {
    title: "HNDIT",
    institution: "Advanced Technological Institute, Jaffna",
    description:
      "Currently studying HNDIT. Focus on software development, practical IT projects, and advanced coding skills. Expected completion in 2028.",
    courseLink: "http://www.sliate.ac.lk/course/hndit#subjects-and-credits",
    status: "ongoing",
  },
  {
    title: "Software Development (NVQ-04)",
    institution: "College of Technology, Jaffna",
    description:
      "NVQ-04 Program. 7 months of 1-year software development training completed (2025). Focus on practical coding, IT solutions, and development skills.",
    courseLink:
      "https://drive.google.com/file/d/1hU370vVnfMBx8IMmYtODmlwYDJMEosXb/view?usp=sharing",
    status: "partial",
  },
  {
    title: "Trainee - Full Stack Developer",
    institution: "University of Moratuwa",
    description:
      "Online full stack development training program. Ongoing (2025 – Present). Focus on building professional web applications, backend, frontend, and cybersecurity best practices.",
    courseLink: "https://open.uom.lk/fullstack-developer.html",
    status: "ongoing",
  },
  {
    title: "G.C.E. Advanced Level (A/L)",
    institution: "J/Skandavarodaya College, Chunnakam",
    description:
      "Stream: Commerce (ICT, Business Studies, Accounting). Completed in 2024. Focused on IT, business, and accounting skills relevant for professional growth.",
    verificationCode: "V7L87E",
    verificationLink: "https://certificate.doenets.lk/",
    status: "completed",
  },
  {
    title: "G.C.E. Ordinary Level (O/L)",
    institution: "J/Erlalai Sri Murugan Vidyalayam",
    description:
      "Completed in 2022. Acquired fundamental knowledge in IT, mathematics, and commerce subjects.",
    verificationCode: "VF454H",
    verificationLink: "https://certificate.doenets.lk/",
    status: "completed",
  },
];

const statusConfig = {
  ongoing: {
    label: "Ongoing",
    icon: "🎓",
    classes: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30",
    dot: "bg-accent-cyan",
  },
  completed: {
    label: "Completed",
    icon: "✅",
    classes: "bg-primary/10 text-primary border-primary/30",
    dot: "bg-primary",
  },
  partial: {
    label: "Course Attended",
    icon: "📘",
    classes: "bg-accent-amber/10 text-accent-amber border-accent-amber/30",
    dot: "bg-accent-amber",
  },
};

const Education = () => {
  return (
    <section
      id="education"
      className="relative min-h-screen bg-light-bg dark:bg-dark-bg py-24 overflow-hidden"
      aria-label="My Education and Academic Certificates"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-[20%] right-[5%] w-[400px] h-[400px] bg-accent-cyan/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[15%] left-[5%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 space-y-16">

        <SectionHeader
          title="My"
          highlight="Education"
          description="Explore my academic journey, training programs, certifications, and professional courses."
        />

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent-cyan to-primary/20" aria-hidden="true" />

          <div className="space-y-12">
            {educationData.map((edu, index) => {
              const status = statusConfig[edu.status];
              const isLeft = index % 2 === 0;

              return (
                <ScrollReveal
                  key={index}
                  direction={isLeft ? "fadeLeft" : "fadeRight"}
                  delay={index * 0.1}
                >
                  <div className={`relative flex items-start gap-8 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}>

                    {/* Timeline Dot */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10" aria-hidden="true">
                      <div className={`w-4 h-4 rounded-full ${status.dot} ring-4 ring-light-bg dark:ring-dark-bg shadow-lg`}>
                        <div className={`absolute inset-0 rounded-full ${status.dot} animate-ping opacity-30`} />
                      </div>
                    </div>

                    {/* Content Card */}
                    <motion.article
                      className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] glass-card p-6 sm:p-7 rounded-2xl group border border-transparent hover:border-primary/20 transition-all duration-500`}
                      whileHover={{ y: -4, boxShadow: '0 16px 48px rgba(108, 99, 255, 0.1)' }}
                      aria-label={edu.title}
                    >
                      {/* Status Badge */}
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${status.classes} mb-4`}>
                        {status.icon} {status.label}
                      </span>

                      {/* Title */}
                      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                        {edu.title}
                      </h3>

                      {/* Institution */}
                      <p className="text-sm font-medium text-primary/80 mb-3 flex items-center gap-1.5">
                        <span className="text-xs">📍</span> {edu.institution}
                      </p>

                      {/* Description */}
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-5 leading-relaxed">
                        {edu.description}
                      </p>

                      {/* Verification Code */}
                      {edu.verificationCode && (
                        <div className="glass-card p-3.5 rounded-xl mb-5 border border-primary/10">
                          <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-500 mb-1.5">
                            Verification Code
                          </p>
                          <code className="text-sm font-mono font-bold text-primary bg-primary/5 px-3 py-1 rounded-lg">
                            {edu.verificationCode}
                          </code>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        {edu.courseLink && (
                          <a
                            href={edu.courseLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-neon text-xs flex-1 py-2.5"
                          >
                            <span>{edu.status === "ongoing" ? "Course Details" : "View Details"}</span>
                          </a>
                        )}
                        {edu.verificationLink && (
                          <a
                            href={edu.verificationLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-ghost text-xs flex-1 py-2.5"
                          >
                            <span>Verify Result</span>
                          </a>
                        )}
                        {edu.status === "ongoing" && !edu.verificationLink && (
                          <button
                            onClick={() => alert("Course ongoing, certificate not available yet.")}
                            className="btn-ghost text-xs flex-1 py-2.5 opacity-60 cursor-default"
                          >
                            <span>Certificate</span>
                          </button>
                        )}
                      </div>
                    </motion.article>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

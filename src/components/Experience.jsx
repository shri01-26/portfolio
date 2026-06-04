// src/components/Experience.jsx - Updated with your internship
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  const experiences = [
    {
      period: "6 Months Internship",
      title: "Software Developer Intern",
      company: "YashviTech IT Solution Pvt. Ltd.",
      description: "Developed responsive and dynamic web applications using React.js and Django. Worked on both frontend and backend development for real-world client projects. Created reusable UI components and integrated REST APIs. Implemented features such as authentication, forms, dashboards, and CRUD operations. Collaborated with team members using Git for version control. Tested APIs using Postman and fixed bugs to improve application performance.",
      achievements: [
        "Built 5+ production-ready web applications",
        "Reduced API response time by 30%",
        "Implemented responsive designs for mobile compatibility"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-t from-slate-900 to-slate-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Internship <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Professional journey and hands-on industry experience
          </p>
        </motion.div>

        <div ref={ref} className="max-w-4xl mx-auto relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary hidden md:block" />
          
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative mb-12 ml-0 md:ml-16"
            >
              <div className="absolute left-0 top-0 w-16 h-16 -ml-8 hidden md:block">
                <div className="w-4 h-4 bg-primary rounded-full absolute left-8 top-6" />
              </div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="flex flex-wrap justify-between items-start mb-4">
                  <div>
                    <span className="text-primary font-semibold px-3 py-1 bg-primary/20 rounded-full text-sm">{exp.period}</span>
                    <h3 className="text-2xl font-bold mt-2">{exp.title}</h3>
                    <p className="text-secondary text-lg mb-3">{exp.company}</p>
                  </div>
                  <div className="bg-primary/10 p-2 rounded-full">
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
                <div className="grid md:grid-cols-3 gap-3 mt-4">
                  {exp.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-primary">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
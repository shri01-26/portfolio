// src/components/Projects.jsx - Updated with KP & Grandsons project
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Projects = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const projects = [
    {
      title: "KP & Grandsons - Inventory Management",
      description: "Complete inventory management system for business operations. Manages purchases, sales, vouchers, invoices, and financial transactions with comprehensive reporting.",
      tech: ["React.js", "Django", "REST API", "PostgreSQL", "Bootstrap"],
      features: [
        "Purchase Order", "Sales Order", "General Voucher", "Indent",
        "Sale Voucher", "Contra Voucher", "Proforma Invoice", 
        "Payment Voucher", "Receipt Voucher", "Quotation", 
        "Ledger Management", "Stock Management"
      ],
      image: "https://images.unsplash.com/photo-1554774853-719586f82d77?w=600",
      github: "#",
      demo: "#",
      isMain: true
    },
    {
      title: "Samajik Portal",
      description: "Full-stack community portal specifically designed for managing activities and services of a particular samaj/community. Implemented modules including talented student management, matrimony, news & notifications, social activities, job portal, and member profiles.",
      tech: ["React.js", "Django", "REST API", "PostgreSQL"],
      features: ["Student Management", "Matrimony Module", "Job Portal", "Member Profiles"],
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600",
      github: "#",
      demo: "#",
      isMain: false
    },
    {
      title: "Dental Care",
      description: "Full-stack dental care web application for managing appointments and patient records. Built responsive user interfaces using React.js and integrated Django REST APIs. Implemented authentication, appointment booking, and admin management features.",
      tech: ["React.js", "Django REST", "JWT Auth", "Bootstrap"],
      features: ["Appointment Booking", "Patient Records", "Admin Panel", "Email Notifications"],
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600",
      github: "#",
      demo: "#",
      isMain: false
    },
    {
      title: "Creative Cube",
      description: "Modern furniture e-commerce and interior platform with responsive UI and dynamic product listings. Built reusable React.js components and integrated Django backend APIs for seamless shopping experience.",
      tech: ["React.js", "Django", "Ant Design", "REST API"],
      features: ["Product Listings", "Shopping Cart", "User Auth", "Order Management"],
      image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600",
      github: "#",
      demo: "#",
      isMain: false
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Showcasing my technical skills through real-world applications
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`group relative bg-white/5 rounded-2xl overflow-hidden backdrop-blur-sm border transition-all ${
                project.isMain 
                  ? 'border-primary/50 shadow-lg shadow-primary/20' 
                  : 'border-white/10'
              }`}
            >
              {project.isMain && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-gradient-to-r from-primary to-secondary text-white text-xs px-3 py-1 rounded-full font-semibold">
                    Main Project
                  </span>
                </div>
              )}
              
              <div className="relative overflow-hidden h-56">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gradient">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-4 max-h-24 overflow-y-auto">
                  {project.features.map((feature, i) => (
                    <span key={i} className="px-2 py-0.5 text-xs bg-secondary/20 text-secondary rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.05 }}
                    className="text-primary hover:text-secondary transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.192.69.8.57 4.765-1.587 8.199-6.085 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    whileHover={{ scale: 1.05 }}
                    className="text-primary hover:text-secondary transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
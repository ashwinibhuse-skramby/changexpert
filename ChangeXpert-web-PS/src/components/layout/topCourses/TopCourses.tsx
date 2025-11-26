'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import './style.css';

const TopCourses: React.FC = () => {
  const courses = [
    {
      id: 1,
      img: "/mern-stack.jpg",
      title: "MERN Stack",
      description:
        "Dive into the MERN stack with designed for modern web developers.",
      link: "/courses/course-details/CO0000000001",  
    },
    {
      id: 2,
      img: "/mean-stack.png",
      title: "MEAN Stack",
      description:
        "Master the MEAN stack with our in-depth course designed for aspiring developers.",
      link: "/courses/course-details/CO0000000002"  
    },
    {
      id: 3,
      img: "/python-django.jpg",
      title: "Python Full Stack",
      description:
        "Become a proficient full-stack developer with our comprehensive Python course.",
      link: "/courses/course-details/CO0000000003"  
    },
  ];

  return (
    <div className="container mb-5">
      <motion.h2
        className="text-center fw-bold mb-5"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        Top Courses
      </motion.h2>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            className="col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div
              className="h-100 rounded-3 shadow-sm bg-white"
            >
              {/* Image Section - Top Part */}
                <Image
                  src={course.img}
                  alt={course.title}
                  width={310}
                  height={160}
                  style={{
                    objectFit: 'contain',
                    width: '100%',
                    borderTopLeftRadius: '0.5rem',
                    borderTopRightRadius: '0.5rem',
                  }}
                />
              {/* Footer Section - Bottom Part */}
              <div
                className="p-4 d-flex flex-column justify-content-between"
                style={{
                  minHeight: '200px',
                }}
              >
                <div>
                  <h4
                    className="fw-bold fs-4 mb-3 text-center"
                  >
                    {course.title}
                  </h4>
                  <p
                    className="text-center text-muted py-2"
                  >
                    {course.description}
                  </p>
                </div>
                <div className="text-center">
                  <Link href={course.link ?? "#"} className="enroll-btn btn btn-light fw-semibold border px-4 py-2" style={{
                    borderRadius: '25px',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease',
                  }}>
                    Enroll Now
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TopCourses;
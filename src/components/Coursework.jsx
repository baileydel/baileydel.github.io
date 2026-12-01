import { motion } from 'motion/react'
import { courses, cs290Ladder } from '../data/courses'
import { ArrowUpRight } from './Icons'
import Reveal from './Reveal'
import './Coursework.css'

function Ladder() {
  return (
    <motion.ol
      className="ladder"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ staggerChildren: 0.08 }}
    >
      {cs290Ladder.map((rung, i) => (
        <motion.li
          key={rung.n}
          style={{ '--i': i }}
          variants={{ hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <b>{rung.n}</b>
          <strong>{rung.title}</strong>
          <small>{rung.tech}</small>
        </motion.li>
      ))}
    </motion.ol>
  )
}

function Coursework() {
  return (
    <section className="section coursework" id="coursework">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="h2" className="display h2">
            What I&rsquo;ve built for class.
          </Reveal>
        </div>

        <ul className="courses">
          {courses.map((course) => (
            <Reveal as="li" key={course.code} className="course">
              <p className="course-code">{course.code}</p>
              <div className="course-main">
                <h3 className="display">{course.title}</h3>
                <p>{course.body}</p>
                {course.ladder && <Ladder />}
                <div className="course-foot">
                  <ul className="tags">
                    {course.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  {course.links?.map((link) => (
                    <a key={link.href} href={link.href}>
                      {link.label} <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Coursework

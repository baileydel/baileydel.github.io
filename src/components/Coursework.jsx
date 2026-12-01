import { courses } from '../data/courses'
import { ArrowUpRight } from './Icons'
import Reveal from './Reveal'
import './Coursework.css'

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

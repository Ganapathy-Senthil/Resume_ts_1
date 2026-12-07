import './App.css';

interface Skill {
  name: string;
  percentage: number;
}

interface Experience {
  role: string;
  date: string;
  description: string;
}

interface Education {
  qualification: string;
  date: string;
  description: string;
}

const skills: Skill[] = [
  { name: 'React', percentage: 80 },
  { name: 'Javascript', percentage: 90 },
  { name: 'CSS', percentage: 60 },
];

const languages: Skill[] = [
  { name: 'English', percentage: 85 },
  { name: 'Tamil', percentage: 95 },
  { name: 'Hindi', percentage: 40 },
];

const experiences: Experience[] = [
  {
    role: 'Front End Developer',
    date: 'Mar 2024 - Current',
    description:
      "Collaborated with cross-functional teams to design and implement intuitive user interfaces for Swiggy's web platform, enhancing user experience and performance.",
  },
  {
    role: 'Member Technical Staff / Zoho',
    date: 'Mar 2022 - Apr 2014',
    description:
      'Designed and developed scalable software solutions, ensuring high performance and seamless user experience. Collaborated with cross-functional teams to implement innovative features and resolve technical challenges efficiently.',
  },
];

const education: Education[] = [
  {
    qualification:
      'B.E in Electronics and Communication | Rajalakshmi Engineering College',
    date: '2018 - 2022',
    description:
      'Completed B.E in Electronics and Communication with a C.G.P.A of 8.5 from Rajalakshmi Engineering College.',
  },
  {
    qualification: '12th Grade | Vivekananda Vidyalaya',
    date: '2017 - 2018',
    description:
      'Achieved 81% in 12th Grade at Vivekananda Vidyalaya, showcasing strong academic performance.',
  },
  {
    qualification: '10th Grade | Sri Krish School',
    date: '2015 - 2016',
    description:
      'Successfully completed 10th Grade at Sri Krish School with an outstanding score of 85%.',
  },
];

function ProgressBar({
  percentage,
  type,
}: {
  percentage: number;
  type: 'skill' | 'language';
}) {
  return (
    <div className={type === 'skill' ? 'skillbar' : 'languagebar'}>
      <div
        className={type === 'skill' ? 'skillteal' : 'languageteal'}
        style={{ width: `${percentage}%` }}
      >
        {percentage}%
      </div>
    </div>
  );
}

function Resume() {
  return (
    <>
      <div className="content">
        <div className="rowpadding">

          {/* LEFT COLUMN */}

          <div className="leftcol">
            <div className="card">

              <div className="display">
                <img
                  className="avatar"
                  src="/images/Ram.jpeg"
                  alt="Profile"
                />

                <div className="bottomleft">
                  <h2 className="name">Ram</h2>
                </div>
              </div>

              <div className="container">

                <p className="jobtitle">
                  <i className="fa-solid fa-briefcase icon"></i>
                  Front end Developer
                </p>

                <p>
                  <i className="fa-solid fa-house icon"></i>
                  Guindy Chennai
                </p>

                <p>
                  <i className="fa-solid fa-envelope icon"></i>
                  justcode@gmail.com
                </p>

                <p>
                  <i className="fa-solid fa-phone icon"></i>
                  123456789
                </p>

                <hr />

                <p className="largertext">
                  <i className="fa-solid fa-asterisk icon"></i>
                  Skills
                </p>

                {skills.map((skill) => (
                  <div key={skill.name}>
                    <p>{skill.name}</p>
                    <ProgressBar
                      percentage={skill.percentage}
                      type="skill"
                    />
                  </div>
                ))}

                <br />

                <p className="largertext">
                  <i className="fa-solid fa-globe icon"></i>
                  Languages known
                </p>

                {languages.map((language) => (
                  <div key={language.name}>
                    <p>{language.name}</p>
                    <ProgressBar
                      percentage={language.percentage}
                      type="language"
                    />
                  </div>
                ))}

              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}

          <div className="rightcol">

            <div className="container card marginbottom">

              <h2 className="greytext padding-16">
                <i className="fa-solid fa-suitcase icon-large"></i>
                Work Experience
              </h2>

              {experiences.map((experience) => (
                <div className="container" key={experience.role}>

                  <h5 className="job-title">
                    <b>{experience.role}</b>
                  </h5>

                  <h6 className="job-dates">
                    <i className="fa-solid fa-calendar icon-small"></i>
                    {experience.date}
                  </h6>

                  <p>{experience.description}</p>

                  <hr />

                </div>
              ))}

            </div>

            <div className="container card">

              <h2 className="greytext padding-16">
                <i className="fa-solid fa-certificate icon-large"></i>
                Education
              </h2>

              {education.map((item) => (
                <div className="container" key={item.qualification}>

                  <h5 className="job-title">
                    <b>{item.qualification}</b>
                  </h5>

                  <h6 className="job-dates">
                    <i className="fa-solid fa-calendar icon-small"></i>
                    {item.date}
                  </h6>

                  <p>{item.description}</p>

                  <hr />

                </div>
              ))}

            </div>

          </div>
        </div>
      </div>

      {/* FOOTER */}

      <footer className="footer">

        <p>Find me on social media.</p>

        <i className="fa-brands fa-facebook icon-hover"></i>
        <i className="fa-brands fa-instagram icon-hover"></i>
        <i className="fa-brands fa-snapchat icon-hover"></i>
        <i className="fa-brands fa-pinterest icon-hover"></i>
        <i className="fa-brands fa-twitter icon-hover"></i>
        <i className="fa-brands fa-linkedin icon-hover"></i>

        <p>&copy; 2026 Gana S. All Rights Reserved.</p>

      </footer>
    </>
  );
}

export default Resume;
import english from '../assets/english.jpg';
import math from '../assets/math.jpg';
import science from '../assets/science.jpg';
import computer from '../assets/computer.jpg';
import bio from '../assets/bio.jpg';
import physics from '../assets/physics.jpg';


const Subjects = () => {
  const subjects = [
    { name: "Mathematics", desc: "Develops problem-solving and analytical thinking.", img: math },
    { name: "Science", desc: "Explores nature, physics, and experiments.", img: science },
    { name: "English", desc: "Enhances reading, writing, and communication.", img: english },
    { name: "Computer Science", desc: "Teaches programming and digital literacy.", img: computer },
    { name: "Biology", desc: "Explores life, cells, and ecosystems.", img: bio },
    { name: "Physics", desc: "Explains the laws that govern the universe.", img: physics },
  ];

  return (
    <section id="subjects" className="py-3 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Subjects Offered</h2>

        <div className="row gy-4">
          {subjects.map((s, i) => (
            <div key={i} className="col-lg-4 col-md-6">
              <div className="subject-card shadow-sm p-4 bg-white rounded-4 h-100">
                <div className="subject-icon mb-3">
                  <img src={s.img} alt={s.name} className="img-fluid rounded-circle" />
                </div>
                <h3 className="fw-bold text-dark">{s.name}</h3>
                <p className="text-muted">{s.desc}</p>
                <span className="card-number">{i + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Subjects;

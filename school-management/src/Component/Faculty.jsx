import teacher1 from '../assets/teacher1.jpg'
import teacher2 from '../assets/teacher2.jpg'
import teacher3 from '../assets/teacher3.jpg'
import teacher4 from '../assets/teacher4.jpg'
import teacher5 from '../assets/teacher5.jpg'
import teacher6 from '../assets/teacher6.jpg'

const Faculty = () => {
  const teachers = [
    { name: "Mr. Nadia", subject: "Mathematics", bio: "Loves to make numbers easy for students.", img: teacher1 },
    { name: "Ms. Rabia", subject: "Science", bio: "Encourages curiosity and creativity.", img: teacher2 },
    { name: "Mr. Anosha", subject: "English", bio: "Promotes communication and expression.", img: teacher3 },
    { name: "Ms. Ayesha", subject: "Computer", bio: "Inspires students to think logically and code creatively.", img: teacher4 },
    { name: "Ms. Fatima", subject: "Biology", bio: "Explains the wonders of life with passion and clarity.", img: teacher5 },
    { name: "Ms. Hina", subject: "Physics", bio: "Makes complex concepts simple and engaging through real-life examples.", img: teacher6 }
  ];

  return (
    <section id="faculty" className="faculty-section py-5">
      <div className="container text-center">
        <h2 className="faculty-title mb-5">Our Faculty</h2>
        <div className="row">
          {teachers.map((t, i) => (
            <div key={i} className="col-md-4 mb-4">
              <div className="card faculty-card">
                <img src={t.img} alt={t.name} className="card-img-top faculty-img" />
                <div className="faculty-number">{String(i + 1).padStart(2, "0")}</div>
                <div className="card-body">
                  <h5 className="card-title">{t.name}</h5>
                  <p className="faculty-subject">{t.subject}</p>
                  <p className="card-text">{t.bio}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faculty;

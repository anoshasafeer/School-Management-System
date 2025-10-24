import Admission from "../Component/Admission";
import Faculty from "../Component/Faculty";
import Vision from "../Component/Vision";
import Subjects from "../Component/Subject";
import homeImage from "../assets/school.jpg";


const Home = () => {
  return (
    <div id="home" className="home-container">
      {/* Hero Section */}
      <div
        className="hero-section d-flex flex-column justify-content-center align-items-center text-white text-center">
        <div className="overlay"></div>
        <div className="content">
          <h1 className="display-6 fw-bold mb-3">Welcome to Our School</h1>
          <p className=" mb-4">
                    At Sunrise School, we nurture minds, spark creativity, and empower every student to achieve their full potential.

          </p>
          <button className="btn  btn-lg">Learn More</button>
        </div>
      </div>

      {/* Other Sections */}
      <Admission />
      <Faculty />
      <Vision />
      <Subjects />
    </div>
  );
};

export default Home;

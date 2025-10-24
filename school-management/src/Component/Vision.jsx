import visionImg from "../assets/visionImg.jpg"
const Vision = () => {
  return (
    <section id="vision" className="bg-blue-50 py-16 text-center">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-semibold text-blue-600 mb-4">Our Vision</h2>
        <div className="vision-content">
         <div className="vision-img">
          <img src={visionImg} alt="visionImage" />
        </div>
        <p className="text-gray-700 text-lg leading-relaxed">
          Our vision is to create a smart and connected learning environment where schools can manage
          their daily operations with ease. We aim to bridge the gap between administration, teachers,
          students, and parents through digital innovation. By simplifying communication and automating
          routine tasks, we strive to enhance the overall educational experience and promote excellence
          in learning.
          
        </p>
       
        </div>
      </div>
    </section>
  );
};
export default Vision;

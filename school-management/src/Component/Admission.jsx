import { useState } from "react";
const Admission = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    email: "",
    contact: "",
    grade: "",
  });

  const [students, setStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = formData;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents([...students, formData]);
    }

    setFormData({
      fullName: "",
      dob: "",
      email: "",
      contact: "",
      grade: "",
    });
  };

  const handleEdit = (index) => {
    setFormData(students[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const filtered = students.filter((_, i) => i !== index);
    setStudents(filtered);
  };

  return (
    <section id="admission" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Admission Form</h2>

        {/* Admission Form */}
        <div className="row justify-content-center">
          <div className="col-md-10">
            <form
              onSubmit={handleSubmit}
              className="border form-css p-4 rounded bg-white shadow-sm"
            >
              {/* Row 1 */}
              <div className="form-row">
                <div className="mb-3 flex-item">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="mb-3 flex-item">
                  <label className="form-label">Date of Birth</label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="form-row">
                <div className="mb-3 flex-item">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter email address"
                    required
                  />
                </div>

                <div className="mb-3 flex-item">
                  <label className="form-label">Contact Number</label>
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your contact number"
                    required
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="form-row">
                <div className="mb-3 flex-item">
                  <label className="form-label">Grade Level Applying For</label>
                  <select
                    name="grade"
                    value={formData.grade}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select Grade</option>
                    <option value="Grade 6">Grade 6</option>
                    <option value="Grade 7">Grade 7</option>
                    <option value="Grade 8">Grade 8</option>
                    <option value="Grade 9">Grade 9</option>
                    <option value="Grade 10">Grade 10</option>
                  </select>
                </div>
              </div>

              <div className="text-center mt-4">
                <button type="submit" className="btn btn-primary px-4">
                  {editIndex !== null ? "Update" : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Applied Candidates Table */}
        {students.length > 0 && (
          <div className="table-section mt-5">
            <h3 className="text-center mb-3 fw-semibold">
              Applied Candidates
            </h3>
            <div className="table-responsive">
              <table className="table table-bordered align-middle text-center">
                <thead className="s">
                  <tr>
                    <th>#</th>
                    <th>Full Name</th>
                    <th>Date of Birth</th>
                    <th>Email</th>
                    <th>Contact</th>
                    <th>Grade</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{s.fullName}</td>
                      <td>{s.dob}</td>
                      <td>{s.email}</td>
                      <td>{s.contact}</td>
                      <td>{s.grade}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(i)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(i)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Admission;

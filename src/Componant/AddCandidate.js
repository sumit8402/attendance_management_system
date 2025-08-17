import React, { useState } from 'react';
import Navbar from './Navbar';
import '../Css/AddCandidate.css';

const AddCandidate = ({}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    photo: null, 
  });

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, photo: e.target.files[0] }); 
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.photo) {
      setError('Please upload a valid photo.');
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append('name', formData.name);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('phone', formData.phone);
    formDataToSend.append('photo', formData.photo);  

    fetch('http://localhost:5000/api/add_candidate', {
      method: 'POST',
      body: formDataToSend,
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) {
          setMessage(data.message);
          setFormData({
            name: '',
            email: '',
            phone: '',
            photo: null,
          });
        } else {
          setError('Something went wrong. Please try again.');
        }
      })
      .catch((error) => {
        setError('Failed to add candidate. Please try again.');
      });
  };

  

  return (
    <div>
      <Navbar />
      <form className="content" onSubmit={handleSubmit}>
      <div className="addcandidatepage">
        <h1>Add Candidate</h1>
        
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter Name"
            />
          </div>

          <div className="form-group">
            <label>Email Id:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Email Id"
            />
          </div>

          <div className="form-group">
            <label>Phone Number:</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter Phone Number"
            />
          </div>

          <div className="form-group">
            <label>Upload Photo:</label>
            <input
              type="file"
              name="photo"  
              onChange={handleFileChange}
              accept="image/*"
              required
            />
          </div>

          <button type="submit" className="btn">Add Candidate</button>
        

        {error && <p className="error-message">{error}</p>}
        {message && <p className="success-message">{message}</p>}
      </div>
      </form>
    </div>
  );
};

export default AddCandidate;

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import data from './data.json';

const DoctorProfile = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '' });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setShowModal(false);
      setBookingSuccess(false);
      setForm({ name: '', email: '', phone: '', date: '', time: '' });
    }, 2000);
  };


  useEffect(() => {
    const foundDoctor = data.doctors.find(doc => doc.doctorId === doctorId);
    setDoctor(foundDoctor);
  }, [doctorId]);

  if (!doctor) {
    return <p className="text-center mt-20 text-gray-600">Doctor not found.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto my-10 p-6 bg-white rounded-xl shadow">
      {/* Doctor Image and Basic Info */}
      <div className="flex items-center gap-6 mb-6">
        <img src={doctor.image} alt={doctor.name} className="h-32 w-32 rounded-full object-cover" />
        <div>
          <h1 className="text-3xl font-bold">{doctor.name}</h1>
          <p className="text-lg text-gray-600">{doctor.specialty} • {doctor.degree}</p>
        </div>
      </div>
      {/* Details */}
      <ul className="mb-4 text-gray-700">
        <li><strong>Experience:</strong> {doctor.experience} years</li>
        <li><strong>Hospital:</strong> {doctor.hospital}</li>
        <li><strong>Location:</strong> {doctor.location}</li>
        <li><strong>Contact:</strong> {doctor.phone} | {doctor.email}</li>
        <li><strong>Consultation Fee:</strong> ${doctor.consultationFee}</li>
      </ul>
      <button
    className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 mt-2 transition-colors duration-200 font-medium"
    onClick={() => setShowModal(true)}
    >
    Book Appointment
    </button>
    {/* Modal Popup */}
    {showModal && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 shadow-xl w-full max-w-md">
          <h2 className="text-xl font-bold mb-4">Book Appointment with {doctor.name}</h2>
          {bookingSuccess ? (
            <div className="text-green-600 font-medium text-center py-6">Booking successful!</div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={handleFormChange}
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={handleFormChange}
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                value={form.phone}
                onChange={handleFormChange}
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="date"
                name="date"
                required
                value={form.date}
                onChange={handleFormChange}
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="time"
                name="time"
                required
                value={form.time}
                onChange={handleFormChange}
                className="w-full border rounded px-3 py-2"
              />
              <div className="flex justify-between gap-2">
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
                  Confirm Booking
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="border border-gray-300 px-4 py-2 rounded w-full">
                  Cancel
                </button>
              </div>
            </form>
            )}
            </div>
        </div>
        )}
      <button
        onClick={() => navigate(-1)}
        className="text-gray-500 mt-6 underline"
      >
        &larr; Back to doctors list
      </button>
    </div>
  );
};

export default DoctorProfile;

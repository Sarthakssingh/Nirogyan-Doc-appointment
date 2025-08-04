import React from 'react';
import { useState, useEffect } from 'react';
import { Star, MapPin, Phone, Mail, Calendar, DollarSign, AlertCircle } from 'lucide-react';
import data from './data.json';
import { useNavigate } from 'react-router-dom';



const DoctorsList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadDoctorsData = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setDoctors(data.doctors);
        setLoading(false);
      } catch (err) {
        setError('Failed to load doctors data');
        setLoading(false);
      }
    };

    loadDoctorsData();
  }, []);

  

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      );
    }

    return stars;
  };

  const getSpecialtyColor = (specialty) => {
    const colors = {
      'Cardiology': 'bg-red-100 text-red-800',
      'Pediatrics': 'bg-green-100 text-green-800',
      'Dermatology': 'bg-purple-100 text-purple-800',
      'Orthopedics': 'bg-blue-100 text-blue-800',
      'Psychiatry': 'bg-indigo-100 text-indigo-800',
      'Neurology': 'bg-pink-100 text-pink-800',
      'Gynecology': 'bg-rose-100 text-rose-800',
      'Endocrinology': 'bg-orange-100 text-orange-800',
      'Ophthalmology': 'bg-teal-100 text-teal-800',
      'Emergency Medicine': 'bg-yellow-100 text-yellow-800'
    };
    return colors[specialty] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading doctors data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 text-lg">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Find Your Doctor
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse through our network of qualified healthcare professionals
          </p>
          <div className="mt-6 text-sm text-gray-500">
            Showing {doctors.length} doctors
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor) => (
            <div
              key={doctor.doctorId}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              {/* Doctor Image */}
              <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face`;
                  }}
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSpecialtyColor(doctor.specialty)}`}>
                    {doctor.specialty}
                  </span>
                </div>
              </div>

              {/* Doctor Info */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">{doctor.degree}</p>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      {renderStars(doctor.rating)}
                    </div>
                    <span className="text-sm text-gray-600">
                      {doctor.rating} ({doctor.totalReviews} reviews)
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{doctor.hospital}, {doctor.location}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600 text-sm">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{doctor.experience} years experience</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600 text-sm">
                    <Phone className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{doctor.phone}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600 text-sm">
                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="truncate">{doctor.email}</span>
                  </div>
                  
                  <div className="flex items-center text-green-600 text-sm font-medium">
                    <DollarSign className="w-4 h-4 mr-1" />
                    <span>Consultation: ${doctor.consultationFee}</span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-6">
                <button
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                onClick={() => navigate(`/doctor/${doctor.doctorId}`)}
                >
                Book Appointment
                </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>
            💡 <strong>Note:</strong> In a real application, this data would be loaded from a <code>data.json</code> file 
            using <code>fetch('/data.json')</code>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DoctorsList;
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Star, Clock, Calendar, ArrowLeft, Edit } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import toast from 'react-hot-toast';

const ExperienceDetail = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [experience, setExperience] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExperience();
  }, [id]);

  const fetchExperience = async () => {
    try {
      const response = await api.get(`/experiences/${id}`);
      setExperience(response.data);
    } catch (error) {
      toast.error('Failed to fetch experience');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Adventure: 'bg-red-100 text-red-800',
      Culture: 'bg-purple-100 text-purple-800',
      Food: 'bg-orange-100 text-orange-800',
      Nature: 'bg-green-100 text-green-800',
      City: 'bg-blue-100 text-blue-800',
      Beach: 'bg-cyan-100 text-cyan-800',
      Mountain: 'bg-gray-100 text-gray-800',
      Other: 'bg-gray-100 text-gray-800',
    };
    return colors[category] || colors.Other;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!experience) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Experience not found</h2>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            Go back to home
          </Link>
        </div>
      </div>
    );
  }

  const isOwner = isAuthenticated && user?._id === experience.author._id;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to experiences</span>
        </Link>
      </div>

      {/* Experience Content */}
      <article className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Hero Image */}
        <div className="relative h-96">
          <img
            src={experience.image}
            alt={experience.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  {experience.title}
                </h1>
                <div className="flex items-center space-x-4 text-white/90">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-5 w-5" />
                    <span className="text-lg">{experience.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="text-lg font-medium">{experience.rating}/5</span>
                  </div>
                </div>
              </div>
              {isOwner && (
                <Link
                  to={`/edit/${experience._id}`}
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-4 mb-8 pb-6 border-b border-gray-200">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(experience.category)}`}>
              {experience.category}
            </span>
            <div className="flex items-center space-x-1 text-gray-600">
              <Clock className="h-4 w-4" />
              <span>{experience.duration}</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>Shared on {formatDate(experience.createdAt)}</span>
            </div>
          </div>

          {/* Description */}
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {experience.description}
            </p>
          </div>

          {/* Author Information */}
          <div className="flex items-center space-x-4 p-6 bg-gray-50 rounded-lg">
            <img
              src={experience.author.avatar}
              alt={experience.author.name}
              className="h-16 w-16 rounded-full object-cover border-4 border-white shadow-md"
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {experience.author.name}
              </h3>
              <p className="text-gray-600">Travel Enthusiast</p>
              <p className="text-sm text-gray-500">{experience.author.email}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ExperienceDetail;
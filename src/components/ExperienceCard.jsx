import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Clock, User } from 'lucide-react';

const ExperienceCard = ({ experience }) => {
  const {
    _id,
    title,
    description,
    location,
    image,
    category,
    rating,
    duration,
    author,
    createdAt,
  } = experience;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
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

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(category)}`}>
            {category}
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full px-2 py-1 flex items-center space-x-1">
          <Star className="h-3 w-3 text-yellow-500 fill-current" />
          <span className="text-xs font-medium">{rating}</span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">{title}</h3>
        
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img
              src={author?.avatar}
              alt={author?.name}
              className="h-6 w-6 rounded-full object-cover"
            />
            <div className="text-xs text-gray-500">
              <span className="font-medium">{author?.name}</span>
              <span className="mx-1">•</span>
              <span>{formatDate(createdAt)}</span>
            </div>
          </div>
          <Link
            to={`/experience/${_id}`}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
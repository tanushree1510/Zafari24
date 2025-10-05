import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DeleteModal from '../components/DeleteModal';
import api from '../api';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, experience: null });

  useEffect(() => {
    fetchUserExperiences();
  }, []);

  const fetchUserExperiences = async () => {
    try {
      const response = await api.get('/experiences/my-experiences');
      setExperiences(response.data);
    } catch (error) {
      toast.error('Failed to fetch your experiences');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (experienceId) => {
    try {
      await api.delete(`/experiences/${experienceId}`);
      setExperiences(experiences.filter(exp => exp._id !== experienceId));
      toast.success('Experience deleted successfully');
      setDeleteModal({ isOpen: false, experience: null });
    } catch (error) {
      toast.error('Failed to delete experience');
    }
  };

  const openDeleteModal = (experience) => {
    setDeleteModal({ isOpen: true, experience });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, experience: null });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="h-16 w-16 rounded-full object-cover border-4 border-white shadow-lg"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
            <p className="text-gray-600">Manage your travel experiences</p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <p className="text-lg text-gray-700">
              You have shared <span className="font-semibold text-blue-600">{experiences.length}</span> experiences
            </p>
          </div>
          <Link
            to="/create"
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Add New Experience</span>
          </Link>
        </div>
      </div>

      {/* Experiences List */}
      {experiences.length > 0 ? (
        <div className="space-y-6">
          {experiences.map((experience) => (
            <div key={experience._id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="md:flex">
                <div className="md:w-48 h-48 md:h-auto">
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {experience.title}
                      </h3>
                      <p className="text-gray-600 mb-2">{experience.location}</p>
                      <p className="text-gray-500 text-sm line-clamp-2">
                        {experience.description}
                      </p>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <Link
                        to={`/experience/${experience._id}`}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View"
                      >
                        <Eye className="h-5 w-5" />
                      </Link>
                      <Link
                        to={`/edit/${experience._id}`}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="h-5 w-5" />
                      </Link>
                      <button
                        onClick={() => openDeleteModal(experience)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                        {experience.category}
                      </span>
                      <span>Rating: {experience.rating}/5</span>
                      <span>Duration: {experience.duration}</span>
                    </div>
                    <span>
                      {new Date(experience.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🌍</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No experiences yet</h3>
          <p className="text-gray-600 mb-6">
            Start sharing your amazing travel stories with the world!
          </p>
          <Link
            to="/create"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Share Your First Experience</span>
          </Link>
        </div>
      )}

      {/* Delete Modal */}
      <DeleteModal
        isOpen={deleteModal.isOpen}
        onClose={closeDeleteModal}
        onConfirm={() => handleDelete(deleteModal.experience?._id)}
        title={deleteModal.experience?.title}
      />
    </div>
  );
};

export default Dashboard;
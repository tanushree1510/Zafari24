import Experience from '../models/Experience.js';

// Get all experiences
export const getExperiences = async (req, res) => {
  try {
    const experiences = await Experience.find({})
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 });
    
    res.json(experiences);
  } catch (error) {
    console.error('Get experiences error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single experience
export const getExperience = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id)
      .populate('author', 'name avatar email');

    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }

    res.json(experience);
  } catch (error) {
    console.error('Get experience error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create experience
export const createExperience = async (req, res) => {
  try {
    const { title, description, location, image, category, rating, duration } = req.body;

    const experience = await Experience.create({
      title,
      description,
      location,
      image,
      category,
      rating,
      duration,
      author: req.user._id,
    });

    const populatedExperience = await Experience.findById(experience._id)
      .populate('author', 'name avatar');

    res.status(201).json(populatedExperience);
  } catch (error) {
    console.error('Create experience error:', error.message);
    res.status(400).json({ message: error.message });
  }
};

// Update experience
export const updateExperience = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }

    // Check ownership
    if (experience.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this experience' });
    }

    const updatedExperience = await Experience.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('author', 'name avatar');

    res.json(updatedExperience);
  } catch (error) {
    console.error('Update experience error:', error.message);
    res.status(400).json({ message: error.message });
  }
};

// Delete experience
export const deleteExperience = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }

    // Check ownership
    if (experience.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this experience' });
    }

    await Experience.findByIdAndDelete(req.params.id);
    res.json({ message: 'Experience deleted successfully' });
  } catch (error) {
    console.error('Delete experience error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get user's experiences
export const getUserExperiences = async (req, res) => {
  try {
    const experiences = await Experience.find({ author: req.user._id })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 });
    
    res.json(experiences);
  } catch (error) {
    console.error('Get user experiences error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};
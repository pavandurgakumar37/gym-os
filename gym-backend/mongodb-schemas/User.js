const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user'
  },
  bodyWeight: {
    type: Number,
    default: null
  },
  fitnessGoal: {
    type: String,
    enum: ['fat_loss', 'muscle_gain', 'skinny_to_muscular', 'fat_to_muscular'],
    default: null
  },
  currentLevel: {
    type: String,
    enum: ['beginner', 'moderate', 'advanced', 'pro', 'elite', 'god'],
    default: 'beginner'
  },
  joinedDate: {
    type: Date,
    default: Date.now
  },
  streakDays: {
    type: Number,
    default: 0
  },
  badges: [{
    type: String
  }],
  currentWorkoutPlan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'WorkoutPlan',
    default: null
  },
  currentDietPlan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DietPlan',
    default: null
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to update streak
userSchema.methods.updateStreak = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastWorkoutDate = this.lastWorkoutDate ? new Date(this.lastWorkoutDate) : null;
  
  if (lastWorkoutDate) {
    lastWorkoutDate.setHours(0, 0, 0, 0);
    const diffTime = Math.abs(today - lastWorkoutDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      // Consecutive day
      this.streakDays += 1;
    } else if (diffDays > 1) {
      // Streak broken
      this.streakDays = 1;
    }
  } else {
    // First workout
    this.streakDays = 1;
  }
  
  this.lastWorkoutDate = new Date();
  return this.save();
};

// Method to add badge
userSchema.methods.addBadge = function(badgeId) {
  if (!this.badges.includes(badgeId)) {
    this.badges.push(badgeId);
    return this.save();
  }
  return Promise.resolve(this);
};

// Method to check and update level
userSchema.methods.checkLevelProgress = function(levelGoals) {
  const currentGoal = levelGoals.find(goal => goal.fromLevel === this.currentLevel);
  
  if (currentGoal && !currentGoal.achieved) {
    const requirementsMet = 
      this.streakDays >= currentGoal.requirements.minimumStreak;
    
    if (requirementsMet) {
      this.currentLevel = currentGoal.toLevel;
      return this.save();
    }
  }
  
  return Promise.resolve(this);
};

// Index for faster queries
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
userSchema.index({ currentLevel: 1 });

const User = mongoose.model('User', userSchema);

module.exports = User;

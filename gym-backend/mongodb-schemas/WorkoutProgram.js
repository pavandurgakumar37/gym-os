const mongoose = require('mongoose');

const workoutProgramSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Complete', 'Athletic', 'Elite', 'Custom'],
    index: true
  },
  plans: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'WorkoutPlan'
  }],
  duration: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'moderate', 'advanced', 'pro', 'elite', 'god'],
    required: true
  },
  targetAudience: [{
    type: String,
    enum: ['fat_loss', 'muscle_gain', 'skinny_to_muscular', 'fat_to_muscular']
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  enrolledUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

// Indexes for faster queries
workoutProgramSchema.index({ category: 1, isActive: 1 });
workoutProgramSchema.index({ difficulty: 1 });
workoutProgramSchema.index({ targetAudience: 1 });

// Static method to get programs by category
workoutProgramSchema.statics.findByCategory = function(category) {
  return this.find({ 
    category,
    isActive: true 
  }).populate('plans');
};

// Static method to get programs by difficulty
workoutProgramSchema.statics.findByDifficulty = function(difficulty) {
  return this.find({ 
    difficulty,
    isActive: true 
  }).populate('plans');
};

// Static method to get programs by fitness goal
workoutProgramSchema.statics.findByFitnessGoal = function(goal) {
  return this.find({ 
    targetAudience: goal,
    isActive: true 
  }).populate('plans');
};

// Instance method to add user to program
workoutProgramSchema.methods.enrollUser = function(userId) {
  if (!this.enrolledUsers.includes(userId)) {
    this.enrolledUsers.push(userId);
    return this.save();
  }
  return Promise.resolve(this);
};

// Instance method to remove user from program
workoutProgramSchema.methods.removeUser = function(userId) {
  this.enrolledUsers = this.enrolledUsers.filter(id => id.toString() !== userId.toString());
  return this.save();
};

// Instance method to add rating
workoutProgramSchema.methods.addRating = function(rating) {
  const totalRating = this.rating.average * this.rating.count + rating;
  this.rating.count += 1;
  this.rating.average = totalRating / this.rating.count;
  return this.save();
};

// Instance method to get total duration
workoutProgramSchema.methods.getTotalDuration = function() {
  return this.plans.reduce((total, plan) => {
    const weeks = parseInt(plan.duration) || 0;
    return total + weeks;
  }, 0);
};

// Instance method to get total workouts
workoutProgramSchema.methods.getTotalWorkouts = function() {
  return this.plans.reduce((total, plan) => {
    return total + (plan.daysPerWeek * (parseInt(plan.duration) || 1));
  }, 0);
};

const WorkoutProgram = mongoose.model('WorkoutProgram', workoutProgramSchema);

module.exports = WorkoutProgram;

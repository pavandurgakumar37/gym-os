const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  sets: {
    type: Number,
    required: true
  },
  reps: {
    type: String,
    required: true
  },
  restTime: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  muscleGroup: {
    type: String,
    required: true
  },
  equipment: {
    type: String,
    default: 'None'
  }
});

const workoutDaySchema = new mongoose.Schema({
  day: {
    type: String,
    required: true
  },
  focus: {
    type: String,
    required: true
  },
  exercises: [exerciseSchema]
});

const workoutPlanSchema = new mongoose.Schema({
  level: {
    type: String,
    enum: ['beginner', 'moderate', 'advanced', 'pro', 'elite', 'god'],
    required: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  daysPerWeek: {
    type: Number,
    required: true
  },
  schedule: [workoutDaySchema],
  fitnessGoals: [{
    type: String,
    enum: ['fat_loss', 'muscle_gain', 'skinny_to_muscular', 'fat_to_muscular']
  }],
  estimatedCaloriesBurn: {
    type: Number,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  difficulty: {
    type: Number,
    min: 1,
    max: 10,
    default: 1
  }
}, {
  timestamps: true
});

// Indexes for faster queries
workoutPlanSchema.index({ level: 1, isActive: 1 });
workoutPlanSchema.index({ fitnessGoals: 1 });
workoutPlanSchema.index({ daysPerWeek: 1 });

// Static method to get plans by level
workoutPlanSchema.statics.findByLevel = function(level) {
  return this.find({ level, isActive: true }).sort({ difficulty: 1 });
};

// Static method to get plans by fitness goal
workoutPlanSchema.statics.findByFitnessGoal = function(goal) {
  return this.find({ 
    fitnessGoals: goal,
    isActive: true 
  }).sort({ difficulty: 1 });
};

// Static method to get plans by days per week
workoutPlanSchema.statics.findByDaysPerWeek = function(days) {
  return this.find({ 
    daysPerWeek: { $lte: days },
    isActive: true 
  }).sort({ daysPerWeek: -1 });
};

// Instance method to get total exercises
workoutPlanSchema.methods.getTotalExercises = function() {
  return this.schedule.reduce((total, day) => total + day.exercises.length, 0);
};

// Instance method to get estimated weekly calories
workoutPlanSchema.methods.getWeeklyCalories = function() {
  return this.estimatedCaloriesBurn * this.daysPerWeek;
};

const WorkoutPlan = mongoose.model('WorkoutPlan', workoutPlanSchema);

module.exports = WorkoutPlan;

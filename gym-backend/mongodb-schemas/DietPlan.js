const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  foods: [{
    type: String,
    required: true
  }],
  calories: {
    type: Number,
    required: true
  },
  protein: {
    type: Number,
    required: true
  },
  carbs: {
    type: Number,
    required: true
  },
  fats: {
    type: Number,
    required: true
  },
  timing: {
    type: String,
    required: true
  }
});

const macroSplitSchema = new mongoose.Schema({
  protein: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  carbs: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  fats: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  }
});

const dietPlanSchema = new mongoose.Schema({
  bodyWeightRange: {
    type: String,
    required: true
  },
  fitnessGoal: {
    type: String,
    enum: ['fat_loss', 'muscle_gain', 'skinny_to_muscular', 'fat_to_muscular'],
    required: true,
    index: true
  },
  dailyCalories: {
    type: Number,
    required: true
  },
  macroSplit: {
    type: macroSplitSchema,
    required: true
  },
  meals: [mealSchema],
  hydration: {
    type: String,
    required: true
  },
  supplements: [{
    type: String
  }],
  tips: [{
    type: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  }
}, {
  timestamps: true
});

// Indexes for faster queries
dietPlanSchema.index({ fitnessGoal: 1, isActive: 1 });
dietPlanSchema.index({ bodyWeightRange: 1 });

// Static method to find diet plan by goal and body weight
dietPlanSchema.statics.findByGoalAndWeight = function(goal, weight) {
  // Parse weight ranges (e.g., "40-60 kg", "61-80 kg", "81-100+ kg")
  const plans = this.find({ 
    fitnessGoal: goal,
    isActive: true 
  });
  
  return plans.then(planList => {
    return planList.find(plan => {
      const range = plan.bodyWeightRange;
      if (range.includes('+')) {
        const min = parseInt(range.split('-')[0]);
        return weight >= min;
      } else {
        const [min, max] = range.split('-').map(num => parseInt(num));
        return weight >= min && weight <= max;
      }
    });
  });
};

// Static method to get all plans for a fitness goal
dietPlanSchema.statics.findByFitnessGoal = function(goal) {
  return this.find({ 
    fitnessGoal: goal,
    isActive: true 
  }).sort({ dailyCalories: 1 });
};

// Instance method to get total daily macros
dietPlanSchema.methods.getTotalMacros = function() {
  return this.meals.reduce((total, meal) => ({
    calories: total.calories + meal.calories,
    protein: total.protein + meal.protein,
    carbs: total.carbs + meal.carbs,
    fats: total.fats + meal.fats
  }), { calories: 0, protein: 0, carbs: 0, fats: 0 });
};

// Instance method to get meal count
dietPlanSchema.methods.getMealCount = function() {
  return this.meals.length;
};

// Instance method to validate macro split
dietPlanSchema.methods.validateMacroSplit = function() {
  const totalMacros = this.getTotalMacros();
  const total = totalMacros.protein + totalMacros.carbs + totalMacros.fats;
  
  return {
    protein: Math.round((totalMacros.protein / total) * 100),
    carbs: Math.round((totalMacros.carbs / total) * 100),
    fats: Math.round((totalMacros.fats / total) * 100)
  };
};

const DietPlan = mongoose.model('DietPlan', dietPlanSchema);

module.exports = DietPlan;

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface Meal {
  id: string;
  name: string;
  foods: string[];
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  timing: string;
}

export interface DietPlan {
  id: string;
  bodyWeightRange: string;
  fitnessGoal: 'fat_loss' | 'muscle_gain' | 'skinny_to_muscular' | 'fat_to_muscular';
  dailyCalories: number;
  macroSplit: {
    protein: number;
    carbs: number;
    fats: number;
  };
  meals: Meal[];
  hydration: string;
  supplements: string[];
  tips: string[];
}

interface DietState {
  dietPlans: DietPlan[];
  currentDietPlan: DietPlan | null;
  loading: boolean;
  error: string | null;
}

// Static data for diet plans based on body weight and fitness goals
const dietPlansData: DietPlan[] = [
  // FAT LOSS PLANS
  {
    id: 'diet-1',
    bodyWeightRange: '40-60 kg',
    fitnessGoal: 'fat_loss',
    dailyCalories: 1400,
    macroSplit: {
      protein: 40,
      carbs: 30,
      fats: 30
    },
    meals: [
      {
        id: 'meal-1',
        name: 'Breakfast',
        foods: [
          '2 boiled eggs',
          '1 slice whole wheat toast',
          '1/2 cup oatmeal with berries',
          'Black coffee or green tea'
        ],
        calories: 350,
        protein: 20,
        carbs: 35,
        fats: 12,
        timing: '7:00 AM'
      },
      {
        id: 'meal-2',
        name: 'Mid-Morning Snack',
        foods: [
          '1 apple',
          '10 almonds',
          'Green tea'
        ],
        calories: 150,
        protein: 3,
        carbs: 25,
        fats: 5,
        timing: '10:00 AM'
      },
      {
        id: 'meal-3',
        name: 'Lunch',
        foods: [
          '100g grilled chicken breast',
          '1 cup mixed vegetables',
          '1/2 cup brown rice',
          'Mixed salad with lemon dressing'
        ],
        calories: 400,
        protein: 35,
        carbs: 40,
        fats: 8,
        timing: '1:00 PM'
      },
      {
        id: 'meal-4',
        name: 'Evening Snack',
        foods: [
          '1 Greek yogurt',
          '1/2 cup cucumber slices'
        ],
        calories: 150,
        protein: 15,
        carbs: 10,
        fats: 5,
        timing: '4:00 PM'
      },
      {
        id: 'meal-5',
        name: 'Dinner',
        foods: [
          '100g grilled fish or tofu',
          'Steamed vegetables',
          'Small portion of quinoa'
        ],
        calories: 350,
        protein: 30,
        carbs: 30,
        fats: 10,
        timing: '7:00 PM'
      }
    ],
    hydration: 'Drink 2-3 liters of water daily. Include lemon water in the morning.',
    supplements: [
      'Multivitamin',
      'Omega-3 fish oil',
      'Vitamin D3',
      'Green tea extract (optional)'
    ],
    tips: [
      'Eat slowly and mindfully',
      'Prioritize protein at every meal',
      'Limit processed foods and added sugars',
      'Include fiber-rich vegetables',
      'Get adequate sleep (7-8 hours)'
    ]
  },
  {
    id: 'diet-2',
    bodyWeightRange: '61-80 kg',
    fitnessGoal: 'fat_loss',
    dailyCalories: 1800,
    macroSplit: {
      protein: 40,
      carbs: 30,
      fats: 30
    },
    meals: [
      {
        id: 'meal-6',
        name: 'Breakfast',
        foods: [
          '3 egg omelet with vegetables',
          '2 slices whole wheat toast',
          '1 cup oatmeal with berries and nuts',
          'Black coffee or green tea'
        ],
        calories: 450,
        protein: 30,
        carbs: 45,
        fats: 15,
        timing: '7:00 AM'
      },
      {
        id: 'meal-7',
        name: 'Mid-Morning Snack',
        foods: [
          '1 banana',
          '15 almonds',
          'Green tea'
        ],
        calories: 200,
        protein: 4,
        carbs: 30,
        fats: 8,
        timing: '10:00 AM'
      },
      {
        id: 'meal-8',
        name: 'Lunch',
        foods: [
          '150g grilled chicken breast',
          '1.5 cups mixed vegetables',
          '1 cup brown rice',
          'Large mixed salad with olive oil dressing'
        ],
        calories: 500,
        protein: 45,
        carbs: 50,
        fats: 12,
        timing: '1:00 PM'
      },
      {
        id: 'meal-9',
        name: 'Evening Snack',
        foods: [
          '1 Greek yogurt with berries',
          '1/2 cup hummus with carrot sticks'
        ],
        calories: 200,
        protein: 18,
        carbs: 15,
        fats: 6,
        timing: '4:00 PM'
      },
      {
        id: 'meal-10',
        name: 'Dinner',
        foods: [
          '150g grilled fish or lean beef',
          'Large portion of steamed vegetables',
          '1/2 cup quinoa or sweet potato'
        ],
        calories: 450,
        protein: 40,
        carbs: 35,
        fats: 12,
        timing: '7:00 PM'
      }
    ],
    hydration: 'Drink 3-4 liters of water daily. Include lemon water and herbal teas.',
    supplements: [
      'Multivitamin',
      'Omega-3 fish oil',
      'Vitamin D3',
      'Protein powder (optional)',
      'Green tea extract'
    ],
    tips: [
      'Track your calories and macros',
      'Eat protein with every meal',
      'Choose whole foods over processed',
      'Include healthy fats',
      'Stay consistent with meal timing'
    ]
  },
  {
    id: 'diet-3',
    bodyWeightRange: '81-100+ kg',
    fitnessGoal: 'fat_loss',
    dailyCalories: 2200,
    macroSplit: {
      protein: 40,
      carbs: 30,
      fats: 30
    },
    meals: [
      {
        id: 'meal-11',
        name: 'Breakfast',
        foods: [
          '4 egg omelet with vegetables',
          '2 slices whole wheat toast with avocado',
          '1.5 cups oatmeal with berries and nuts',
          'Black coffee or green tea'
        ],
        calories: 550,
        protein: 35,
        carbs: 55,
        fats: 20,
        timing: '7:00 AM'
      },
      {
        id: 'meal-12',
        name: 'Mid-Morning Snack',
        foods: [
          '1 large banana',
          '20 almonds',
          '1 cup green tea'
        ],
        calories: 250,
        protein: 5,
        carbs: 35,
        fats: 10,
        timing: '10:00 AM'
      },
      {
        id: 'meal-13',
        name: 'Lunch',
        foods: [
          '200g grilled chicken breast',
          '2 cups mixed vegetables',
          '1.5 cups brown rice',
          'Large mixed salad with olive oil dressing'
        ],
        calories: 600,
        protein: 55,
        carbs: 60,
        fats: 15,
        timing: '1:00 PM'
      },
      {
        id: 'meal-14',
        name: 'Evening Snack',
        foods: [
          '1 large Greek yogurt with berries',
          '1 cup hummus with vegetables'
        ],
        calories: 250,
        protein: 20,
        carbs: 20,
        fats: 8,
        timing: '4:00 PM'
      },
      {
        id: 'meal-15',
        name: 'Dinner',
        foods: [
          '200g grilled fish or lean beef',
          'Large portion of steamed vegetables',
          '1 cup quinoa or sweet potato'
        ],
        calories: 550,
        protein: 50,
        carbs: 40,
        fats: 15,
        timing: '7:00 PM'
      }
    ],
    hydration: 'Drink 4-5 liters of water daily. Include lemon water, herbal teas, and electrolytes.',
    supplements: [
      'Multivitamin',
      'Omega-3 fish oil',
      'Vitamin D3',
      'Protein powder',
      'Green tea extract',
      'CLA (optional)'
    ],
    tips: [
      'Track all your food intake',
      'Prioritize lean protein sources',
      'Choose complex carbohydrates',
      'Include healthy fats',
      'Consider intermittent fasting'
    ]
  },
  // MUSCLE GAIN PLANS
  {
    id: 'diet-4',
    bodyWeightRange: '40-60 kg',
    fitnessGoal: 'muscle_gain',
    dailyCalories: 2200,
    macroSplit: {
      protein: 35,
      carbs: 45,
      fats: 20
    },
    meals: [
      {
        id: 'meal-16',
        name: 'Breakfast',
        foods: [
          '4 whole eggs (scrambled)',
          '2 slices whole wheat toast',
          '1 cup oatmeal with banana and honey',
          '1 glass of milk'
        ],
        calories: 550,
        protein: 30,
        carbs: 60,
        fats: 18,
        timing: '7:00 AM'
      },
      {
        id: 'meal-17',
        name: 'Mid-Morning Snack',
        foods: [
          '1 protein shake with milk',
          '1 banana',
          'Handful of mixed nuts'
        ],
        calories: 300,
        protein: 25,
        carbs: 35,
        fats: 10,
        timing: '10:00 AM'
      },
      {
        id: 'meal-18',
        name: 'Lunch',
        foods: [
          '150g grilled chicken breast',
          '1.5 cups brown rice',
          '1 cup mixed vegetables',
          '1 tablespoon olive oil'
        ],
        calories: 550,
        protein: 40,
        carbs: 60,
        fats: 12,
        timing: '1:00 PM'
      },
      {
        id: 'meal-19',
        name: 'Pre-Workout Snack',
        foods: [
          '1 banana',
          '1 slice whole wheat bread with peanut butter'
        ],
        calories: 250,
        protein: 8,
        carbs: 35,
        fats: 8,
        timing: '4:00 PM'
      },
      {
        id: 'meal-20',
        name: 'Post-Workout',
        foods: [
          '1 protein shake with banana',
          '1 cup Greek yogurt'
        ],
        calories: 300,
        protein: 35,
        carbs: 30,
        fats: 5,
        timing: '6:00 PM'
      },
      {
        id: 'meal-21',
        name: 'Dinner',
        foods: [
          '150g grilled fish or lean beef',
          '1 cup sweet potato',
          'Steamed vegetables',
          '1 tablespoon olive oil'
        ],
        calories: 450,
        protein: 35,
        carbs: 40,
        fats: 12,
        timing: '8:00 PM'
      }
    ],
    hydration: 'Drink 3-4 liters of water daily. Include milk and fruit juices.',
    supplements: [
      'Whey protein powder',
      'Creatine monohydrate',
      'Multivitamin',
      'Omega-3 fish oil',
      'Vitamin D3'
    ],
    tips: [
      'Eat every 2-3 hours',
      'Consume protein post-workout',
      'Don\'t fear carbohydrates',
      'Include healthy fats',
      'Get adequate sleep for recovery'
    ]
  },
  {
    id: 'diet-5',
    bodyWeightRange: '61-80 kg',
    fitnessGoal: 'muscle_gain',
    dailyCalories: 2800,
    macroSplit: {
      protein: 35,
      carbs: 45,
      fats: 20
    },
    meals: [
      {
        id: 'meal-22',
        name: 'Breakfast',
        foods: [
          '5 whole eggs (scrambled with vegetables)',
          '3 slices whole wheat toast with butter',
          '1.5 cups oatmeal with banana, honey, and nuts',
          '1 glass of milk'
        ],
        calories: 700,
        protein: 38,
        carbs: 75,
        fats: 22,
        timing: '7:00 AM'
      },
      {
        id: 'meal-23',
        name: 'Mid-Morning Snack',
        foods: [
          '1 protein shake with milk and banana',
          'Handful of mixed nuts',
          '1 apple'
        ],
        calories: 400,
        protein: 30,
        carbs: 45,
        fats: 12,
        timing: '10:00 AM'
      },
      {
        id: 'meal-24',
        name: 'Lunch',
        foods: [
          '200g grilled chicken breast',
          '2 cups brown rice',
          '1.5 cups mixed vegetables',
          '2 tablespoons olive oil'
        ],
        calories: 700,
        protein: 50,
        carbs: 75,
        fats: 18,
        timing: '1:00 PM'
      },
      {
        id: 'meal-25',
        name: 'Pre-Workout Snack',
        foods: [
          '2 bananas',
          '2 slices whole wheat bread with peanut butter',
          '1 cup milk'
        ],
        calories: 350,
        protein: 15,
        carbs: 50,
        fats: 10,
        timing: '4:00 PM'
      },
      {
        id: 'meal-26',
        name: 'Post-Workout',
        foods: [
          '2 scoops protein shake with banana',
          '1 cup Greek yogurt with honey'
        ],
        calories: 400,
        protein: 45,
        carbs: 40,
        fats: 6,
        timing: '6:30 PM'
      },
      {
        id: 'meal-27',
        name: 'Dinner',
        foods: [
          '200g grilled fish or lean beef',
          '1.5 cups sweet potato',
          'Large portion of steamed vegetables',
          '2 tablespoons olive oil'
        ],
        calories: 550,
        protein: 45,
        carbs: 50,
        fats: 16,
        timing: '8:30 PM'
      }
    ],
    hydration: 'Drink 4-5 liters of water daily. Include milk, fruit juices, and sports drinks during workouts.',
    supplements: [
      'Whey protein powder',
      'Creatine monohydrate (5g daily)',
      'Multivitamin',
      'Omega-3 fish oil',
      'Vitamin D3',
      'BCAA (optional during workouts)'
    ],
    tips: [
      'Maintain consistent calorie surplus',
      'Eat 5-6 meals per day',
      'Time carbohydrates around workouts',
      'Prioritize protein intake',
      'Track your progress weekly'
    ]
  },
  {
    id: 'diet-6',
    bodyWeightRange: '81-100+ kg',
    fitnessGoal: 'muscle_gain',
    dailyCalories: 3500,
    macroSplit: {
      protein: 35,
      carbs: 45,
      fats: 20
    },
    meals: [
      {
        id: 'meal-28',
        name: 'Breakfast',
        foods: [
          '6 whole eggs (scrambled with vegetables)',
          '4 slices whole wheat toast with butter',
          '2 cups oatmeal with banana, honey, and nuts',
          '1 large glass of milk'
        ],
        calories: 900,
        protein: 45,
        carbs: 95,
        fats: 28,
        timing: '7:00 AM'
      },
      {
        id: 'meal-29',
        name: 'Mid-Morning Snack',
        foods: [
          '2 scoops protein shake with milk and banana',
          '2 handfuls of mixed nuts',
          '1 apple and 1 orange'
        ],
        calories: 500,
        protein: 40,
        carbs: 55,
        fats: 15,
        timing: '10:00 AM'
      },
      {
        id: 'meal-30',
        name: 'Lunch',
        foods: [
          '250g grilled chicken breast',
          '2.5 cups brown rice',
          '2 cups mixed vegetables',
          '3 tablespoons olive oil'
        ],
        calories: 900,
        protein: 60,
        carbs: 95,
        fats: 24,
        timing: '1:00 PM'
      },
      {
        id: 'meal-31',
        name: 'Pre-Workout Snack',
        foods: [
          '3 bananas',
          '3 slices whole wheat bread with peanut butter',
          '1 large glass of milk'
        ],
        calories: 450,
        protein: 20,
        carbs: 65,
        fats: 14,
        timing: '4:00 PM'
      },
      {
        id: 'meal-32',
        name: 'Post-Workout',
        foods: [
          '3 scoops protein shake with 2 bananas',
          '1.5 cups Greek yogurt with honey and nuts'
        ],
        calories: 550,
        protein: 55,
        carbs: 55,
        fats: 8,
        timing: '6:30 PM'
      },
      {
        id: 'meal-33',
        name: 'Dinner',
        foods: [
          '250g grilled fish or lean beef',
          '2 cups sweet potato',
          'Large portion of steamed vegetables',
          '3 tablespoons olive oil'
        ],
        calories: 700,
        protein: 55,
        carbs: 65,
        fats: 20,
        timing: '8:30 PM'
      }
    ],
    hydration: 'Drink 5-6 liters of water daily. Include milk, fruit juices, and electrolyte drinks.',
    supplements: [
      'Whey protein powder',
      'Creatine monohydrate (5g daily)',
      'Mass gainer (optional)',
      'Multivitamin',
      'Omega-3 fish oil',
      'Vitamin D3',
      'ZMA (before bed)',
      'BCAA during workouts'
    ],
    tips: [
      'Maintain significant calorie surplus',
      'Eat 6-7 meals per day',
      'Carb load around workouts',
      'Don\'t skip meals',
      'Monitor body composition weekly'
    ]
  },
  // SKINNY TO MUSCULAR PLANS
  {
    id: 'diet-7',
    bodyWeightRange: '40-60 kg',
    fitnessGoal: 'skinny_to_muscular',
    dailyCalories: 2800,
    macroSplit: {
      protein: 30,
      carbs: 50,
      fats: 20
    },
    meals: [
      {
        id: 'meal-34',
        name: 'Breakfast',
        foods: [
          '5 whole eggs',
          '3 slices whole wheat toast with butter',
          '2 cups oatmeal with banana, honey, and peanut butter',
          '1 large glass of whole milk'
        ],
        calories: 750,
        protein: 32,
        carbs: 85,
        fats: 24,
        timing: '7:00 AM'
      },
      {
        id: 'meal-35',
        name: 'Mid-Morning Snack',
        foods: [
          '1 protein shake with whole milk',
          '2 bananas',
          'Handful of mixed nuts'
        ],
        calories: 400,
        protein: 25,
        carbs: 50,
        fats: 12,
        timing: '10:00 AM'
      },
      {
        id: 'meal-36',
        name: 'Lunch',
        foods: [
          '200g grilled chicken breast',
          '2.5 cups brown rice',
          '1.5 cups mixed vegetables',
          '2 tablespoons olive oil'
        ],
        calories: 700,
        protein: 50,
        carbs: 85,
        fats: 18,
        timing: '1:00 PM'
      },
      {
        id: 'meal-37',
        name: 'Pre-Workout Snack',
        foods: [
          '2 bananas',
          '2 slices whole wheat bread with peanut butter',
          '1 glass of whole milk'
        ],
        calories: 400,
        protein: 12,
        carbs: 55,
        fats: 14,
        timing: '4:00 PM'
      },
      {
        id: 'meal-38',
        name: 'Post-Workout',
        foods: [
          '2 scoops protein shake with whole milk and banana',
          '1 cup Greek yogurt with honey'
        ],
        calories: 450,
        protein: 40,
        carbs: 45,
        fats: 10,
        timing: '6:30 PM'
      },
      {
        id: 'meal-39',
        name: 'Dinner',
        foods: [
          '200g grilled fish or lean beef',
          '1.5 cups sweet potato',
          'Steamed vegetables',
          '2 tablespoons olive oil'
        ],
        calories: 550,
        protein: 45,
        carbs: 50,
        fats: 16,
        timing: '8:30 PM'
      },
      {
        id: 'meal-40',
        name: 'Before Bed',
        foods: [
          '1 glass of whole milk',
          '1 tablespoon peanut butter',
          '1 banana'
        ],
        calories: 300,
        protein: 10,
        carbs: 35,
        fats: 12,
        timing: '10:00 PM'
      }
    ],
    hydration: 'Drink 4-5 liters of water daily. Include whole milk and fruit juices.',
    supplements: [
      'Whey protein powder',
      'Creatine monohydrate',
      'Mass gainer (optional)',
      'Multivitamin',
      'Omega-3 fish oil',
      'Vitamin D3',
      'ZMA (before bed)'
    ],
    tips: [
      'Eat frequently, don\'t skip meals',
      'Focus on calorie-dense foods',
      'Include healthy fats',
      'Drink milk for extra calories',
      'Be patient with weight gain'
    ]
  },
  {
    id: 'diet-8',
    bodyWeightRange: '61-80 kg',
    fitnessGoal: 'skinny_to_muscular',
    dailyCalories: 3500,
    macroSplit: {
      protein: 30,
      carbs: 50,
      fats: 20
    },
    meals: [
      {
        id: 'meal-41',
        name: 'Breakfast',
        foods: [
          '6 whole eggs',
          '4 slices whole wheat toast with butter',
          '2.5 cups oatmeal with banana, honey, and peanut butter',
          '1 large glass of whole milk'
        ],
        calories: 900,
        protein: 38,
        carbs: 100,
        fats: 28,
        timing: '7:00 AM'
      },
      {
        id: 'meal-42',
        name: 'Mid-Morning Snack',
        foods: [
          '2 scoops protein shake with whole milk',
          '3 bananas',
          '2 handfuls of mixed nuts'
        ],
        calories: 550,
        protein: 35,
        carbs: 65,
        fats: 18,
        timing: '10:00 AM'
      },
      {
        id: 'meal-43',
        name: 'Lunch',
        foods: [
          '250g grilled chicken breast',
          '3 cups brown rice',
          '2 cups mixed vegetables',
          '3 tablespoons olive oil'
        ],
        calories: 900,
        protein: 60,
        carbs: 100,
        fats: 24,
        timing: '1:00 PM'
      },
      {
        id: 'meal-44',
        name: 'Pre-Workout Snack',
        foods: [
          '3 bananas',
          '3 slices whole wheat bread with peanut butter',
          '1 large glass of whole milk'
        ],
        calories: 500,
        protein: 18,
        carbs: 70,
        fats: 18,
        timing: '4:00 PM'
      },
      {
        id: 'meal-45',
        name: 'Post-Workout',
        foods: [
          '3 scoops protein shake with whole milk and 2 bananas',
          '1.5 cups Greek yogurt with honey and nuts'
        ],
        calories: 600,
        protein: 55,
        carbs: 60,
        fats: 12,
        timing: '6:30 PM'
      },
      {
        id: 'meal-46',
        name: 'Dinner',
        foods: [
          '250g grilled fish or lean beef',
          '2 cups sweet potato',
          'Large portion of steamed vegetables',
          '3 tablespoons olive oil'
        ],
        calories: 700,
        protein: 55,
        carbs: 65,
        fats: 20,
        timing: '8:30 PM'
      },
      {
        id: 'meal-47',
        name: 'Before Bed',
        foods: [
          '1 large glass of whole milk',
          '2 tablespoons peanut butter',
          '1 banana'
        ],
        calories: 400,
        protein: 15,
        carbs: 45,
        fats: 18,
        timing: '10:00 PM'
      }
    ],
    hydration: 'Drink 5-6 liters of water daily. Include whole milk, fruit juices, and smoothies.',
    supplements: [
      'Whey protein powder',
      'Creatine monohydrate (5g daily)',
      'Mass gainer',
      'Multivitamin',
      'Omega-3 fish oil',
      'Vitamin D3',
      'ZMA (before bed)',
      'BCAA during workouts'
    ],
    tips: [
      'Maintain aggressive calorie surplus',
      'Eat 6-7 meals daily',
      'Choose calorie-dense foods',
      'Don\'t fear carbohydrates',
      'Track weight gain weekly'
    ]
  },
  // FAT TO MUSCULAR PLANS
  {
    id: 'diet-9',
    bodyWeightRange: '61-80 kg',
    fitnessGoal: 'fat_to_muscular',
    dailyCalories: 2400,
    macroSplit: {
      protein: 40,
      carbs: 35,
      fats: 25
    },
    meals: [
      {
        id: 'meal-48',
        name: 'Breakfast',
        foods: [
          '4 whole eggs (2 whole, 2 whites)',
          '2 slices whole wheat toast with avocado',
          '1 cup oatmeal with berries',
          'Black coffee or green tea'
        ],
        calories: 500,
        protein: 30,
        carbs: 50,
        fats: 18,
        timing: '7:00 AM'
      },
      {
        id: 'meal-49',
        name: 'Mid-Morning Snack',
        foods: [
          '1 protein shake with water',
          '1 apple',
          '15 almonds'
        ],
        calories: 250,
        protein: 25,
        carbs: 25,
        fats: 8,
        timing: '10:00 AM'
      },
      {
        id: 'meal-50',
        name: 'Lunch',
        foods: [
          '180g grilled chicken breast',
          '1.5 cups brown rice',
          '1.5 cups mixed vegetables',
          '1 tablespoon olive oil'
        ],
        calories: 550,
        protein: 50,
        carbs: 55,
        fats: 12,
        timing: '1:00 PM'
      },
      {
        id: 'meal-51',
        name: 'Pre-Workout Snack',
        foods: [
          '1 banana',
          '1 slice whole wheat bread with peanut butter'
        ],
        calories: 250,
        protein: 8,
        carbs: 35,
        fats: 8,
        timing: '4:00 PM'
      },
      {
        id: 'meal-52',
        name: 'Post-Workout',
        foods: [
          '1.5 scoops protein shake with banana',
          '1 cup Greek yogurt'
        ],
        calories: 350,
        protein: 40,
        carbs: 30,
        fats: 6,
        timing: '6:30 PM'
      },
      {
        id: 'meal-53',
        name: 'Dinner',
        foods: [
          '180g grilled fish or lean beef',
          '1 cup sweet potato',
          'Large portion of steamed vegetables',
          '1 tablespoon olive oil'
        ],
        calories: 500,
        protein: 45,
        carbs: 40,
        fats: 12,
        timing: '8:00 PM'
      }
    ],
    hydration: 'Drink 3-4 liters of water daily. Include green tea and herbal teas.',
    supplements: [
      'Whey protein powder',
      'Creatine monohydrate',
      'Multivitamin',
      'Omega-3 fish oil',
      'Vitamin D3',
      'Green tea extract'
    ],
    tips: [
      'Maintain slight calorie surplus',
      'Prioritize protein intake',
      'Time carbs around workouts',
      'Include healthy fats',
      'Monitor body composition'
    ]
  },
  {
    id: 'diet-10',
    bodyWeightRange: '81-100+ kg',
    fitnessGoal: 'fat_to_muscular',
    dailyCalories: 3000,
    macroSplit: {
      protein: 40,
      carbs: 35,
      fats: 25
    },
    meals: [
      {
        id: 'meal-54',
        name: 'Breakfast',
        foods: [
          '5 whole eggs (3 whole, 2 whites)',
          '3 slices whole wheat toast with avocado',
          '1.5 cups oatmeal with berries and nuts',
          'Black coffee or green tea'
        ],
        calories: 650,
        protein: 38,
        carbs: 65,
        fats: 22,
        timing: '7:00 AM'
      },
      {
        id: 'meal-55',
        name: 'Mid-Morning Snack',
        foods: [
          '1.5 scoops protein shake with water',
          '1 banana and 1 apple',
          '20 almonds'
        ],
        calories: 350,
        protein: 35,
        carbs: 35,
        fats: 10,
        timing: '10:00 AM'
      },
      {
        id: 'meal-56',
        name: 'Lunch',
        foods: [
          '220g grilled chicken breast',
          '2 cups brown rice',
          '2 cups mixed vegetables',
          '2 tablespoons olive oil'
        ],
        calories: 750,
        protein: 60,
        carbs: 75,
        fats: 18,
        timing: '1:00 PM'
      },
      {
        id: 'meal-57',
        name: 'Pre-Workout Snack',
        foods: [
          '2 bananas',
          '2 slices whole wheat bread with peanut butter'
        ],
        calories: 350,
        protein: 12,
        carbs: 50,
        fats: 12,
        timing: '4:00 PM'
      },
      {
        id: 'meal-58',
        name: 'Post-Workout',
        foods: [
          '2 scoops protein shake with 2 bananas',
          '1.5 cups Greek yogurt with honey'
        ],
        calories: 450,
        protein: 50,
        carbs: 45,
        fats: 8,
        timing: '6:30 PM'
      },
      {
        id: 'meal-59',
        name: 'Dinner',
        foods: [
          '220g grilled fish or lean beef',
          '1.5 cups sweet potato',
          'Large portion of steamed vegetables',
          '2 tablespoons olive oil'
        ],
        calories: 650,
        protein: 55,
        carbs: 50,
        fats: 18,
        timing: '8:00 PM'
      }
    ],
    hydration: 'Drink 4-5 liters of water daily. Include green tea, herbal teas, and electrolytes.',
    supplements: [
      'Whey protein powder',
      'Creatine monohydrate (5g daily)',
      'Multivitamin',
      'Omega-3 fish oil',
      'Vitamin D3',
      'Green tea extract',
      'CLA (optional)'
    ],
    tips: [
      'Maintain moderate calorie surplus',
      'High protein intake is crucial',
      'Carb cycling can be effective',
      'Include healthy fats',
      'Track progress bi-weekly'
    ]
  }
];

const initialState: DietState = {
  dietPlans: dietPlansData,
  currentDietPlan: null,
  loading: false,
  error: null,
};

// Async thunks
export const fetchDietPlans = createAsyncThunk(
  'diet/fetchPlans',
  async () => {
    const response = await fetch('http://localhost:8080/api/diet/plans', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (!response.ok) throw new Error('Failed to fetch diet plans');
    return await response.json();
  }
);

export const getDietPlanByGoal = createAsyncThunk(
  'diet/getPlanByGoal',
  async ({ goal, bodyWeight }: { goal: string; bodyWeight: number }) => {
    const response = await fetch(
      `http://localhost:8080/api/diet/plan?goal=${goal}&weight=${bodyWeight}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }
    );
    if (!response.ok) throw new Error('Failed to get diet plan');
    return await response.json();
  }
);

const dietSlice = createSlice({
  name: 'diet',
  initialState,
  reducers: {
    setCurrentDietPlan: (state, action: PayloadAction<DietPlan>) => {
      state.currentDietPlan = action.payload;
    },
    clearCurrentDietPlan: (state) => {
      state.currentDietPlan = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDietPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDietPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.dietPlans = action.payload;
      })
      .addCase(fetchDietPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch diet plans';
      })
      .addCase(getDietPlanByGoal.fulfilled, (state, action) => {
        state.currentDietPlan = action.payload;
      });
  },
});

export const { setCurrentDietPlan, clearCurrentDietPlan } = dietSlice.actions;
export default dietSlice.reducer;

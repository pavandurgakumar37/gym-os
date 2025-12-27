import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  restTime: string;
  description: string;
  muscleGroup: string;
  equipment?: string;
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export interface WorkoutPlan {
  id: string;
  level: 'beginner' | 'moderate' | 'advanced' | 'pro' | 'elite' | 'god';
  name: string;
  description: string;
  duration: string;
  daysPerWeek: number;
  schedule: WorkoutDay[];
  fitnessGoals: string[];
  estimatedCaloriesBurn: number;
}

export interface WorkoutProgram {
  id: string;
  name: string;
  description: string;
  plans: WorkoutPlan[];
  category: string;
}

interface WorkoutState {
  workoutPlans: WorkoutPlan[];
  workoutPrograms: WorkoutProgram[];
  currentWorkoutPlan: WorkoutPlan | null;
  loading: boolean;
  error: string | null;
}

// Static data for workout plans (will be replaced with MongoDB data)
const workoutPlansData: WorkoutPlan[] = [
  {
    id: 'wp-1',
    level: 'beginner',
    name: 'Foundation Builder',
    description: 'Perfect for those starting their fitness journey. Focus on form and building basic strength.',
    duration: '8 weeks',
    daysPerWeek: 3,
    schedule: [
      {
        day: 'Monday',
        focus: 'Full Body',
        exercises: [
          {
            id: 'ex-1',
            name: 'Bodyweight Squats',
            sets: 3,
            reps: '12-15',
            restTime: '60s',
            description: 'Stand with feet shoulder-width apart, lower into squat, push back up',
            muscleGroup: 'Legs',
            equipment: 'None'
          },
          {
            id: 'ex-2',
            name: 'Push-ups (knees if needed)',
            sets: 3,
            reps: '8-12',
            restTime: '60s',
            description: 'Lower body until chest touches floor, push back up',
            muscleGroup: 'Chest',
            equipment: 'None'
          },
          {
            id: 'ex-3',
            name: 'Dumbbell Rows',
            sets: 3,
            reps: '10-12 each',
            restTime: '60s',
            description: 'Bend over, pull dumbbell to chest, lower slowly',
            muscleGroup: 'Back',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-4',
            name: 'Plank',
            sets: 3,
            reps: '30-45s hold',
            restTime: '45s',
            description: 'Hold plank position with straight body',
            muscleGroup: 'Core',
            equipment: 'None'
          }
        ]
      },
      {
        day: 'Wednesday',
        focus: 'Full Body',
        exercises: [
          {
            id: 'ex-5',
            name: 'Lunges',
            sets: 3,
            reps: '10 each leg',
            restTime: '60s',
            description: 'Step forward, lower back knee, return to start',
            muscleGroup: 'Legs',
            equipment: 'None'
          },
          {
            id: 'ex-6',
            name: 'Overhead Press',
            sets: 3,
            reps: '8-10',
            restTime: '60s',
            description: 'Press dumbbells overhead from shoulder height',
            muscleGroup: 'Shoulders',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-7',
            name: 'Dumbbell Deadlift',
            sets: 3,
            reps: '10-12',
            restTime: '90s',
            description: 'Hinge at hips, lower weights, return to standing',
            muscleGroup: 'Back/Legs',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-8',
            name: 'Russian Twists',
            sets: 3,
            reps: '20 total',
            restTime: '45s',
            description: 'Sit, lean back, twist torso side to side',
            muscleGroup: 'Core',
            equipment: 'None'
          }
        ]
      },
      {
        day: 'Friday',
        focus: 'Full Body',
        exercises: [
          {
            id: 'ex-9',
            name: 'Glute Bridges',
            sets: 3,
            reps: '15',
            restTime: '60s',
            description: 'Lie on back, lift hips, squeeze glutes',
            muscleGroup: 'Legs',
            equipment: 'None'
          },
          {
            id: 'ex-10',
            name: 'Dumbbell Chest Press',
            sets: 3,
            reps: '10-12',
            restTime: '60s',
            description: 'Lie on bench, press dumbbells from chest',
            muscleGroup: 'Chest',
            equipment: 'Dumbbells, Bench'
          },
          {
            id: 'ex-11',
            name: 'Lat Pulldowns',
            sets: 3,
            reps: '10-12',
            restTime: '60s',
            description: 'Pull bar down to chest, control return',
            muscleGroup: 'Back',
            equipment: 'Cable Machine'
          },
          {
            id: 'ex-12',
            name: 'Mountain Climbers',
            sets: 3,
            reps: '30s',
            restTime: '45s',
            description: 'Alternate bringing knees to chest in plank position',
            muscleGroup: 'Core/Cardio',
            equipment: 'None'
          }
        ]
      }
    ],
    fitnessGoals: ['fat_loss', 'muscle_gain', 'skinny_to_muscular', 'fat_to_muscular'],
    estimatedCaloriesBurn: 250
  },
  {
    id: 'wp-2',
    level: 'moderate',
    name: 'Strength Builder',
    description: 'Intermediate program for those ready to increase intensity and add more exercises.',
    duration: '10 weeks',
    daysPerWeek: 4,
    schedule: [
      {
        day: 'Monday',
        focus: 'Upper Body Push',
        exercises: [
          {
            id: 'ex-13',
            name: 'Barbell Bench Press',
            sets: 4,
            reps: '8-10',
            restTime: '90s',
            description: 'Lie on bench, lower bar to chest, press up',
            muscleGroup: 'Chest',
            equipment: 'Barbell, Bench'
          },
          {
            id: 'ex-14',
            name: 'Incline Dumbbell Press',
            sets: 3,
            reps: '10-12',
            restTime: '75s',
            description: 'Press dumbbells on incline bench',
            muscleGroup: 'Chest',
            equipment: 'Dumbbells, Incline Bench'
          },
          {
            id: 'ex-15',
            name: 'Overhead Barbell Press',
            sets: 4,
            reps: '8-10',
            restTime: '90s',
            description: 'Press barbell overhead from shoulders',
            muscleGroup: 'Shoulders',
            equipment: 'Barbell'
          },
          {
            id: 'ex-16',
            name: 'Lateral Raises',
            sets: 3,
            reps: '12-15',
            restTime: '60s',
            description: 'Raise dumbbells to shoulder height',
            muscleGroup: 'Shoulders',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-17',
            name: 'Tricep Dips',
            sets: 3,
            reps: '10-12',
            restTime: '60s',
            description: 'Lower body on dip bars, push back up',
            muscleGroup: 'Triceps',
            equipment: 'Dip Bars'
          }
        ]
      },
      {
        day: 'Tuesday',
        focus: 'Lower Body',
        exercises: [
          {
            id: 'ex-18',
            name: 'Barbell Squats',
            sets: 4,
            reps: '8-10',
            restTime: '120s',
            description: 'Squat with barbell on back',
            muscleGroup: 'Legs',
            equipment: 'Barbell, Rack'
          },
          {
            id: 'ex-19',
            name: 'Romanian Deadlifts',
            sets: 4,
            reps: '8-10',
            restTime: '90s',
            description: 'Hinge at hips with barbell, lower to shins',
            muscleGroup: 'Hamstrings',
            equipment: 'Barbell'
          },
          {
            id: 'ex-20',
            name: 'Leg Press',
            sets: 3,
            reps: '12-15',
            restTime: '90s',
            description: 'Press platform away with legs',
            muscleGroup: 'Legs',
            equipment: 'Leg Press Machine'
          },
          {
            id: 'ex-21',
            name: 'Calf Raises',
            sets: 4,
            reps: '15-20',
            restTime: '60s',
            description: 'Rise onto toes, lower slowly',
            muscleGroup: 'Calves',
            equipment: 'None or Machine'
          }
        ]
      },
      {
        day: 'Thursday',
        focus: 'Upper Body Pull',
        exercises: [
          {
            id: 'ex-22',
            name: 'Pull-ups',
            sets: 4,
            reps: '6-10',
            restTime: '90s',
            description: 'Pull chin over bar, lower with control',
            muscleGroup: 'Back',
            equipment: 'Pull-up Bar'
          },
          {
            id: 'ex-23',
            name: 'Barbell Rows',
            sets: 4,
            reps: '8-10',
            restTime: '90s',
            description: 'Bend over, row barbell to chest',
            muscleGroup: 'Back',
            equipment: 'Barbell'
          },
          {
            id: 'ex-24',
            name: 'Face Pulls',
            sets: 3,
            reps: '12-15',
            restTime: '60s',
            description: 'Pull rope to face level',
            muscleGroup: 'Rear Delts',
            equipment: 'Cable Machine'
          },
          {
            id: 'ex-25',
            name: 'Barbell Curls',
            sets: 3,
            reps: '10-12',
            restTime: '60s',
            description: 'Curl barbell to shoulders',
            muscleGroup: 'Biceps',
            equipment: 'Barbell'
          }
        ]
      },
      {
        day: 'Friday',
        focus: 'Full Body & Core',
        exercises: [
          {
            id: 'ex-26',
            name: 'Deadlifts',
            sets: 4,
            reps: '5-8',
            restTime: '150s',
            description: 'Lift barbell from floor to standing',
            muscleGroup: 'Full Body',
            equipment: 'Barbell'
          },
          {
            id: 'ex-27',
            name: 'Dumbbell Lunges',
            sets: 3,
            reps: '10 each',
            restTime: '75s',
            description: 'Lunge forward with dumbbells',
            muscleGroup: 'Legs',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-28',
            name: 'Hanging Leg Raises',
            sets: 3,
            reps: '12-15',
            restTime: '60s',
            description: 'Hang, raise legs to parallel',
            muscleGroup: 'Core',
            equipment: 'Pull-up Bar'
          },
          {
            id: 'ex-29',
            name: 'Plank',
            sets: 3,
            reps: '60s hold',
            restTime: '45s',
            description: 'Hold plank position',
            muscleGroup: 'Core',
            equipment: 'None'
          }
        ]
      }
    ],
    fitnessGoals: ['muscle_gain', 'fat_to_muscular'],
    estimatedCaloriesBurn: 400
  },
  {
    id: 'wp-3',
    level: 'advanced',
    name: 'Hypertrophy Specialist',
    description: 'Advanced program focused on muscle growth with higher volume and intensity techniques.',
    duration: '12 weeks',
    daysPerWeek: 5,
    schedule: [
      {
        day: 'Monday',
        focus: 'Chest & Triceps',
        exercises: [
          {
            id: 'ex-30',
            name: 'Incline Barbell Bench Press',
            sets: 4,
            reps: '8-10',
            restTime: '90s',
            description: 'Press barbell on incline bench',
            muscleGroup: 'Chest',
            equipment: 'Barbell, Incline Bench'
          },
          {
            id: 'ex-31',
            name: 'Flat Dumbbell Press',
            sets: 4,
            reps: '10-12',
            restTime: '75s',
            description: 'Press dumbbells on flat bench',
            muscleGroup: 'Chest',
            equipment: 'Dumbbells, Bench'
          },
          {
            id: 'ex-32',
            name: 'Cable Flyes',
            sets: 3,
            reps: '12-15',
            restTime: '60s',
            description: 'Bring cables together in arc',
            muscleGroup: 'Chest',
            equipment: 'Cable Machine'
          },
          {
            id: 'ex-33',
            name: 'Skull Crushers',
            sets: 4,
            reps: '10-12',
            restTime: '75s',
            description: 'Lower bar to forehead, extend arms',
            muscleGroup: 'Triceps',
            equipment: 'Barbell, Bench'
          },
          {
            id: 'ex-34',
            name: 'Tricep Pushdowns',
            sets: 3,
            reps: '12-15',
            restTime: '60s',
            description: 'Push cable down, extend arms',
            muscleGroup: 'Triceps',
            equipment: 'Cable Machine'
          }
        ]
      },
      {
        day: 'Tuesday',
        focus: 'Back & Biceps',
        exercises: [
          {
            id: 'ex-35',
            name: 'Weighted Pull-ups',
            sets: 4,
            reps: '6-8',
            restTime: '120s',
            description: 'Pull-ups with added weight',
            muscleGroup: 'Back',
            equipment: 'Pull-up Bar, Weight Belt'
          },
          {
            id: 'ex-36',
            name: 'T-Bar Rows',
            sets: 4,
            reps: '8-10',
            restTime: '90s',
            description: 'Row T-bar to chest',
            muscleGroup: 'Back',
            equipment: 'T-Bar Machine'
          },
          {
            id: 'ex-37',
            name: 'Seated Cable Rows',
            sets: 3,
            reps: '10-12',
            restTime: '75s',
            description: 'Row cable to torso',
            muscleGroup: 'Back',
            equipment: 'Cable Machine'
          },
          {
            id: 'ex-38',
            name: 'Barbell Curls',
            sets: 4,
            reps: '8-10',
            restTime: '75s',
            description: 'Curl barbell to shoulders',
            muscleGroup: 'Biceps',
            equipment: 'Barbell'
          },
          {
            id: 'ex-39',
            name: 'Hammer Curls',
            sets: 3,
            reps: '10-12',
            restTime: '60s',
            description: 'Curl dumbbells with neutral grip',
            muscleGroup: 'Biceps',
            equipment: 'Dumbbells'
          }
        ]
      },
      {
        day: 'Wednesday',
        focus: 'Legs',
        exercises: [
          {
            id: 'ex-40',
            name: 'Barbell Squats',
            sets: 5,
            reps: '5-8',
            restTime: '180s',
            description: 'Squat with heavy barbell',
            muscleGroup: 'Legs',
            equipment: 'Barbell, Rack'
          },
          {
            id: 'ex-41',
            name: 'Bulgarian Split Squats',
            sets: 4,
            reps: '10 each',
            restTime: '90s',
            description: 'Lunge with back foot elevated',
            muscleGroup: 'Legs',
            equipment: 'Dumbbells, Bench'
          },
          {
            id: 'ex-42',
            name: 'Leg Extensions',
            sets: 4,
            reps: '12-15',
            restTime: '75s',
            description: 'Extend legs against resistance',
            muscleGroup: 'Quadriceps',
            equipment: 'Leg Extension Machine'
          },
          {
            id: 'ex-43',
            name: 'Lying Leg Curls',
            sets: 4,
            reps: '12-15',
            restTime: '75s',
            description: 'Curl legs toward glutes',
            muscleGroup: 'Hamstrings',
            equipment: 'Leg Curl Machine'
          },
          {
            id: 'ex-44',
            name: 'Walking Lunges',
            sets: 3,
            reps: '20 steps',
            restTime: '90s',
            description: 'Lunge forward continuously',
            muscleGroup: 'Legs',
            equipment: 'Dumbbells'
          }
        ]
      },
      {
        day: 'Thursday',
        focus: 'Shoulders & Abs',
        exercises: [
          {
            id: 'ex-45',
            name: 'Military Press',
            sets: 4,
            reps: '6-8',
            restTime: '120s',
            description: 'Press barbell overhead standing',
            muscleGroup: 'Shoulders',
            equipment: 'Barbell'
          },
          {
            id: 'ex-46',
            name: 'Arnold Press',
            sets: 3,
            reps: '10-12',
            restTime: '75s',
            description: 'Rotate and press dumbbells overhead',
            muscleGroup: 'Shoulders',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-47',
            name: 'Upright Rows',
            sets: 3,
            reps: '10-12',
            restTime: '60s',
            description: 'Pull bar up to chin',
            muscleGroup: 'Shoulders',
            equipment: 'Barbell'
          },
          {
            id: 'ex-48',
            name: 'Cable Crunches',
            sets: 4,
            reps: '15-20',
            restTime: '60s',
            description: 'Crunch against cable resistance',
            muscleGroup: 'Abs',
            equipment: 'Cable Machine'
          },
          {
            id: 'ex-49',
            name: 'Hanging Leg Raises',
            sets: 4,
            reps: '12-15',
            restTime: '60s',
            description: 'Raise legs while hanging',
            muscleGroup: 'Abs',
            equipment: 'Pull-up Bar'
          }
        ]
      },
      {
        day: 'Friday',
        focus: 'Full Body & Weak Points',
        exercises: [
          {
            id: 'ex-50',
            name: 'Deadlifts',
            sets: 4,
            reps: '4-6',
            restTime: '180s',
            description: 'Heavy deadlifts',
            muscleGroup: 'Full Body',
            equipment: 'Barbell'
          },
          {
            id: 'ex-51',
            name: 'Dips',
            sets: 4,
            reps: '8-12',
            restTime: '90s',
            description: 'Bodyweight or weighted dips',
            muscleGroup: 'Chest/Triceps',
            equipment: 'Dip Bars'
          },
          {
            id: 'ex-52',
            name: 'Chin-ups',
            sets: 4,
            reps: '6-10',
            restTime: '90s',
            description: 'Pull chin over bar with supinated grip',
            muscleGroup: 'Back/Biceps',
            equipment: 'Pull-up Bar'
          },
          {
            id: 'ex-53',
            name: 'Plank Variations',
            sets: 3,
            reps: '60s each',
            restTime: '45s',
            description: 'Front plank, side planks',
            muscleGroup: 'Core',
            equipment: 'None'
          }
        ]
      }
    ],
    fitnessGoals: ['muscle_gain', 'fat_to_muscular'],
    estimatedCaloriesBurn: 550
  },
  {
    id: 'wp-4',
    level: 'pro',
    name: 'Athletic Performance',
    description: 'Elite program for serious athletes focusing on power, speed, and functional strength.',
    duration: '16 weeks',
    daysPerWeek: 6,
    schedule: [
      {
        day: 'Monday',
        focus: 'Upper Body Power',
        exercises: [
          {
            id: 'ex-54',
            name: 'Bench Press',
            sets: 5,
            reps: '3-5',
            restTime: '180s',
            description: 'Heavy bench press for power',
            muscleGroup: 'Chest',
            equipment: 'Barbell, Bench'
          },
          {
            id: 'ex-55',
            name: 'Weighted Dips',
            sets: 4,
            reps: '6-8',
            restTime: '120s',
            description: 'Dips with added weight',
            muscleGroup: 'Chest/Triceps',
            equipment: 'Dip Bars, Weight Belt'
          },
          {
            id: 'ex-56',
            name: 'Overhead Press',
            sets: 5,
            reps: '3-5',
            restTime: '180s',
            description: 'Heavy overhead press',
            muscleGroup: 'Shoulders',
            equipment: 'Barbell'
          },
          {
            id: 'ex-57',
            name: 'Pendlay Rows',
            sets: 4,
            reps: '5-8',
            restTime: '120s',
            description: 'Explosive rows from floor',
            muscleGroup: 'Back',
            equipment: 'Barbell'
          }
        ]
      },
      {
        day: 'Tuesday',
        focus: 'Lower Body Power',
        exercises: [
          {
            id: 'ex-58',
            name: 'Back Squats',
            sets: 5,
            reps: '3-5',
            restTime: '240s',
            description: 'Heavy squats for power',
            muscleGroup: 'Legs',
            equipment: 'Barbell, Rack'
          },
          {
            id: 'ex-59',
            name: 'Box Jumps',
            sets: 4,
            reps: '8',
            restTime: '90s',
            description: 'Jump onto box explosively',
            muscleGroup: 'Legs/Plyometrics',
            equipment: 'Plyo Box'
          },
          {
            id: 'ex-60',
            name: 'Romanian Deadlifts',
            sets: 4,
            reps: '6-8',
            restTime: '120s',
            description: 'Heavy RDLs',
            muscleGroup: 'Hamstrings',
            equipment: 'Barbell'
          },
          {
            id: 'ex-61',
            name: 'Sprints',
            sets: 6,
            reps: '40m',
            restTime: '90s',
            description: 'Maximum effort sprints',
            muscleGroup: 'Cardio/Speed',
            equipment: 'None'
          }
        ]
      },
      {
        day: 'Wednesday',
        focus: 'Upper Body Hypertrophy',
        exercises: [
          {
            id: 'ex-62',
            name: 'Incline Dumbbell Press',
            sets: 4,
            reps: '8-10',
            restTime: '90s',
            description: 'Incline press for chest development',
            muscleGroup: 'Chest',
            equipment: 'Dumbbells, Incline Bench'
          },
          {
            id: 'ex-63',
            name: 'Pull-ups',
            sets: 5,
            reps: '6-10',
            restTime: '120s',
            description: 'Strict pull-ups',
            muscleGroup: 'Back',
            equipment: 'Pull-up Bar'
          },
          {
            id: 'ex-64',
            name: 'Lateral Raises',
            sets: 4,
            reps: '12-15',
            restTime: '60s',
            description: 'Shoulder isolation',
            muscleGroup: 'Shoulders',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-65',
            name: 'Face Pulls',
            sets: 4,
            reps: '15-20',
            restTime: '60s',
            description: 'Rear delt and rotator cuff',
            muscleGroup: 'Rear Delts',
            equipment: 'Cable Machine'
          },
          {
            id: 'ex-66',
            name: 'Barbell Curls',
            sets: 4,
            reps: '8-10',
            restTime: '75s',
            description: 'Heavy curls',
            muscleGroup: 'Biceps',
            equipment: 'Barbell'
          }
        ]
      },
      {
        day: 'Thursday',
        focus: 'Lower Body Hypertrophy',
        exercises: [
          {
            id: 'ex-67',
            name: 'Leg Press',
            sets: 4,
            reps: '10-12',
            restTime: '90s',
            description: 'High volume leg press',
            muscleGroup: 'Legs',
            equipment: 'Leg Press Machine'
          },
          {
            id: 'ex-68',
            name: 'Bulgarian Split Squats',
            sets: 4,
            reps: '12 each',
            restTime: '90s',
            description: 'Unilateral leg development',
            muscleGroup: 'Legs',
            equipment: 'Dumbbells, Bench'
          },
          {
            id: 'ex-69',
            name: 'Leg Extensions',
            sets: 4,
            reps: '15-20',
            restTime: '60s',
            description: 'Quad isolation',
            muscleGroup: 'Quadriceps',
            equipment: 'Leg Extension Machine'
          },
          {
            id: 'ex-70',
            name: 'Seated Calf Raises',
            sets: 5,
            reps: '15-20',
            restTime: '60s',
            description: 'Calf development',
            muscleGroup: 'Calves',
            equipment: 'Calf Machine'
          }
        ]
      },
      {
        day: 'Friday',
        focus: 'Full Body & Conditioning',
        exercises: [
          {
            id: 'ex-71',
            name: 'Deadlifts',
            sets: 4,
            reps: '3-5',
            restTime: '240s',
            description: 'Heavy deadlifts',
            muscleGroup: 'Full Body',
            equipment: 'Barbell'
          },
          {
            id: 'ex-72',
            name: 'Clean & Press',
            sets: 4,
            reps: '3-5',
            restTime: '180s',
            description: 'Full body explosive movement',
            muscleGroup: 'Full Body',
            equipment: 'Barbell'
          },
          {
            id: 'ex-73',
            name: 'Battle Ropes',
            sets: 4,
            reps: '30s',
            restTime: '60s',
            description: 'High intensity conditioning',
            muscleGroup: 'Cardio/Full Body',
            equipment: 'Battle Ropes'
          },
          {
            id: 'ex-74',
            name: 'Sled Push',
            sets: 4,
            reps: '30m',
            restTime: '90s',
            description: 'Explosive leg drive',
            muscleGroup: 'Legs/Conditioning',
            equipment: 'Sled'
          }
        ]
      },
      {
        day: 'Saturday',
        focus: 'Accessory & Recovery',
        exercises: [
          {
            id: 'ex-75',
            name: 'Face Pulls',
            sets: 4,
            reps: '15',
            restTime: '60s',
            description: 'Shoulder health',
            muscleGroup: 'Rear Delts',
            equipment: 'Cable Machine'
          },
          {
            id: 'ex-76',
            name: 'External Rotations',
            sets: 3,
            reps: '15 each',
            restTime: '45s',
            description: 'Rotator cuff strengthening',
            muscleGroup: 'Rotator Cuff',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-77',
            name: 'Plank',
            sets: 3,
            reps: '90s',
            restTime: '45s',
            description: 'Core stability',
            muscleGroup: 'Core',
            equipment: 'None'
          },
          {
            id: 'ex-78',
            name: 'Foam Rolling',
            sets: 1,
            reps: '10 minutes',
            restTime: '0s',
            description: 'Mobility and recovery',
            muscleGroup: 'Full Body',
            equipment: 'Foam Roller'
          }
        ]
      }
    ],
    fitnessGoals: ['muscle_gain', 'fat_to_muscular'],
    estimatedCaloriesBurn: 700
  },
  {
    id: 'wp-5',
    level: 'elite',
    name: 'Champion Builder',
    description: 'For elite athletes and competitors. Maximum intensity with periodization.',
    duration: '20 weeks',
    daysPerWeek: 6,
    schedule: [
      {
        day: 'Monday',
        focus: 'Chest & Triceps Max',
        exercises: [
          {
            id: 'ex-79',
            name: 'Bench Press',
            sets: 6,
            reps: '1-3',
            restTime: '240s',
            description: 'Max effort bench press',
            muscleGroup: 'Chest',
            equipment: 'Barbell, Bench'
          },
          {
            id: 'ex-80',
            name: 'Close Grip Bench',
            sets: 5,
            reps: '5-8',
            restTime: '180s',
            description: 'Tricep and chest strength',
            muscleGroup: 'Triceps/Chest',
            equipment: 'Barbell, Bench'
          },
          {
            id: 'ex-81',
            name: 'Incline Dumbbell Press',
            sets: 4,
            reps: '8-10',
            restTime: '90s',
            description: 'Upper chest development',
            muscleGroup: 'Chest',
            equipment: 'Dumbbells, Incline Bench'
          },
          {
            id: 'ex-82',
            name: 'Skull Crushers',
            sets: 4,
            reps: '8-10',
            restTime: '90s',
            description: 'Tricep isolation',
            muscleGroup: 'Triceps',
            equipment: 'Barbell, Bench'
          },
          {
            id: 'ex-83',
            name: 'Tricep Pushdowns',
            sets: 4,
            reps: '12-15',
            restTime: '60s',
            description: 'Tricep pump',
            muscleGroup: 'Triceps',
            equipment: 'Cable Machine'
          }
        ]
      },
      {
        day: 'Tuesday',
        focus: 'Back & Biceps Max',
        exercises: [
          {
            id: 'ex-84',
            name: 'Deadlifts',
            sets: 5,
            reps: '1-3',
            restTime: '300s',
            description: 'Max effort deadlifts',
            muscleGroup: 'Back',
            equipment: 'Barbell'
          },
          {
            id: 'ex-85',
            name: 'Weighted Pull-ups',
            sets: 5,
            reps: '4-6',
            restTime: '180s',
            description: 'Weighted pull-ups',
            muscleGroup: 'Back',
            equipment: 'Pull-up Bar, Weight Belt'
          },
          {
            id: 'ex-86',
            name: 'Barbell Rows',
            sets: 5,
            reps: '5-8',
            restTime: '120s',
            description: 'Heavy rows',
            muscleGroup: 'Back',
            equipment: 'Barbell'
          },
          {
            id: 'ex-87',
            name: 'Barbell Curls',
            sets: 5,
            reps: '6-8',
            restTime: '90s',
            description: 'Heavy curls',
            muscleGroup: 'Biceps',
            equipment: 'Barbell'
          },
          {
            id: 'ex-88',
            name: 'Hammer Curls',
            sets: 4,
            reps: '10-12',
            restTime: '60s',
            description: 'Brachialis development',
            muscleGroup: 'Biceps',
            equipment: 'Dumbbells'
          }
        ]
      },
      {
        day: 'Wednesday',
        focus: 'Shoulders Max',
        exercises: [
          {
            id: 'ex-89',
            name: 'Overhead Press',
            sets: 6,
            reps: '1-3',
            restTime: '240s',
            description: 'Max effort overhead press',
            muscleGroup: 'Shoulders',
            equipment: 'Barbell'
          },
          {
            id: 'ex-90',
            name: 'Behind the Neck Press',
            sets: 4,
            reps: '6-8',
            restTime: '120s',
            description: 'Shoulder development',
            muscleGroup: 'Shoulders',
            equipment: 'Barbell'
          },
          {
            id: 'ex-91',
            name: 'Lateral Raises',
            sets: 5,
            reps: '12-15',
            restTime: '60s',
            description: 'Side delt isolation',
            muscleGroup: 'Shoulders',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-92',
            name: 'Rear Delt Flyes',
            sets: 4,
            reps: '15-20',
            restTime: '60s',
            description: 'Rear delt development',
            muscleGroup: 'Rear Delts',
            equipment: 'Dumbbells'
          }
        ]
      },
      {
        day: 'Thursday',
        focus: 'Legs Max',
        exercises: [
          {
            id: 'ex-93',
            name: 'Back Squats',
            sets: 6,
            reps: '1-3',
            restTime: '300s',
            description: 'Max effort squats',
            muscleGroup: 'Legs',
            equipment: 'Barbell, Rack'
          },
          {
            id: 'ex-94',
            name: 'Front Squats',
            sets: 4,
            reps: '5-8',
            restTime: '180s',
            description: 'Quad development',
            muscleGroup: 'Legs',
            equipment: 'Barbell'
          },
          {
            id: 'ex-95',
            name: 'Leg Press',
            sets: 4,
            reps: '10-12',
            restTime: '90s',
            description: 'Volume leg work',
            muscleGroup: 'Legs',
            equipment: 'Leg Press Machine'
          },
          {
            id: 'ex-96',
            name: 'Walking Lunges',
            sets: 4,
            reps: '30 steps',
            restTime: '90s',
            description: 'Unilateral strength',
            muscleGroup: 'Legs',
            equipment: 'Dumbbells'
          }
        ]
      },
      {
        day: 'Friday',
        focus: 'Full Body Power',
        exercises: [
          {
            id: 'ex-97',
            name: 'Clean & Jerk',
            sets: 5,
            reps: '1-3',
            restTime: '240s',
            description: 'Olympic lift',
            muscleGroup: 'Full Body',
            equipment: 'Barbell'
          },
          {
            id: 'ex-98',
            name: 'Snatch',
            sets: 4,
            reps: '1-3',
            restTime: '240s',
            description: 'Olympic lift',
            muscleGroup: 'Full Body',
            equipment: 'Barbell'
          },
          {
            id: 'ex-99',
            name: 'Box Jumps',
            sets: 5,
            reps: '6',
            restTime: '120s',
            description: 'Explosive power',
            muscleGroup: 'Legs/Plyometrics',
            equipment: 'Plyo Box'
          },
          {
            id: 'ex-100',
            name: 'Medicine Ball Throws',
            sets: 4,
            reps: '10',
            restTime: '90s',
            description: 'Explosive upper body',
            muscleGroup: 'Full Body',
            equipment: 'Medicine Ball, Wall'
          }
        ]
      },
      {
        day: 'Saturday',
        focus: 'Conditioning & Recovery',
        exercises: [
          {
            id: 'ex-101',
            name: 'Sprints',
            sets: 8,
            reps: '50m',
            restTime: '120s',
            description: 'Maximum speed work',
            muscleGroup: 'Cardio/Speed',
            equipment: 'None'
          },
          {
            id: 'ex-102',
            name: 'Rowing Machine',
            sets: 4,
            reps: '500m',
            restTime: '120s',
            description: 'Cardio conditioning',
            muscleGroup: 'Full Body',
            equipment: 'Rowing Machine'
          },
          {
            id: 'ex-103',
            name: 'Core Circuit',
            sets: 3,
            reps: 'Circuit',
            restTime: '60s',
            description: 'Planks, leg raises, Russian twists',
            muscleGroup: 'Core',
            equipment: 'None'
          },
          {
            id: 'ex-104',
            name: 'Mobility Work',
            sets: 1,
            reps: '20 minutes',
            restTime: '0s',
            description: 'Stretching and foam rolling',
            muscleGroup: 'Full Body',
            equipment: 'Foam Roller'
          }
        ]
      }
    ],
    fitnessGoals: ['muscle_gain', 'fat_to_muscular'],
    estimatedCaloriesBurn: 850
  },
  {
    id: 'wp-6',
    level: 'god',
    name: 'Titan Mode',
    description: 'The ultimate program for those who have mastered everything. Only for the truly dedicated.',
    duration: '24 weeks',
    daysPerWeek: 7,
    schedule: [
      {
        day: 'Monday',
        focus: 'Chest & Triceps Destruction',
        exercises: [
          {
            id: 'ex-105',
            name: 'Bench Press',
            sets: 8,
            reps: '1-5',
            restTime: '300s',
            description: 'Heavy bench with variations',
            muscleGroup: 'Chest',
            equipment: 'Barbell, Bench'
          },
          {
            id: 'ex-106',
            name: 'Incline Bench Press',
            sets: 6,
            reps: '5-8',
            restTime: '180s',
            description: 'Incline bench work',
            muscleGroup: 'Chest',
            equipment: 'Barbell, Incline Bench'
          },
          {
            id: 'ex-107',
            name: 'Weighted Dips',
            sets: 5,
            reps: '6-10',
            restTime: '120s',
            description: 'Heavy weighted dips',
            muscleGroup: 'Chest/Triceps',
            equipment: 'Dip Bars, Weight Belt'
          },
          {
            id: 'ex-108',
            name: 'Close Grip Bench',
            sets: 5,
            reps: '5-8',
            restTime: '120s',
            description: 'Tricep strength',
            muscleGroup: 'Triceps',
            equipment: 'Barbell, Bench'
          },
          {
            id: 'ex-109',
            name: 'Skull Crushers',
            sets: 5,
            reps: '8-10',
            restTime: '90s',
            description: 'Tricep isolation',
            muscleGroup: 'Triceps',
            equipment: 'Barbell, Bench'
          },
          {
            id: 'ex-110',
            name: 'Tricep Pushdowns',
            sets: 5,
            reps: '15-20',
            restTime: '60s',
            description: 'Tricep finisher',
            muscleGroup: 'Triceps',
            equipment: 'Cable Machine'
          }
        ]
      },
      {
        day: 'Tuesday',
        focus: 'Back & Biceps Annihilation',
        exercises: [
          {
            id: 'ex-111',
            name: 'Deadlifts',
            sets: 8,
            reps: '1-5',
            restTime: '360s',
            description: 'Heavy deadlifts',
            muscleGroup: 'Back',
            equipment: 'Barbell'
          },
          {
            id: 'ex-112',
            name: 'Pull-ups',
            sets: 6,
            reps: '4-8',
            restTime: '180s',
            description: 'Weighted pull-ups',
            muscleGroup: 'Back',
            equipment: 'Pull-up Bar, Weight Belt'
          },
          {
            id: 'ex-113',
            name: 'Barbell Rows',
            sets: 6,
            reps: '5-8',
            restTime: '120s',
            description: 'Heavy rows',
            muscleGroup: 'Back',
            equipment: 'Barbell'
          },
          {
            id: 'ex-114',
            name: 'T-Bar Rows',
            sets: 4,
            reps: '8-10',
            restTime: '90s',
            description: 'T-bar rows',
            muscleGroup: 'Back',
            equipment: 'T-Bar Machine'
          },
          {
            id: 'ex-115',
            name: 'Barbell Curls',
            sets: 6,
            reps: '6-8',
            restTime: '90s',
            description: 'Heavy curls',
            muscleGroup: 'Biceps',
            equipment: 'Barbell'
          },
          {
            id: 'ex-116',
            name: 'Preacher Curls',
            sets: 4,
            reps: '10-12',
            restTime: '60s',
            description: 'Isolation curls',
            muscleGroup: 'Biceps',
            equipment: 'Preacher Bench, Barbell'
          }
        ]
      },
      {
        day: 'Wednesday',
        focus: 'Shoulders Domination',
        exercises: [
          {
            id: 'ex-117',
            name: 'Overhead Press',
            sets: 8,
            reps: '1-5',
            restTime: '300s',
            description: 'Heavy overhead press',
            muscleGroup: 'Shoulders',
            equipment: 'Barbell'
          },
          {
            id: 'ex-118',
            name: 'Behind the Neck Press',
            sets: 5,
            reps: '5-8',
            restTime: '180s',
            description: 'Shoulder mass',
            muscleGroup: 'Shoulders',
            equipment: 'Barbell'
          },
          {
            id: 'ex-119',
            name: 'Arnold Press',
            sets: 5,
            reps: '8-10',
            restTime: '90s',
            description: 'Shoulder development',
            muscleGroup: 'Shoulders',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-120',
            name: 'Lateral Raises',
            sets: 6,
            reps: '15-20',
            restTime: '60s',
            description: 'Side delt width',
            muscleGroup: 'Shoulders',
            equipment: 'Dumbbells'
          },
          {
            id: 'ex-121',
            name: 'Face Pulls',
            sets: 5,
            reps: '15-20',
            restTime: '60s',
            description: 'Rear delt health',
            muscleGroup: 'Rear Delts',
            equipment: 'Cable Machine'
          }
        ]
      },
      {
        day: 'Thursday',
        focus: 'Legs Legend',
        exercises: [
          {
            id: 'ex-122',
            name: 'Back Squats',
            sets: 8,
            reps: '1-5',
            restTime: '360s',
            description: 'Heavy squats',
            muscleGroup: 'Legs',
            equipment: 'Barbell, Rack'
          },
          {
            id: 'ex-123',
            name: 'Front Squats',
            sets: 5,
            reps: '5-8',
            restTime: '240s',
            description: 'Front squats',
            muscleGroup: 'Legs',
            equipment: 'Barbell'
          },
          {
            id: 'ex-124',
            name: 'Leg Press',
            sets: 5,
            reps: '10-12',
            restTime: '120s',
            description: 'High volume leg press',
            muscleGroup: 'Legs',
            equipment: 'Leg Press Machine'
          },
          {
            id: 'ex-125',
            name: 'Romanian Deadlifts',
            sets: 5,
            reps: '6-8',
            restTime: '120s',
            description: 'Hamstring work',
            muscleGroup: 'Hamstrings',
            equipment: 'Barbell'
          },
          {
            id: 'ex-126',
            name: 'Walking Lunges',
            sets: 5,
            reps: '40 steps',
            restTime: '120s',
            description: 'Unilateral strength',
            muscleGroup: 'Legs',
            equipment: 'Dumbbells'
          }
        ]
      },
      {
        day: 'Friday',
        focus: 'Olympic Power',
        exercises: [
          {
            id: 'ex-127',
            name: 'Clean & Jerk',
            sets: 6,
            reps: '1-3',
            restTime: '300s',
            description: 'Clean and jerk work',
            muscleGroup: 'Full Body',
            equipment: 'Barbell'
          },
          {
            id: 'ex-128',
            name: 'Snatch',
            sets: 6,
            reps: '1-3',
            restTime: '300s',
            description: 'Snatch work',
            muscleGroup: 'Full Body',
            equipment: 'Barbell'
          },
          {
            id: 'ex-129',
            name: 'Power Cleans',
            sets: 5,
            reps: '3-5',
            restTime: '240s',
            description: 'Power cleans',
            muscleGroup: 'Full Body',
            equipment: 'Barbell'
          },
          {
            id: 'ex-130',
            name: 'Box Jumps',
            sets: 6,
            reps: '8',
            restTime: '120s',
            description: 'Explosive jumps',
            muscleGroup: 'Legs/Plyometrics',
            equipment: 'Plyo Box'
          },
          {
            id: 'ex-131',
            name: 'Medicine Ball Slams',
            sets: 5,
            reps: '15',
            restTime: '90s',
            description: 'Explosive conditioning',
            muscleGroup: 'Full Body',
            equipment: 'Medicine Ball'
          }
        ]
      },
      {
        day: 'Saturday',
        focus: 'Full Body Beast',
        exercises: [
          {
            id: 'ex-132',
            name: 'Deadlifts',
            sets: 5,
            reps: '3-5',
            restTime: '300s',
            description: 'Heavy deadlifts',
            muscleGroup: 'Full Body',
            equipment: 'Barbell'
          },
          {
            id: 'ex-133',
            name: 'Bench Press',
            sets: 5,
            reps: '5-8',
            restTime: '180s',
            description: 'Bench press',
            muscleGroup: 'Chest',
            equipment: 'Barbell, Bench'
          },
          {
            id: 'ex-134',
            name: 'Squats',
            sets: 5,
            reps: '5-8',
            restTime: '240s',
            description: 'Squats',
            muscleGroup: 'Legs',
            equipment: 'Barbell, Rack'
          },
          {
            id: 'ex-135',
            name: 'Pull-ups',
            sets: 5,
            reps: '5-8',
            restTime: '120s',
            description: 'Pull-ups',
            muscleGroup: 'Back',
            equipment: 'Pull-up Bar'
          },
          {
            id: 'ex-136',
            name: 'Overhead Press',
            sets: 5,
            reps: '5-8',
            restTime: '120s',
            description: 'Overhead press',
            muscleGroup: 'Shoulders',
            equipment: 'Barbell'
          }
        ]
      },
      {
        day: 'Sunday',
        focus: 'Active Recovery',
        exercises: [
          {
            id: 'ex-137',
            name: 'Light Cardio',
            sets: 1,
            reps: '30 minutes',
            restTime: '0s',
            description: 'Low intensity cardio',
            muscleGroup: 'Cardio',
            equipment: 'Treadmill or Bike'
          },
          {
            id: 'ex-138',
            name: 'Stretching',
            sets: 1,
            reps: '30 minutes',
            restTime: '0s',
            description: 'Full body stretching',
            muscleGroup: 'Full Body',
            equipment: 'None'
          },
          {
            id: 'ex-139',
            name: 'Foam Rolling',
            sets: 1,
            reps: '20 minutes',
            restTime: '0s',
            description: 'Myofascial release',
            muscleGroup: 'Full Body',
            equipment: 'Foam Roller'
          },
          {
            id: 'ex-140',
            name: 'Mobility Work',
            sets: 1,
            reps: '20 minutes',
            restTime: '0s',
            description: 'Joint mobility',
            muscleGroup: 'Full Body',
            equipment: 'None'
          }
        ]
      }
    ],
    fitnessGoals: ['muscle_gain', 'fat_to_muscular'],
    estimatedCaloriesBurn: 1000
  }
];

// Static data for workout programs
const workoutProgramsData: WorkoutProgram[] = [
  {
    id: 'prog-1',
    name: 'Complete Transformation',
    description: 'A comprehensive program taking you from beginner to advanced',
    category: 'Complete',
    plans: [workoutPlansData[0], workoutPlansData[1], workoutPlansData[2]]
  },
  {
    id: 'prog-2',
    name: 'Athletic Development',
    description: 'For those looking to build athletic performance',
    category: 'Athletic',
    plans: [workoutPlansData[3], workoutPlansData[4]]
  },
  {
    id: 'prog-3',
    name: 'Elite Champion',
    description: 'The ultimate challenge for serious athletes',
    category: 'Elite',
    plans: [workoutPlansData[5]]
  }
];

const initialState: WorkoutState = {
  workoutPlans: workoutPlansData,
  workoutPrograms: workoutProgramsData,
  currentWorkoutPlan: null,
  loading: false,
  error: null,
};

// Async thunks
export const fetchWorkoutPlans = createAsyncThunk(
  'workout/fetchPlans',
  async () => {
    // This will connect to MongoDB via Spring Boot backend
    const response = await fetch('http://localhost:8080/api/workouts/plans', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (!response.ok) throw new Error('Failed to fetch workout plans');
    return await response.json();
  }
);

export const fetchWorkoutPrograms = createAsyncThunk(
  'workout/fetchPrograms',
  async () => {
    const response = await fetch('http://localhost:8080/api/workouts/programs', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (!response.ok) throw new Error('Failed to fetch workout programs');
    return await response.json();
  }
);

export const setCurrentWorkoutPlan = createAsyncThunk(
  'workout/setCurrentPlan',
  async (planId: string) => {
    const response = await fetch(`http://localhost:8080/api/workouts/current/${planId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (!response.ok) throw new Error('Failed to set workout plan');
    return await response.json();
  }
);

const workoutSlice = createSlice({
  name: 'workout',
  initialState,
  reducers: {
    setCurrentPlan: (state, action: PayloadAction<WorkoutPlan>) => {
      state.currentWorkoutPlan = action.payload;
    },
    clearCurrentPlan: (state) => {
      state.currentWorkoutPlan = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkoutPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWorkoutPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.workoutPlans = action.payload;
      })
      .addCase(fetchWorkoutPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch workout plans';
      })
      .addCase(fetchWorkoutPrograms.fulfilled, (state, action) => {
        state.workoutPrograms = action.payload;
      })
      .addCase(setCurrentWorkoutPlan.fulfilled, (state, action) => {
        state.currentWorkoutPlan = action.payload;
      });
  },
});

export const { setCurrentPlan, clearCurrentPlan } = workoutSlice.actions;
export default workoutSlice.reducer;

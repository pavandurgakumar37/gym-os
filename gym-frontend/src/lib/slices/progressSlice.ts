import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface WorkoutLog {
  id: string;
  date: string;
  workoutPlanId: string;
  exercisesCompleted: number;
  totalExercises: number;
  duration: number;
  caloriesBurned: number;
  notes?: string;
}

export interface ProgressEntry {
  id: string;
  date: string;
  weight: number;
  bodyFat?: number;
  measurements?: {
    chest?: number;
    waist?: number;
    hips?: number;
    arms?: number;
    thighs?: number;
  };
  photos?: string[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: string;
  achieved: boolean;
  achievedDate?: string;
}

export interface LevelGoal {
  id: string;
  fromLevel: string;
  toLevel: string;
  requirements: {
    minimumWorkouts: number;
    minimumStreak: number;
    timePeriod: number; // in weeks
  };
  progress: number;
  achieved: boolean;
  achievedDate?: string;
}

export interface ProgressStats {
  totalWorkouts: number;
  totalCaloriesBurned: number;
  totalDuration: number;
  currentStreak: number;
  longestStreak: number;
  weeklyWorkouts: number;
  monthlyWorkouts: number;
  yearlyWorkouts: number;
  averageWorkoutsPerWeek: number;
}

interface ProgressState {
  workoutLogs: WorkoutLog[];
  progressEntries: ProgressEntry[];
  badges: Badge[];
  levelGoals: LevelGoal[];
  currentStats: ProgressStats;
  loading: boolean;
  error: string | null;
}

// Badge definitions
const badgeDefinitions: Badge[] = [
  {
    id: 'badge-1',
    name: 'First Steps',
    description: 'Complete your first workout',
    icon: '🏃',
    requirement: 'Complete 1 workout',
    achieved: false
  },
  {
    id: 'badge-2',
    name: 'Week Warrior',
    description: 'Workout 7 days in a row',
    icon: '🔥',
    requirement: '7 day streak',
    achieved: false
  },
  {
    id: 'badge-3',
    name: 'Month Master',
    description: 'Workout 30 days in a row',
    icon: '💪',
    requirement: '30 day streak',
    achieved: false
  },
  {
    id: 'badge-4',
    name: 'Century Club',
    description: 'Complete 100 workouts',
    icon: '🎯',
    requirement: '100 total workouts',
    achieved: false
  },
  {
    id: 'badge-5',
    name: 'Calorie Crusher',
    description: 'Burn 10,000 calories',
    icon: '🔥',
    requirement: '10,000 calories burned',
    achieved: false
  },
  {
    id: 'badge-6',
    name: 'Iron Will',
    description: 'Maintain a 90-day streak',
    icon: '⚡',
    requirement: '90 day streak',
    achieved: false
  },
  {
    id: 'badge-7',
    name: 'Dedicated Devotee',
    description: 'Complete 200 workouts',
    icon: '🏆',
    requirement: '200 total workouts',
    achieved: false
  },
  {
    id: 'badge-8',
    name: 'Year of Gains',
    description: 'Maintain a 365-day streak',
    icon: '🌟',
    requirement: '365 day streak',
    achieved: false
  },
  {
    id: 'badge-9',
    name: 'Elite Athlete',
    description: 'Complete 500 workouts',
    icon: '👑',
    requirement: '500 total workouts',
    achieved: false
  },
  {
    id: 'badge-10',
    name: 'Legendary Status',
    description: 'Complete 1000 workouts',
    icon: '🏅',
    requirement: '1000 total workouts',
    achieved: false
  }
];

// Level progression goals
const levelGoalsDefinitions: LevelGoal[] = [
  {
    id: 'goal-1',
    fromLevel: 'beginner',
    toLevel: 'moderate',
    requirements: {
      minimumWorkouts: 24,
      minimumStreak: 7,
      timePeriod: 8
    },
    progress: 0,
    achieved: false
  },
  {
    id: 'goal-2',
    fromLevel: 'moderate',
    toLevel: 'advanced',
    requirements: {
      minimumWorkouts: 40,
      minimumStreak: 14,
      timePeriod: 10
    },
    progress: 0,
    achieved: false
  },
  {
    id: 'goal-3',
    fromLevel: 'advanced',
    toLevel: 'pro',
    requirements: {
      minimumWorkouts: 60,
      minimumStreak: 21,
      timePeriod: 12
    },
    progress: 0,
    achieved: false
  },
  {
    id: 'goal-4',
    fromLevel: 'pro',
    toLevel: 'elite',
    requirements: {
      minimumWorkouts: 96,
      minimumStreak: 30,
      timePeriod: 16
    },
    progress: 0,
    achieved: false
  },
  {
    id: 'goal-5',
    fromLevel: 'elite',
    toLevel: 'god',
    requirements: {
      minimumWorkouts: 144,
      minimumStreak: 60,
      timePeriod: 24
    },
    progress: 0,
    achieved: false
  }
];

const initialState: ProgressState = {
  workoutLogs: [],
  progressEntries: [],
  badges: badgeDefinitions,
  levelGoals: levelGoalsDefinitions,
  currentStats: {
    totalWorkouts: 0,
    totalCaloriesBurned: 0,
    totalDuration: 0,
    currentStreak: 0,
    longestStreak: 0,
    weeklyWorkouts: 0,
    monthlyWorkouts: 0,
    yearlyWorkouts: 0,
    averageWorkoutsPerWeek: 0
  },
  loading: false,
  error: null,
};

// Helper function to calculate streak
const calculateStreak = (workoutLogs: WorkoutLog[]): { current: number; longest: number } => {
  if (workoutLogs.length === 0) return { current: 0, longest: 0 };

  const sortedDates = [...new Set(workoutLogs.map(log => log.date))].sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < sortedDates.length; i++) {
    const currentDate = new Date(sortedDates[i]);
    currentDate.setHours(0, 0, 0, 0);

    if (i === 0) {
      const daysDiff = Math.floor((today.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24));
      if (daysDiff <= 1) {
        currentStreak = 1;
        tempStreak = 1;
      }
    } else {
      const prevDate = new Date(sortedDates[i - 1]);
      prevDate.setHours(0, 0, 0, 0);
      const daysDiff = Math.floor((prevDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24));

      if (daysDiff === 1) {
        tempStreak++;
        if (i === 1 && currentStreak > 0) currentStreak++;
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 1;
      }
    }
  }

  longestStreak = Math.max(longestStreak, tempStreak, currentStreak);

  return { current: currentStreak, longest: longestStreak };
};

// Helper function to check and update badges
const checkBadges = (badges: Badge[], stats: ProgressStats): Badge[] => {
  return badges.map(badge => {
    if (badge.achieved) return badge;

    let achieved = false;
    switch (badge.id) {
      case 'badge-1':
        achieved = stats.totalWorkouts >= 1;
        break;
      case 'badge-2':
        achieved = stats.longestStreak >= 7;
        break;
      case 'badge-3':
        achieved = stats.longestStreak >= 30;
        break;
      case 'badge-4':
        achieved = stats.totalWorkouts >= 100;
        break;
      case 'badge-5':
        achieved = stats.totalCaloriesBurned >= 10000;
        break;
      case 'badge-6':
        achieved = stats.longestStreak >= 90;
        break;
      case 'badge-7':
        achieved = stats.totalWorkouts >= 200;
        break;
      case 'badge-8':
        achieved = stats.longestStreak >= 365;
        break;
      case 'badge-9':
        achieved = stats.totalWorkouts >= 500;
        break;
      case 'badge-10':
        achieved = stats.totalWorkouts >= 1000;
        break;
    }

    if (achieved) {
      return {
        ...badge,
        achieved: true,
        achievedDate: new Date().toISOString()
      };
    }

    return badge;
  });
};

// Helper function to calculate level progress
const calculateLevelProgress = (
  levelGoals: LevelGoal[],
  stats: ProgressStats,
  currentLevel: string
): LevelGoal[] => {
  return levelGoals.map(goal => {
    if (goal.achieved) return goal;

    const relevantGoal = goal.fromLevel === currentLevel;
    if (!relevantGoal) return goal;

    const workoutProgress = Math.min((stats.totalWorkouts / goal.requirements.minimumWorkouts) * 100, 100);
    const streakProgress = Math.min((stats.longestStreak / goal.requirements.minimumStreak) * 100, 100);
    const overallProgress = Math.round((workoutProgress + streakProgress) / 2);

    const achieved = 
      stats.totalWorkouts >= goal.requirements.minimumWorkouts &&
      stats.longestStreak >= goal.requirements.minimumStreak;

    if (achieved) {
      return {
        ...goal,
        progress: 100,
        achieved: true,
        achievedDate: new Date().toISOString()
      };
    }

    return {
      ...goal,
      progress: overallProgress
    };
  });
};

// Helper function to calculate stats
const calculateStats = (workoutLogs: WorkoutLog[]): ProgressStats => {
  const totalWorkouts = workoutLogs.length;
  const totalCaloriesBurned = workoutLogs.reduce((sum, log) => sum + log.caloriesBurned, 0);
  const totalDuration = workoutLogs.reduce((sum, log) => sum + log.duration, 0);

  const { current: currentStreak, longest: longestStreak } = calculateStreak(workoutLogs);

  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const yearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);

  const weeklyWorkouts = workoutLogs.filter(log => new Date(log.date) >= weekAgo).length;
  const monthlyWorkouts = workoutLogs.filter(log => new Date(log.date) >= monthAgo).length;
  const yearlyWorkouts = workoutLogs.filter(log => new Date(log.date) >= yearAgo).length;

  const daysSinceFirstWorkout = workoutLogs.length > 0
    ? Math.max(1, Math.floor((now.getTime() - new Date(workoutLogs[0].date).getTime()) / (1000 * 60 * 60 * 24)))
    : 1;

  const averageWorkoutsPerWeek = Math.round((totalWorkouts / daysSinceFirstWorkout) * 7);

  return {
    totalWorkouts,
    totalCaloriesBurned,
    totalDuration,
    currentStreak,
    longestStreak,
    weeklyWorkouts,
    monthlyWorkouts,
    yearlyWorkouts,
    averageWorkoutsPerWeek
  };
};

// Async thunks
export const logWorkout = createAsyncThunk(
  'progress/logWorkout',
  async (workoutLog: Omit<WorkoutLog, 'id'>) => {
    const response = await fetch('http://localhost:8080/api/progress/workout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(workoutLog),
    });
    if (!response.ok) throw new Error('Failed to log workout');
    return await response.json();
  }
);

export const addProgressEntry = createAsyncThunk(
  'progress/addEntry',
  async (entry: Omit<ProgressEntry, 'id'>) => {
    const response = await fetch('http://localhost:8080/api/progress/entry', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(entry),
    });
    if (!response.ok) throw new Error('Failed to add progress entry');
    return await response.json();
  }
);

export const fetchProgressData = createAsyncThunk(
  'progress/fetchData',
  async () => {
    const response = await fetch('http://localhost:8080/api/progress', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (!response.ok) throw new Error('Failed to fetch progress data');
    return await response.json();
  }
);

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    updateStats: (state) => {
      state.currentStats = calculateStats(state.workoutLogs);
    },
    checkAchievements: (state) => {
      state.badges = checkBadges(state.badges, state.currentStats);
    },
    updateLevelGoals: (state, action: PayloadAction<string>) => {
      state.levelGoals = calculateLevelProgress(state.levelGoals, state.currentStats, action.payload);
    },
    addWorkoutLogLocal: (state, action: PayloadAction<WorkoutLog>) => {
      state.workoutLogs.push(action.payload);
      state.currentStats = calculateStats(state.workoutLogs);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(logWorkout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logWorkout.fulfilled, (state, action) => {
        state.loading = false;
        state.workoutLogs.push(action.payload);
        state.currentStats = calculateStats(state.workoutLogs);
        state.badges = checkBadges(state.badges, state.currentStats);
      })
      .addCase(logWorkout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to log workout';
      })
      .addCase(addProgressEntry.fulfilled, (state, action) => {
        state.progressEntries.push(action.payload);
      })
      .addCase(fetchProgressData.fulfilled, (state, action) => {
        state.workoutLogs = action.payload.workoutLogs || [];
        state.progressEntries = action.payload.progressEntries || [];
        state.badges = action.payload.badges || badgeDefinitions;
        state.levelGoals = action.payload.levelGoals || levelGoalsDefinitions;
        state.currentStats = calculateStats(state.workoutLogs);
      });
  },
});

export const { updateStats, checkAchievements, updateLevelGoals, addWorkoutLogLocal } = progressSlice.actions;
export default progressSlice.reducer;

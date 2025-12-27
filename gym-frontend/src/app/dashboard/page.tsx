'use client';

import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/lib/store';
import { updateStreak, addBadge, updateLevel } from '@/lib/slices/authSlice';
import { addWorkoutLogLocal } from '@/lib/slices/progressSlice';
import Link from 'next/link';

export default function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { currentStats, badges, levelGoals } = useSelector((state: RootState) => state.progress);
  const { workoutPlans } = useSelector((state: RootState) => state.workout);
  const { dietPlans } = useSelector((state: RootState) => state.diet);

  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      window.location.href = '/login';
    }
  }, [user]);

  const handleLogWorkout = () => {
    if (!selectedPlan) return;
    
    const workoutLog = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      workoutPlanId: selectedPlan,
      exercisesCompleted: 4,
      totalExercises: 4,
      duration: 60,
      caloriesBurned: 400,
    };

    dispatch(addWorkoutLogLocal(workoutLog));
    if (user?.streakDays !== undefined) {
      dispatch(updateStreak(user.streakDays + 1));
    }
    
    // Check for badges
    if (currentStats.totalWorkouts + 1 >= 1) {
      dispatch(addBadge('badge-1'));
    }
    if (currentStats.currentStreak + 1 >= 7) {
      dispatch(addBadge('badge-2'));
    }
  };

  const getLevelProgress = () => {
    const goal = levelGoals.find((g: any) => g.fromLevel === user?.currentLevel);
    return goal?.progress || 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">
            Welcome back, {user?.name}! 👋
          </h1>
          <Link
            href="/"
            className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg transition-colors"
          >
            Logout
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-2xl">
            <div className="text-4xl mb-2">🔥</div>
            <div className="text-3xl font-bold">{currentStats.currentStreak}</div>
            <div className="text-blue-200">Day Streak</div>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-6 shadow-2xl">
            <div className="text-4xl mb-2">💪</div>
            <div className="text-3xl font-bold">{currentStats.totalWorkouts}</div>
            <div className="text-purple-200">Total Workouts</div>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-6 shadow-2xl">
            <div className="text-4xl mb-2">⚡</div>
            <div className="text-3xl font-bold">{currentStats.totalCaloriesBurned}</div>
            <div className="text-green-200">Calories Burned</div>
          </div>

          <div className="bg-gradient-to-br from-orange-600 to-orange-800 rounded-2xl p-6 shadow-2xl">
            <div className="text-4xl mb-2">📊</div>
            <div className="text-3xl font-bold">{currentStats.averageWorkoutsPerWeek}</div>
            <div className="text-orange-200">Avg Workouts/Week</div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span>🏆</span>
            <span>Level Progress: {user?.currentLevel?.toUpperCase()}</span>
          </h2>
          <div className="w-full bg-gray-700 rounded-full h-4 mb-4">
            <div
              className="bg-gradient-to-r from-yellow-500 to-orange-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${getLevelProgress()}%` }}
            />
          </div>
          <p className="text-gray-300">
            {getLevelProgress()}% complete to next level
          </p>
        </div>

        {/* Badges */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span>🏅</span>
            <span>Your Badges</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {badges.map((badge: any) => (
              <div
                key={badge.id}
                className={`p-4 rounded-xl text-center transition-all duration-300 ${
                  badge.achieved
                    ? 'bg-gradient-to-br from-yellow-500 to-orange-600 scale-110 shadow-2xl'
                    : 'bg-gray-700/50 opacity-50'
                }`}
              >
                <div className="text-4xl mb-2">{badge.icon}</div>
                <div className="text-sm font-bold">{badge.name}</div>
                {badge.achieved && (
                  <div className="text-xs text-yellow-200 mt-1">✓ Achieved</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h3 className="text-xl font-bold mb-4">📝 Log Today's Workout</h3>
            <select
              value={selectedPlan || ''}
              onChange={(e) => setSelectedPlan(e.target.value)}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 mb-4 text-white"
            >
              <option value="">Select Workout Plan</option>
              {workoutPlans.map((plan: any) => (
                <option key={plan.id} value={plan.id}>
                  {plan.name} ({plan.level})
                </option>
              ))}
            </select>
            <button
              onClick={handleLogWorkout}
              disabled={!selectedPlan}
              className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white font-bold py-3 rounded-lg hover:from-green-600 hover:to-teal-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Log Workout
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h3 className="text-xl font-bold mb-4">🎯 Your Fitness Goal</h3>
            <div className="text-3xl font-bold text-green-400 mb-2">
              {user?.fitnessGoal?.replace('_', ' ').toUpperCase()}
            </div>
            <p className="text-gray-400">
              Current Level: <span className="text-white font-bold">{user?.currentLevel}</span>
            </p>
            <p className="text-gray-400">
              Body Weight: <span className="text-white font-bold">{user?.bodyWeight} kg</span>
            </p>
            <Link
              href="/profile"
              className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              Update Profile
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <div className="grid md:grid-cols-3 gap-6">
          <Link
            href="/workouts"
            className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300 shadow-2xl"
          >
            <div className="text-5xl mb-4">💪</div>
            <h3 className="text-2xl font-bold mb-2">Workout Plans</h3>
            <p className="text-gray-300">Browse and select workout plans</p>
          </Link>

          <Link
            href="/diet"
            className="bg-gradient-to-br from-green-600 to-teal-700 rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300 shadow-2xl"
          >
            <div className="text-5xl mb-4">🥗</div>
            <h3 className="text-2xl font-bold mb-2">Diet Plans</h3>
            <p className="text-gray-300">Nutrition plans for your goals</p>
          </Link>

          <Link
            href="/progress"
            className="bg-gradient-to-br from-orange-600 to-red-700 rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300 shadow-2xl"
          >
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-2xl font-bold mb-2">Progress</h3>
            <p className="text-gray-300">Track your fitness journey</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

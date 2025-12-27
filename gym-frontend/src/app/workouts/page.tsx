'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import Link from 'next/link';

export default function WorkoutsPage() {
  const { workoutPlans } = useSelector((state: RootState) => state.workout);
  const { user } = useSelector((state: RootState) => state.auth);

  const levels = ['beginner', 'moderate', 'advanced', 'pro', 'elite', 'god'] as const;
  const levelColors: Record<string, string> = {
    beginner: 'from-green-500 to-emerald-600',
    moderate: 'from-blue-500 to-cyan-600',
    advanced: 'from-purple-500 to-pink-600',
    pro: 'from-orange-500 to-red-600',
    elite: 'from-yellow-500 to-orange-600',
    god: 'from-red-600 to-rose-600',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">💪 Workout Plans</h1>
          <Link
            href="/dashboard"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Filter by Level */}
        <div className="flex flex-wrap gap-4 mb-8">
          {levels.map((level) => (
            <Link
              key={level}
              href={`#level-${level}`}
              className={`px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                level === user?.currentLevel
                  ? `bg-gradient-to-r ${levelColors[level]} scale-110 shadow-2xl`
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {level.toUpperCase()}
            </Link>
          ))}
        </div>

        {/* Workout Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workoutPlans.map((plan: any) => (
            <div
              key={plan.id}
              id={`level-${plan.level}`}
              className={`bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:scale-105 transition-all duration-300 ${
                plan.level === user?.currentLevel ? 'ring-4 ring-yellow-500' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold">{plan.name}</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r ${levelColors[plan.level]}`}>
                  {plan.level.toUpperCase()}
                </span>
              </div>

              <p className="text-gray-300 mb-4">{plan.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-sm text-gray-400">Duration</div>
                  <div className="text-lg font-bold">{plan.duration}</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-sm text-gray-400">Days/Week</div>
                  <div className="text-lg font-bold">{plan.daysPerWeek}</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-sm text-gray-400">Calories/Session</div>
                  <div className="text-lg font-bold">{plan.estimatedCaloriesBurn}</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-sm text-gray-400">Total Exercises</div>
                  <div className="text-lg font-bold">
                    {plan.schedule.reduce((total: number, day: any) => total + day.exercises.length, 0)}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-lg font-bold mb-2">Weekly Schedule</h3>
                <div className="space-y-2">
                  {plan.schedule.map((day: any, index: number) => (
                    <div
                      key={index}
                      className="bg-gray-800/30 rounded-lg p-3 flex justify-between items-center"
                    >
                      <span className="font-bold">{day.day}</span>
                      <span className="text-purple-400">{day.focus}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={`/workouts/${plan.id}`}
                className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 text-center"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

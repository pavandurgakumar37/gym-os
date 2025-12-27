'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-white mb-6 animate-pulse">
            Welcome to Gym Management System
          </h1>
          <p className="text-xl text-gray-300 mb-12">
            Transform your body with personalized workout and diet plans
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:scale-105 transition-transform duration-300">
              <div className="text-6xl mb-4">💪</div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Personalized Workout Plans
              </h2>
              <p className="text-gray-300 mb-6">
                From beginner to god level, find the perfect workout plan for your fitness journey
              </p>
              <Link
                href="/workouts"
                className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 px-8 rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
              >
                Explore Workouts
              </Link>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:scale-105 transition-transform duration-300">
              <div className="text-6xl mb-4">🥗</div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Custom Diet Plans
              </h2>
              <p className="text-gray-300 mb-6">
                Nutrition plans tailored to your body weight and fitness goals
              </p>
              <Link
                href="/diet"
                className="inline-block bg-gradient-to-r from-green-500 to-teal-600 text-white font-bold py-3 px-8 rounded-full hover:from-green-600 hover:to-teal-700 transition-all duration-300 shadow-lg"
              >
                View Diet Plans
              </Link>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:scale-105 transition-transform duration-300">
              <div className="text-6xl mb-4">🔥</div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Track Your Progress
              </h2>
              <p className="text-gray-300 mb-6">
                Monitor your streaks, earn badges, and level up your fitness journey
              </p>
              <Link
                href="/dashboard"
                className="inline-block bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-3 px-8 rounded-full hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-lg"
              >
                Go to Dashboard
              </Link>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:scale-105 transition-transform duration-300">
              <div className="text-6xl mb-4">🏆</div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Achieve Your Goals
              </h2>
              <p className="text-gray-300 mb-6">
                Fat loss, muscle gain, or body transformation - we have plans for everyone
              </p>
              <Link
                href="/goals"
                className="inline-block bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold py-3 px-8 rounded-full hover:from-pink-600 hover:to-rose-700 transition-all duration-300 shadow-lg"
              >
                Set Your Goals
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="bg-white text-purple-900 font-bold py-4 px-12 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-xl"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-4 px-12 rounded-full hover:from-purple-600 hover:to-pink-700 transition-all duration-300 shadow-xl"
            >
              Register Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

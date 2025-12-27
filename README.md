# Gym Management System

A comprehensive gym scheduling and workout management system built with Next.js, React, Redux, MongoDB, and Spring Boot.

## 🚀 Features

### User Management
- **Authentication**: Secure login/registration with JWT tokens
- **Role-Based Access**: Admin and User roles with different permissions
- **Profile Management**: Update personal information, body weight, and fitness goals

### Workout Plans
- **6 Fitness Levels**: Beginner, Moderate, Advanced, Pro, Elite, and God
- **Personalized Plans**: Tailored to user's current fitness level
- **Detailed Exercises**: Complete exercise information with sets, reps, rest times
- **Muscle Group Focus**: Targeted workouts for specific muscle groups
- **Equipment Requirements**: Clear indication of required equipment

### Diet Plans
- **Body Weight Based**: Plans for different weight ranges (40-60kg, 61-80kg, 81-100+kg)
- **Fitness Goal Oriented**: 
  - Fat Loss
  - Muscle Gain
  - Skinny to Muscular
  - Fat to Muscular
- **Macro Tracking**: Protein, carbs, and fats breakdown
- **Meal Timing**: Structured meal plans throughout the day
- **Supplement Recommendations**: Suggested supplements for each goal

### Progress Tracking
- **Streak System**: Track consecutive workout days
- **Badge System**: Earn badges for achievements
  - First Steps (1 workout)
  - Week Warrior (7-day streak)
  - Month Master (30-day streak)
  - Century Club (100 workouts)
  - Calorie Crusher (10,000 calories)
  - Iron Will (90-day streak)
  - Dedicated Devotee (200 workouts)
  - Year of Gains (365-day streak)
  - Elite Athlete (500 workouts)
  - Legendary Status (1,000 workouts)
- **Level Progression**: Track progress from beginner to god level
- **Statistics**: 
  - Total workouts
  - Calories burned
  - Current and longest streak
  - Weekly/Monthly/Yearly workouts
  - Average workouts per week

## 🏗️ Architecture

### Frontend (Next.js + React + Redux)
```
gym-frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Landing page
│   │   ├── dashboard/         # User dashboard
│   │   ├── workouts/           # Workout plans page
│   │   ├── diet/               # Diet plans page
│   │   ├── login/              # Login page
│   │   └── register/           # Registration page
│   ├── lib/
│   │   ├── store.ts            # Redux store configuration
│   │   ├── slices/            # Redux slices
│   │   │   ├── authSlice.ts     # Authentication state
│   │   │   ├── workoutSlice.ts  # Workout plans state
│   │   │   ├── dietSlice.ts     # Diet plans state
│   │   │   └── progressSlice.ts # Progress tracking state
│   │   └── providers/         # React providers
│   │       └── ReduxProvider.tsx
│   └── components/          # Reusable components
└── package.json
```

### Backend (Spring Boot + MongoDB)
```
gym-backend/
├── src/main/java/com/gym/
│   ├── GymManagementApplication.java    # Main Spring Boot application
│   ├── model/                         # MongoDB models
│   │   ├── User.java                # User entity
│   │   ├── WorkoutPlan.java          # Workout plan entity
│   │   ├── DietPlan.java             # Diet plan entity
│   │   └── WorkoutProgram.java        # Workout program entity
│   ├── repository/                     # MongoDB repositories
│   │   ├── UserRepository.java
│   │   ├── WorkoutPlanRepository.java
│   │   ├── DietPlanRepository.java
│   │   └── WorkoutProgramRepository.java
│   ├── service/                        # Business logic
│   │   └── AuthService.java
│   ├── controller/                     # REST API controllers
│   │   ├── AuthController.java
│   │   ├── WorkoutController.java
│   │   └── DietController.java
│   └── security/                       # Security configuration
│       ├── SecurityConfig.java
│       ├── JwtUtil.java
│       └── JwtAuthenticationFilter.java
├── src/main/resources/
│   └── application.properties           # Application configuration
├── mongodb-schemas/                   # MongoDB Node.js schemas
│   ├── User.js
│   ├── WorkoutPlan.js
│   ├── DietPlan.js
│   ├── WorkoutProgram.js
│   └── config/
│       └── database.js
└── pom.xml                           # Maven configuration
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 18** - UI library
- **Redux Toolkit** - State management
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

### Backend
- **Spring Boot 3.2** - Java framework
- **Spring Security** - Authentication and authorization
- **Spring Data MongoDB** - MongoDB integration
- **JWT** - Token-based authentication
- **Lombok** - Reduce boilerplate code
- **Maven** - Dependency management

### Database
- **MongoDB** - NoSQL database
- **MongoDB Atlas** - Cloud database (ready for integration)

## 📋 Prerequisites

### Frontend
- Node.js 18+ 
- npm or yarn

### Backend
- Java 17+
- Maven 3.6+
- MongoDB 4.4+

## 🚀 Getting Started

### Frontend Setup

```bash
cd gym-frontend
npm install
npm run dev
```

The application will be available at `http://localhost:3000`

### Backend Setup

1. **Configure MongoDB**:
   - Update `gym-backend/src/main/resources/application.properties`
   - Replace `spring.data.mongodb.uri` with your MongoDB Atlas connection string
   - Format: `mongodb+srv://<username>:<password>@cluster.mongodb.net/gym-management?retryWrites=true&w=majority`

2. **Build and Run**:
```bash
cd gym-backend
mvn clean install
mvn spring-boot:run
```

The API will be available at `http://localhost:8080/api`

### MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier is sufficient)
3. Create a database user with username and password
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string
6. Update the `application.properties` file with your connection string

## 🔐 Authentication

The system uses JWT (JSON Web Tokens) for authentication:

1. **Register**: Create a new account
2. **Login**: Receive JWT token
3. **Use Token**: Include token in Authorization header: `Bearer <token>`

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/user/{id}` - Get user profile
- `PUT /api/auth/user/profile` - Update user profile
- `POST /api/auth/user/streak` - Update user streak
- `POST /api/auth/user/badge` - Add badge to user
- `POST /api/auth/user/level` - Update user level

### Workouts
- `GET /api/workouts/plans` - Get all workout plans
- `GET /api/workouts/plans/{id}` - Get workout plan by ID
- `GET /api/workouts/plans/level/{level}` - Get plans by level
- `GET /api/workouts/plans/goal/{goal}` - Get plans by fitness goal
- `GET /api/workouts/plans/days/{days}` - Get plans by days per week
- `POST /api/workouts/current/{planId}` - Set current workout plan
- `POST /api/workouts/plans` - Create workout plan (Admin)
- `PUT /api/workouts/plans/{id}` - Update workout plan (Admin)
- `DELETE /api/workouts/plans/{id}` - Delete workout plan (Admin)

### Diet
- `GET /api/diet/plans` - Get all diet plans
- `GET /api/diet/plans/{id}` - Get diet plan by ID
- `GET /api/diet/plans/goal/{goal}` - Get plans by fitness goal
- `GET /api/diet/plan?goal={goal}&weight={weight}` - Get plan by goal and weight
- `POST /api/diet/current/{planId}` - Set current diet plan
- `POST /api/diet/plans` - Create diet plan (Admin)
- `PUT /api/diet/plans/{id}` - Update diet plan (Admin)
- `DELETE /api/diet/plans/{id}` - Delete diet plan (Admin)

## 🎯 Fitness Levels Progression

### Level Requirements

| From | To | Min Workouts | Min Streak | Time Period |
|-------|-----|--------------|-------------|-------------|
| Beginner | Moderate | 24 | 7 days | 8 weeks |
| Moderate | Advanced | 40 | 14 days | 10 weeks |
| Advanced | Pro | 60 | 21 days | 12 weeks |
| Pro | Elite | 96 | 30 days | 16 weeks |
| Elite | God | 144 | 60 days | 24 weeks |

## 🏅 Badge System

Badges are automatically awarded based on user achievements:

1. **First Steps** - Complete your first workout
2. **Week Warrior** - 7-day consecutive streak
3. **Month Master** - 30-day consecutive streak
4. **Century Club** - Complete 100 total workouts
5. **Calorie Crusher** - Burn 10,000 total calories
6. **Iron Will** - 90-day consecutive streak
7. **Dedicated Devotee** - Complete 200 total workouts
8. **Year of Gains** - 365-day consecutive streak
9. **Elite Athlete** - Complete 500 total workouts
10. **Legendary Status** - Complete 1,000 total workouts

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Theme**: Modern dark gradient design
- **Interactive Cards**: Hover effects and animations
- **Progress Indicators**: Visual progress bars and statistics
- **Badge Showcase**: Display earned badges with animations
- **Level Visualization**: Color-coded fitness levels

## 🔒️ Security

- **Password Hashing**: BCrypt for secure password storage
- **JWT Authentication**: Token-based authentication with expiration
- **CORS Configuration**: Cross-origin resource sharing enabled
- **Role-Based Access**: Admin endpoints protected
- **Input Validation**: Server-side validation

## 📈 Scalability

- **MongoDB Indexing**: Optimized queries with indexes
- **Redux State Management**: Efficient client-side state
- **RESTful API**: Clean API design for scalability
- **Component Reusability**: Modular React components
- **Pagination Ready**: Easy to add pagination to lists

## 🧪 Development Notes

### Static Data
Currently, workout plans and diet plans are stored as static arrays in the Redux slices. To migrate to MongoDB:

1. **Backend**: Uncomment and use the MongoDB repositories in controllers
2. **Frontend**: Replace static data with API calls using Redux thunks
3. **Seeding**: Use the provided MongoDB schemas to seed initial data

### MongoDB Integration
The project is configured for MongoDB Atlas integration:

1. Update connection string in `application.properties`
2. Create indexes for better query performance
3. Use the provided MongoDB schemas for data modeling
4. Implement proper error handling and validation

## 📝️ Future Enhancements

- [ ] Real-time workout tracking with WebSocket
- [ ] Social features (share progress, compete with friends)
- [ ] Advanced analytics and charts
- [ ] Workout video demonstrations
- [ ] AI-powered workout recommendations
- [ ] Integration with fitness trackers (Fitbit, Apple Watch)
- [ ] Mobile app (React Native)
- [ ] Email notifications for streak reminders
- [ ] Premium subscription tiers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit and push
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👥 Support

For issues, questions, or contributions, please open an issue on the repository.

---

**Built with ❤️ for fitness enthusiasts**

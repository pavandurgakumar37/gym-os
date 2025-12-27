# Quick Start Guide - Gym Management System

## 🚀 Quick Setup (5 Minutes)

### Prerequisites
- Node.js 18+ installed
- Java 17+ installed
- MongoDB Atlas account (free tier works)

### Step 1: Setup Frontend (2 minutes)

```bash
cd gym-frontend
npm install
npm run dev
```

Frontend will run at: http://localhost:3000

### Step 2: Setup Backend (2 minutes)

```bash
cd gym-backend
mvn clean install
mvn spring-boot:run
```

Backend will run at: http://localhost:8080/api

### Step 3: Configure MongoDB (1 minute)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster (M0 Sandbox is free)
3. Click "Connect" → "Connect your application"
4. Copy connection string
5. Replace `<password>` with your database password
6. Update `gym-backend/src/main/resources/application.properties`:

```properties
spring.data.mongodb.uri=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/gym-management?retryWrites=true&w=majority
```

7. Whitelist IP: `0.0.0.0/0` (allows all IPs for development)

## 📝️ First Run

1. **Start Backend First** (required for API)
   ```bash
   cd gym-backend
   mvn spring-boot:run
   ```

2. **Start Frontend** (in new terminal)
   ```bash
   cd gym-frontend
   npm run dev
   ```

3. **Open Browser**
   - Navigate to: http://localhost:3000
   - Click "Register Now"
   - Create account with email, password, name
   - Select body weight and fitness goal

## 🎯 Test the System

### Test Authentication
- [ ] Register new user
- [ ] Login with credentials
- [ ] Verify JWT token in localStorage

### Test Workout Plans
- [ ] Browse workout plans
- [ ] Filter by level (beginner → god)
- [ ] View workout details
- [ ] Select a workout plan

### Test Diet Plans
- [ ] Browse diet plans
- [ ] Filter by fitness goal
- [ ] View meal details
- [ ] Check macro breakdown

### Test Progress Tracking
- [ ] Log a workout
- [ ] Check streak counter
- [ ] View earned badges
- [ ] Check level progress

## 🔒️ Default Test Credentials

For testing purposes, you can register a new user or use:

**Admin Account:**
- Email: admin@gym.com
- Password: admin123
- Role: Can create/manage workout and diet plans

**User Account:**
- Email: user@gym.com
- Password: user123
- Role: Can view plans and track progress

## 📊 Static Data Included

The system includes comprehensive static data:

### Workout Plans (6 levels)
1. **Beginner** - Foundation Builder (3 days/week, 8 weeks)
2. **Moderate** - Strength Builder (4 days/week, 10 weeks)
3. **Advanced** - Hypertrophy Specialist (5 days/week, 12 weeks)
4. **Pro** - Athletic Performance (6 days/week, 16 weeks)
5. **Elite** - Champion Builder (6 days/week, 20 weeks)
6. **God** - Titan Mode (7 days/week, 24 weeks)

Each plan includes:
- Detailed exercise descriptions
- Sets, reps, and rest times
- Muscle group focus
- Equipment requirements
- Weekly schedule

### Diet Plans (4 goals × 3 weight ranges)

**Fat Loss:**
- 40-60 kg: 1400 calories/day
- 61-80 kg: 1800 calories/day
- 81-100+ kg: 2200 calories/day

**Muscle Gain:**
- 40-60 kg: 2200 calories/day
- 61-80 kg: 2800 calories/day
- 81-100+ kg: 3500 calories/day

**Skinny to Muscular:**
- 40-60 kg: 2800 calories/day
- 61-80 kg: 3500 calories/day

**Fat to Muscular:**
- 61-80 kg: 2400 calories/day
- 81-100+ kg: 3000 calories/day

Each plan includes:
- 5-6 meals per day
- Macro breakdown (protein/carbs/fats)
- Hydration guidelines
- Supplement recommendations
- Meal timing

### Badge System (10 badges)

1. 🏃 First Steps - Complete 1 workout
2. 🔥 Week Warrior - 7-day streak
3. 💪 Month Master - 30-day streak
4. 🎯 Century Club - 100 total workouts
5. 🔥 Calorie Crusher - 10,000 calories burned
6. ⚡ Iron Will - 90-day streak
7. 🏆 Dedicated Devotee - 200 total workouts
8. 🌟 Year of Gains - 365-day streak
9. 👑 Elite Athlete - 500 total workouts
10. 🏅 Legendary Status - 1,000 total workouts

### Level Progression

| Level | Min Workouts | Min Streak | Time Period |
|--------|--------------|-------------|-------------|
| Beginner | 24 | 7 days | 8 weeks |
| Moderate | 40 | 14 days | 10 weeks |
| Advanced | 60 | 21 days | 12 weeks |
| Pro | 96 | 30 days | 16 weeks |
| Elite | 144 | 60 days | 24 weeks |
| God | - | - | - |

## 🐛 Troubleshooting

### Frontend Issues

**Port 3000 already in use:**
```bash
# Kill existing process
npx kill-port 3000
# Or use different port
PORT=3001 npm run dev
```

**Module not found errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Backend Issues

**MongoDB connection failed:**
- Verify connection string format
- Check IP whitelist in MongoDB Atlas
- Ensure username/password are correct
- Check network connectivity

**Port 8080 already in use:**
```bash
# Windows
netstat -ano | findstr :8080
# Kill the process

# Linux/Mac
lsof -ti:8080
kill -9 <PID>
```

**Maven build failures:**
```bash
mvn clean
mvn install
```

### Common Errors

**CORS errors:**
- Check `application.properties` CORS settings
- Verify frontend URL is in allowed origins
- Check browser console for specific error

**JWT token expired:**
- Token expires in 24 hours (default)
- User needs to login again
- Check `JWT_EXPIRATION` in config

**404 Not Found:**
- Verify API endpoint path
- Check `server.servlet.context-path` in config
- Ensure controller has correct `@RequestMapping`

## 📱 Next Steps

After successful setup:

1. **Customize Data**
   - Modify workout plans in Redux slices
   - Add custom diet plans
   - Adjust badge requirements

2. **Add Features**
   - Implement user profile photos
   - Add workout logging with details
   - Create progress charts/graphs
   - Add social features

3. **Deploy**
   - Frontend: Vercel, Netlify, or AWS Amplify
   - Backend: Heroku, AWS Elastic Beanstalk, or DigitalOcean
   - Database: MongoDB Atlas (already configured)

4. **Scale**
   - Add Redis for caching
   - Implement CDN for static assets
   - Add load balancing
   - Set up monitoring

## 📚️ Resources

- [Full README](README.md) - Complete documentation
- [Next.js Docs](https://nextjs.org/docs) - Frontend framework
- [Spring Boot Docs](https://spring.io/projects/spring-boot) - Backend framework
- [MongoDB Docs](https://docs.mongodb.com/) - Database
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management

## 💡 Tips

**Development:**
- Use hot reload (both frontend and backend have it)
- Check browser console for errors
- Use Redux DevTools for debugging
- Test API endpoints with Postman or curl

**Production:**
- Change JWT secret to strong random string
- Enable HTTPS
- Set proper CORS origins
- Use environment variables for sensitive data
- Enable MongoDB backups

**Performance:**
- Implement pagination for large lists
- Add caching for frequently accessed data
- Optimize images and assets
- Use lazy loading for components
- Minimize bundle size

---

**Ready to transform your fitness journey! 💪🔥**

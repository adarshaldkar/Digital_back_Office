# ISRO Rover Navigation Simulator

A MERN stack application for simulating ISRO rover navigation on the Moon plateau, built as a backend developer assignment for Digital Back Office Ltd.

## 🚀 Overview

This application simulates robotic rovers navigating a rectangular plateau on the Moon. The rovers receive instructions to move and rotate, and the application provides both a backend API and a modern web interface for visualization and control.

## 📋 Assignment Details

**Company:** Digital Back Office Ltd.  
**Position:** Backend Developer Internship  
**Location:** 27 Lucas Avenue, Harrow HA2 9UH (United Kingdom)  
**Website:** http://www.digitalbackoffice.co.uk

## 🎯 Problem Statement

A squad of robotic rovers must navigate a rectangular plateau on the Moon to capture complete terrain imagery. Each rover has:

- Position: x, y coordinates (0,0 is bottom-left)
- Orientation: N, E, S, W (North, East, South, West)
- Instructions: L (turn left), R (turn right), M (move forward)

## 🛠 Tech Stack

### Backend (Node.js)
- **Express.js** - REST API framework
- **MongoDB** - Database for storing simulations
- **Mongoose** - MongoDB object modeling
- **TypeScript** - Type safety
- **Helmet** - Security headers
- **Morgan** - HTTP request logger
- **CORS** - Cross-origin resource sharing

### Frontend (React)
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Responsive Design** - Mobile-friendly interface

## 🏗 Project Structure

```
rover-navigation/
├── server/                 # Backend API
│   ├── models/             # MongoDB models
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── index.js           # Server entry point
│   └── package.json
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── types/        # TypeScript types
│   │   └── App.tsx       # Main application
│   ├── public/           # Static files
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rover-navigation
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd client && npm install
   ```

3. **Set up environment variables**
   ```bash
   # In server/.env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/rover-navigation
   NODE_ENV=development
   ```

4. **Start the application**
   ```bash
   # Development mode (starts both server and client)
   npm run dev
   
   # Or start separately:
   npm run server  # Backend on port 5000
   npm run client  # Frontend on port 3000
   ```

## 📖 API Documentation

### POST /api/simulate
Run complete rover simulation.

**Request Body:**
```json
{
  "inputText": "5 5\n1 2 N\nLMLMLMLMM\n3 3 E\nMMRMMRMRRM"
}
```

**Response:**
```json
{
  "success": true,
  "plateauX": 5,
  "plateauY": 5,
  "results": [
    {
      "id": 1,
      "finalX": 1,
      "finalY": 3,
      "finalDirection": "N",
      "status": "completed"
    }
  ],
  "output": "1 3 N"
}
```

### POST /api/step
Execute single instruction for step-by-step debugging.

### GET /api/simulations
Get all simulation history.

### POST /api/parse
Validate and parse input format.

## 🎮 Features

### Frontend Features
- **Dual Input Modes**: Text format and form-based input
- **Real-time Visualization**: Interactive grid showing rover positions
- **Step-by-Step Animation**: Watch rovers move in real-time
- **Results Export**: Copy or download simulation results
- **Responsive Design**: Works on desktop and mobile
- **Error Handling**: Clear error messages and validation

### Backend Features
- **RESTful API**: Clean, documented endpoints
- **Input Validation**: Comprehensive error checking
- **Database Storage**: Persistent simulation history
- **Sequential Processing**: Rovers move one at a time
- **Boundary Validation**: Prevents rovers from leaving plateau

## 🧪 Sample Input & Output

**Input:**
```
5 5
1 2 N
LMLMLMLMM
3 3 E
MMRMMRMRRM
```

**Expected Output:**
```
1 3 N
5 1 E
```

## 🔧 Development

### Running Tests
```bash
# Backend tests
cd server && npm test

# Frontend tests
cd client && npm test
```

### Building for Production
```bash
# Build frontend
npm run build-client

# Start production server
npm start
```

## 📊 Algorithm Details

### Direction Handling
```javascript
const directions = ['N', 'E', 'S', 'W'];
// L = -1 index (counterclockwise)
// R = +1 index (clockwise)
```

### Movement Logic
- **N**: (x, y+1) - Move north
- **E**: (x+1, y) - Move east  
- **S**: (x, y-1) - Move south
- **W**: (x-1, y) - Move west

### Validation Rules
1. Plateau coordinates must be non-negative
2. Initial rover positions must be within bounds
3. Instructions can only contain L, M, R
4. Movement cannot exceed plateau boundaries

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

MIT License - see LICENSE file for details.

## 📞 Contact

**Digital Back Office Ltd.**
- Email: [Contact via website]
- Website: http://www.digitalbackoffice.co.uk
- Address: 27 Lucas Avenue, Harrow HA2 9UH, United Kingdom

---

**Note:** This project was developed as a technical assignment for the Backend Developer Internship position at Digital Back Office Ltd.
# Assignment

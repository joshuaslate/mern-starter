# MERN Starter

Starter/seed project for building full-stack JavaScript applications using **MongoDB**, **Express**, **React**, and **Node.js**.

## 📋 Table of Contents
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Technologies](#technologies)
- [Contributing](#contributing)
- [Resources](#resources)

## ✨ Features
- User authentication (JWT & Local Passport strategies)
- Real-time chat with Socket.IO
- Role-based access control (Admin, Owner, Client, Member)
- Stripe payment integration
- Contact form with email support
- MongoDB integration with Mongoose
- CORS enabled
- Password reset functionality
- Email notifications (Mailgun, SendGrid support)

## 📦 Prerequisites
- Node.js (v6.0 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🚀 Installation

### 1. Clone the repository
```bash
git clone https://github.com/YOUR-USERNAME/mern-starter.git
cd mern-starter
```

### 2. Install server dependencies
```bash
cd server
npm install
```

### 3. Install client dependencies
```bash
cd ../client
npm install
```

### 4. Setup environment variables
Create a `.env` file in the `server/` directory:
```
DATABASE=mongodb://your_mongodb_uri
PORT=3000
TEST_PORT=3001
JWT_SECRET=your_jwt_secret_key
```

### 5. Start the server
```bash
cd server
npm run dev
```

### 6. Start the client (in a new terminal)
```bash
cd client
npm start
```

The client will run on `http://localhost:8080`

## 📁 Project Structure
```
mern-starter/
├── server/                    # Express backend
│   ├── index.js              # Server entry point
│   ├── router.js             # All API routes
│   ├── socketEvents.js       # Real-time chat events
│   ├── controllers/          # Business logic
│   │   ├── authentication.js
│   │   ├── user.js
│   │   ├── chat.js
│   │   ├── stripe.js
│   │   └── communication.js
│   ├── models/               # MongoDB schemas
│   ├── config/               # Configuration
│   │   ├── main.js
│   │   ├── passport.js      # Auth strategies
│   │   └── database.js
│   ├── constants.js          # Role constants
│   ├── tests/                # Test files
│   └── package.json
│
└── client/                   # React frontend
    ├── src/
    │   ├── actions/          # Redux action creators
    │   ├── reducers/         # Redux reducers
    │   ├── components/       # Dumb components
    │   ├── containers/       # Smart components
    │   ├── styles/           # SCSS stylesheets
    │   ├── index.js          # Client entry point
    │   └── main.js           # Main app component
    ├── webpack.config.js     # Webpack configuration
    ├── package.json
    └── .babelrc
```

## 📜 Available Scripts

**Server:**
```bash
npm start   # Start production server
npm run dev # Start with nodemon (auto-reload)
npm test    # Run Mocha tests
```

**Client:**
```bash
npm start   # Start Webpack dev server (port 8080)
```

## 🛠 Technologies

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Real-time:** Socket.IO
- **Authentication:** Passport.js (JWT & Local Strategy)
- **Security:** bcrypt-nodejs, JSON Web Tokens
- **Payments:** Stripe
- **Email:** Mailgun, SendGrid, Mailchimp
- **Utilities:** Morgan (logging), Body-parser, CORS

### Frontend
- **View Library:** React 15.2
- **State Management:** Redux with Redux-thunk
- **Routing:** React-router
- **Forms:** Redux-form
- **HTTP Client:** Axios
- **Real-time:** Socket.IO client
- **Build Tool:** Webpack
- **Transpiler:** Babel (ES6/ES2015)
- **Utilities:** Lodash, Moment.js, React-GA

## 🔐 Authentication

This project uses **Passport.js** with two strategies:

1. **Local Strategy** - Username/password login
2. **JWT Strategy** - Token-based authentication

Protected routes require a valid JWT token in the Authorization header.

## 💬 Real-time Chat

Socket.IO is configured for real-time messaging:
- Enter/leave conversations
- Receive instant message notifications
- See when users are typing

## 💳 Payment Integration

Stripe integration includes:
- Customer creation
- Subscription management
- Webhook notifications
- Billing updates

## 📝 Contributing

Contributions are welcome! Whether it's features, tests, documentation, or code cleanup, any help is appreciated.

### How to Contribute:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to your branch (`git push origin feature/your-feature`)
5. Open a Pull Request

## 📚 Resources
- [Blog Tutorials](https://blog.slatepeak.com)
- [Newer MERN Starter](https://github.com/joshuaslate/mkrn-starter) - Modern version with Koa and async/await

## ⚠️ Note
A newer version of this starter is available with more modern syntax and best practices. Check out [mkrn-starter](https://github.com/joshuaslate/mkrn-starter) for the latest version using Koa instead of Express.

## 📄 License
Apache License 2.0

---

**Made with ❤️ by Joshua Slate**

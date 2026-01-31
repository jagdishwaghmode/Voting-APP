# 🗳️ Voting App

A secure and transparent online voting application built with Node.js, Express, MongoDB, and EJS.

## Features

- ✅ User authentication and authorization
- ✅ Admin dashboard for creating elections
- ✅ Secure voting system (one vote per user)
- ✅ Real-time election results
- ✅ Beautiful and responsive UI
- ✅ JWT-based session management
- ✅ Role-based access control (Admin/User)

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd voting-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy the `env.example` file to `.env`:
   ```bash
   cp env.example .env
   ```
   - Edit the `.env` file and configure it:
   ```bash
   # The .env file should contain:
   JWT_SECRET=your-secret-key-here
   ```
   - **Important**: Change the `JWT_SECRET` to a strong, random string for production use.
   - The `.env` file is already in `.gitignore` and won't be committed to version control.

4. **Configure MongoDB**
   - Make sure MongoDB is running on your system
   - The default connection is `mongodb://127.0.0.1:27017/voting-app`
   - You can modify the connection string in `connection.js` if needed

5. **Start the application**
   ```bash
   npm run dev
   ```
   Or for production:
   ```bash
   node index.js
   ```

6. **Access the application**
   - Open your browser and navigate to `http://localhost:8000`

## Project Structure

```
voting-app/
├── controllers/       # Route controllers
│   └── user.js       # User authentication and voting logic
├── middlewares/      # Custom middleware
│   ├── auth.js       # User authentication middleware
│   ├── adminAuth.js  # Admin authentication middleware
│   └── optionalAuth.js # Optional authentication middleware
├── models/           # Database models
│   ├── user.js       # User schema
│   └── election.js   # Election schema
├── routes/           # Express routes
│   └── user.js       # Application routes
├── views/            # EJS templates
│   ├── home.ejs      # Home page
│   ├── login.ejs     # Login page
│   ├── signup.ejs    # Sign up page
│   ├── user.ejs      # Voting page
│   └── admin.ejs     # Admin dashboard
├── public/           # Static files
│   └── css/          # Stylesheets
├── connection.js     # MongoDB connection
├── index.js          # Application entry point
├── .env              # Environment variables (not in git)
└── package.json      # Dependencies and scripts
```

## Usage

### For Users

1. **Sign Up**: Create a new account with your details
2. **Login**: Use your Aadhar number and password to login
3. **Select Election**: Choose an election from the home page
4. **Vote**: Select your preferred candidate and submit your vote
5. **Note**: Each user can only vote once

### For Admins

1. **Login**: Use admin credentials to access the admin dashboard
2. **Create Election**: Add a new election with title and candidates
3. **View Results**: See real-time vote counts for all elections

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
JWT_SECRET=your-secret-key-here
```

**Security Note**: Never commit the `.env` file to version control. Always use a strong, random secret key in production.

## Security Features

- JWT token-based authentication
- HTTP-only cookies for session management
- One vote per user enforcement
- Role-based access control
- Password protection (consider hashing in production)

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Template Engine**: EJS
- **Styling**: Custom CSS

## Development

To run the application in development mode with auto-reload:

```bash
npm run dev
```

## Production Considerations

Before deploying to production:

1. ✅ Change `JWT_SECRET` to a strong, random string
2. ✅ Use environment variables for all sensitive data
3. ✅ Implement password hashing (bcrypt)
4. ✅ Use HTTPS
5. ✅ Set up proper MongoDB authentication
6. ✅ Configure CORS if needed
7. ✅ Add rate limiting
8. ✅ Implement proper error handling and logging

## License

ISC

## Author

Voting App Development Team

---

**Note**: This is a demo application. For production use, implement additional security measures and follow best practices.

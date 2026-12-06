# Express.js Session-Based Login Authentication System

## Project Overview

This project is a simple **Session-Based Authentication System** developed using Node.js and Express.js.

It allows users to log in using a username and password. After successful authentication, the server creates a session to maintain the user's login status.

The system also provides a welcome page for authenticated users and a logout functionality to destroy the session.

##  Features

- User login authentication
- Express.js server-side session management
- Username and password validation
- Protected welcome page
- Automatic redirection for authenticated users
- Logout functionality
- Session expiration using cookies
- Responsive HTML and CSS login interface

##  Technologies Used
1 Node.js : JavaScript runtime environment |
2 Express.js : Backend web framework 
3 Express-session : Session management 
4 Body-parser : Processing form data 
5 HTML5 : Frontend structure 
6 CSS3 : Frontend styling 
##  Project Structure

```text
session_and_cookies/
│
├── node_modules/
│
├── index.html
├── welcome.html
├── server.js
├── package.json
└── README.md
```

##  Installation and Setup

### Step 1: Clone the Repository

```bash
git clone REPOSITORY_URL
```

### Step 2: Navigate to the Project Folder
```bash
cd session_and_cookies
```

### Step 3: Initialize Node.js
```bash
npm init -y
```
### Step 4: Install Dependencies
```bash
npm install express express-session body-parser nodemon
```
### Step 5: Start the Server
```bash
npx nodemon server.js || node server.js
```
The server will run on:

```text
http://localhost:3000
```

## Login Credentials

For testing purposes, the project uses the following credentials:
Username :biniyam 
Password : 123456 
b/c thise project is not database only cookies and session

##  How the Authentication System Works

1. The user opens the login page.
2. The user enters a username and password.
3. The browser sends the login information to the `/login` POST route.
4. Express.js receives the form data through `req.body`.
5. The server validates the submitted credentials.
6. If the credentials are correct, the server creates a session using `req.session.username`.
7. The user is redirected to the protected `/welcome` page.
8. If the user clicks Logout, the session is destroyed.
9. The user is redirected to the login page.

##  Application Routes

 HTTP Method
GET | `/` | Displays the login page 
POST | `/login` | Validates user credentials 
GET | `/welcome` | Displays the protected welcome page 
GET | `/logout` | Destroys the user session 

## Important Backend Concepts Practiced

### 1. Express.js Middleware

Middleware processes incoming requests before they reach the route handlers.

```javascript
app.use(bodyparser.urlencoded({ extended: true }));
```

### 2. Session Management

Sessions store user authentication information on the server.

```javascript
req.session.username = username;
```

### 3. Request Body

The `req.body` object retrieves information submitted through an HTML form.

```javascript
const { username, password } = req.body;
```

### 4. Protected Routes

The application checks whether a user has an active session before allowing access.

```javascript
if (req.session.username) {
    return res.sendFile(path.join(__dirname, "welcome.html"));
}
```

### 5. Session Destruction

The following code logs out the user by destroying their session.

```javascript
req.session.destroy();
```

##  Testing

You can test this application using:
- Google Chrome
- Microsoft Edge
Open `http://localhost:3000` and test the login functionality.

Try both valid and invalid credentials to verify the authentication process.
## 👨‍💻 Author

**Backend Development Practice Project**

Built with Node.js and Express.js.
=> If you find this project useful, feel free to improve it and add more backend features.


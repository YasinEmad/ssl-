# SSL Task - Next.js Application with HTTPS Support

This is a Next.js-based web application that demonstrates secure login functionality over HTTPS. The project includes a custom HTTPS server setup for development and a simple authentication system with a dashboard.

## Features

- **Secure HTTPS Development Server**: Custom Node.js HTTPS server using self-signed certificates
- **User Authentication**: Login form with email and password validation
- **Dashboard**: Protected dashboard page accessible after login
- **Arabic UI**: Right-to-left (RTL) interface with Arabic text
- **Responsive Design**: Built with Tailwind CSS for modern, responsive UI
- **TypeScript Support**: Full TypeScript configuration for type safety
- **Client-Side Routing**: Next.js App Router for seamless navigation

## Tech Stack

- **Framework**: Next.js 16.2.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Runtime**: Node.js
- **HTTPS**: Custom server with Node.js `https` module

## Project Structure

```
ssl-task/
├── certs/                    # SSL certificates
│   ├── localhost-key.pem     # Private key
│   └── localhost.pem         # Certificate
├── public/                   # Static assets
├── src/
│   └── app/
│       ├── api/
│       │   └── login/
│       │       └── route.ts  # Login API endpoint
│       ├── dashboard/
│       │   └── page.tsx      # Protected dashboard page
│       ├── globals.css       # Global styles with Tailwind
│       ├── layout.tsx        # Root layout component
│       └── page.tsx          # Login page (home)
├── server.js                 # Custom HTTPS server
├── package.json              # Dependencies and scripts
├── next.config.ts            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
├── eslint.config.mjs         # ESLint configuration
├── postcss.config.mjs        # PostCSS configuration
└── README.md                 # This file
```

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager
- OpenSSL (for generating SSL certificates, if needed)

## Installation

1. Clone or download the project:
   ```bash
   git clone <repository-url>
   cd ssl-task
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Generate SSL certificates (if not present):
   ```bash
   # Create certs directory if it doesn't exist
   mkdir -p certs

   # Generate private key
   openssl genrsa -out certs/localhost-key.pem 2048

   # Generate certificate
   openssl req -new -x509 -key certs/localhost-key.pem -out certs/localhost.pem -days 365 -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"
   ```

## Running the Application

### Development Mode (HTTP)

For standard development without SSL:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`

### Development Mode (HTTPS)

For development with SSL enabled:
```bash
npm run dev:ssl
```
The application will be available at `https://localhost:3000`

**Note**: Since we're using self-signed certificates, your browser will show a security warning. You can safely proceed by accepting the certificate for localhost.

### Production Build

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

## Usage

### Login

1. Open the application in your browser
2. Use the following demo credentials:
   - **Email**: `user@example.com`
   - **Password**: `password123`

3. Click the login button
4. Upon successful authentication, you'll be redirected to the dashboard

### Dashboard

- The dashboard displays a welcome message and user information
- You can logout using the logout button in the navigation

## API Endpoints

### POST /api/login

Authenticates a user with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "demo-token-1234567890"
}
```

**Response (Failure):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

## Authentication

The application uses a simple cookie-based authentication system:

- Upon successful login, a session cookie named `auth` is set
- The cookie is configured with `secure`, `samesite=strict`, and expires in 1 hour
- Protected routes check for the presence of this cookie
- Logout clears the cookie and redirects to the login page

**Note**: This is a demo implementation. In a production application, use proper JWT tokens, secure password hashing, and database storage.

## SSL Configuration

The HTTPS server is configured in `server.js`:

- Uses Node.js `https.createServer()` with custom options
- Loads certificates from `./certs/localhost-key.pem` and `./certs/localhost.pem`
- Listens on port 3000
- Handles requests using Next.js's request handler

## Styling

- **Tailwind CSS**: Utility-first CSS framework
- **RTL Support**: Right-to-left layout for Arabic text
- **Dark Mode**: Automatic dark mode support based on system preferences
- **Responsive**: Mobile-first design approach

## Scripts

- `npm run dev`: Start development server (HTTP)
- `npm run dev:ssl`: Start development server with HTTPS
- `npm run build`: Build for production
- `npm start`: Start production server
- `npm run lint`: Run ESLint

## Browser Compatibility

- Modern browsers with ES6+ support
- HTTPS required for secure features
- Cookies must be enabled

## Security Notes

- This is a demonstration project with hardcoded credentials
- Self-signed certificates are used for development only
- In production, use certificates from a trusted Certificate Authority
- Implement proper password hashing and secure token generation
- Add rate limiting and other security measures

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is for educational purposes. Please check the license file for usage terms.
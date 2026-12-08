// ==========================================================================
// SAMAJ CONNECT - Main Express Backend Server (MERN Architecture)
// ==========================================================================

const path = require('path');
const fs = require('fs');

let express = null;
let cors = null;
try {
  express = require('express');
  cors = require('cors');
} catch (e) {
  // If packages not yet installed
}

const connectDB = require('./config/db');
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

if (express) {
  const app = express();

  // Middleware
  app.use(cors ? cors() : (req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    if (req.method === 'OPTIONS') return res.sendStatus(200);
    next();
  });
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Request logger
  app.use((req, res, next) => {
    console.log(`[API] ${req.method} ${req.url}`);
    next();
  });

  // Mount API Routes using apiRoutes
  const apiRoutes = require('./routes/apiRoutes');
  app.use('/api', apiRoutes);

  // Serve static client build if present
  const clientBuildPath = path.join(__dirname, '../client/dist');
  if (fs.existsSync(clientBuildPath)) {
    app.use(express.static(clientBuildPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(clientBuildPath, 'index.html'));
    });
  } else {
    app.get('/', (req, res) => {
      res.json({
        message: "SAMAJ CONNECT MERN Backend Server is active.",
        endpoints: "/api/health, /api/members, /api/jobs, /api/matrimonial, /api/help, /api/posts"
      });
    });
  }

  app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 SAMAJ CONNECT MERN Backend Server running on port ${PORT}`);
    console.log(`📡 REST API Health: http://localhost:${PORT}/api/health`);
    console.log(`======================================================\n`);
  });

} else {
  // Lightweight native HTTP fallback for instant execution without npm install
  const http = require('http');
  const apiController = require('./controllers/apiController');

  const server = http.createServer((req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Content-Type", "application/json");

    if (req.method === 'OPTIONS') {
      res.writeHead(200);
      res.end();
      return;
    }

    const url = req.url.split('?')[0];

    if (url === '/api/health') {
      return apiController.getHealth(req, res);
    } else if (url === '/api/members') {
      return apiController.getMembers(req, res);
    } else if (url === '/api/jobs') {
      return apiController.getJobs(req, res);
    } else if (url === '/api/matrimonial') {
      return apiController.getMatrimonial(req, res);
    } else if (url === '/api/help') {
      return apiController.getHelpCases(req, res);
    } else if (url === '/api/posts') {
      return apiController.getPosts(req, res);
    } else if (url === '/api/connections') {
      return apiController.getConnections(req, res);
    } else {
      res.writeHead(200);
      res.end(JSON.stringify({
        status: "online",
        message: "SAMAJ CONNECT MERN REST Backend is Operational.",
        endpoints: ["/api/health", "/api/members", "/api/jobs", "/api/matrimonial", "/api/help", "/api/posts", "/api/connections"]
      }));
    }
  });

  server.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 SAMAJ CONNECT MERN Server running on port ${PORT}`);
    console.log(`📡 REST API Health: http://localhost:${PORT}/api/health`);
    console.log(`======================================================\n`);
  });
}

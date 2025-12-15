const express = require('express');
const jwt = require('jsonwebtoken');

function createAuthRouter({ JWT_SECRET, DEMO_USER, authMiddleware }) {
  const router = express.Router();

  // POST /api/login
  router.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username !== DEMO_USER.username || password !== DEMO_USER.password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ username: DEMO_USER.username }, JWT_SECRET, {
      expiresIn: '1h'
    });

    res.json({ token });
  });

  // GET /api/me
  router.get('/me', authMiddleware, (req, res) => {
    res.json({ username: req.user.username });
  });

  return router;
}

module.exports = createAuthRouter;

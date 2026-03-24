require('dotenv').config() 
const express = require('express')
const jwt = require('jsonwebtoken')
const app = express()
const port = process.env.PORT || 4000
const githubData = {
  "login": "Surajmishra28",
  "id": 111885969,
  "node_id": "U_kgDOBqs-kQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/111885969?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Surajmishra28",
  "html_url": "https://github.com/Surajmishra28",
  "followers_url": "https://api.github.com/users/Surajmishra28/followers",
  "following_url": "https://api.github.com/users/Surajmishra28/following{/other_user}",
  "gists_url": "https://api.github.com/users/Surajmishra28/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Surajmishra28/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Surajmishra28/subscriptions",
  "organizations_url": "https://api.github.com/users/Surajmishra28/orgs",
  "repos_url": "https://api.github.com/users/Surajmishra28/repos",
  "events_url": "https://api.github.com/users/Surajmishra28/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Surajmishra28/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 6,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2022-08-23T13:48:15Z",
  "updated_at": "2024-08-11T17:46:21Z"
}


app.use(express.json())

const SECRET_KEY = process.env.SECRET_KEY || 'your-secret-key-change-this'

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]
  
  if (!token) {
    return res.status(401).json({ error: 'Access token required' })
  }
  
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' })
    }
    req.user = user
    next()
  })
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// Login endpoint - issues JWT token
app.post('/login', (req, res) => {
  const user = { id: 1, username: 'suraj' }
  const token = jwt.sign(user, SECRET_KEY, { expiresIn: '1h' })
  res.json({ message: 'Login successful', token: token })
})

// Protected routes
app.get('/twitter', authenticateToken, (req, res) => {
  res.send('surajdotcom')
})

app.get('/youtube', authenticateToken, (req, res) => {
  res.send('chai aur code')
})

app.listen(port, () => {
   console.log(`Example app listening on port ${port}`)
})
app.get('/github', (req,res) => {
    res.json(githubData)
})
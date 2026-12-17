import http from 'node:http';
import { MongoClient } from 'mongodb';

const PORT = 5000;
const MONGO_URL = 'mongodb://127.0.0.1:27017';
const DB_NAME = 'dibs';

const client = new MongoClient(MONGO_URL);
let postsCollection;

async function connectDB() {
  await client.connect();
  const db = client.db(DB_NAME);
  postsCollection = db.collection('posts');
  console.log('Connected to local MongoDB (dibs)');
}

const server = http.createServer(async (req, res) => {
  // Allow React frontend to connect (CORS)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // YOUR TASK: Create a Post (POST /api/posts)
  if (req.url === '/api/posts' && req.method === 'POST') {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const postData = JSON.parse(body);

        const newPost = {
          authorName: postData.authorName || 'Student User',
          authorAvatar: postData.authorAvatar || '',
          activity: postData.activity || 'Found',
          group: postData.group || 'General',
          date: postData.date,
          location: postData.location,
          caption: postData.caption,
          postImage: postData.postImage || null,
          tags: postData.tags || [],
          likes: 0,
          dislikes: 0,
          comments: 0,
          createdAt: new Date(),
        };

        const result = await postsCollection.insertOne(newPost);

        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ _id: result.insertedId, ...newPost }));
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Invalid data', error: error.message }));
      }
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Route not found' }));
});

connectDB()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Pure Node.js server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error('Failed to connect to MongoDB:', err));

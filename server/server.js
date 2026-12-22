import "dotenv/config";
import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";

const app = express();
const port = process.env.PORT;
const mongoUrl = process.env.MONGO_URL;
const dbName = process.env.DB_NAME;

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const client = new MongoClient(mongoUrl);
let postsCollection;

async function connectDB() {
  await client.connect();
  const db = client.db(dbName);
  postsCollection = db.collection("posts");
  console.log(`Connected to local MongoDB (${dbName})`);
}

app.get("/", function (req, res) {
  res.json({
    success: true,
    message: "my api is running",
  });
});

app.get("/home", function (req, res) {
  res.json({
    success: true,
    message: "Successfully request reached",
    data: {
      url: req.url,
    },
  });
});

app.post("/api/posts", async function (req, res) {
  try {
    const postData = req.body;

    const newPost = {
      authorName: postData.authorName || "Student User",
      authorAvatar: postData.authorAvatar || "",
      activity: postData.activity || "Found",
      group: postData.group || "General",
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

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: { _id: result.insertedId, ...newPost },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to create post",
      error: error.message,
    });
  }
});

connectDB()
  .then(function () {
    app.listen(port, function () {
      console.log(`server is running at http://localhost:${port}`);
    });
  })
  .catch(function (err) {
    console.error("Failed to connect to MongoDB:", err);
  });

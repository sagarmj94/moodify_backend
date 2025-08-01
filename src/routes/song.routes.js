const express = require("express");
const multer = require("multer");
const uploadFile = require("../service/storage.service");
const router = express.Router();
const songModel= require("../models/song.model"); // Assuming you have a song model defined

const upload = multer({ storage: multer.memoryStorage() });
//you're sending data as form-data and might be uploading audio files (e.g., .mp3, .wav), multer is the perfect solution.
// Let’s go step by step to set up multer for handling file + form-data
router.post("/songs", upload.single("audio"), async (req, res) => {
  //   console.log(req.body);
  const fileData = await uploadFile(req.file);

const song=await songModel.create({
  title: req.body.title,
  artist: req.body.artist,
  audio: fileData.url,
  mood: req.body.mood
});

  console.log("file showing over here", song);
  res.status(201).json({
    message: "Song created successfully",
    song: song,
  });
});


// get api to fetch all songs
router.get("/songs", async (req, res) => {
 const {mood}= req.query;
 console.log("getting mood",mood)
 const songs  = await songModel.find({
  mood:  { $regex: new RegExp(mood, "i") }
 })
console.log("songs getting", songs);
 res.status(200).json({
  message: "Songs fetched successfully",
  songs
  });

  
})
module.exports = router;

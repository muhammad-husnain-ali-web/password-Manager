const express = require('express')
const dotenv = require('dotenv')
const { MongoClient } = require('mongodb');
const bodyparser = require("body-parser")
const cors = require("cors")
dotenv.config();

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';

const app = express()
const port = 3000
app.use(bodyparser.json())
app.use(cors())
client.connect();

// get all the passwords
app.get('/', async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.find({}).toArray();
  res.json(findResult)
})

// save a password 
app.post('/', async (req, res) => {
  const password = req.body;
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.insertOne(password);
  res.send({success: true, results : findResult})
})

// delete a password 
app.delete('/', async (req, res) => {
  const password = req.body;
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.deleteOne(password)
   res.send({success: true, results : findResult})
})

// update a password 
app.put('/', async (req, res) => {
  // console.log(req.body)
  const { id, ...updatedFields } = req.body;
  console.log(id)
  console.log(updatedFields)


  // if (!id) {
  //   console.log("faild")
  //   return res.status(400).json({ success: false, message: "Missing ID in request body" });
  // }

  // const db = client.db(dbName);
  // const collection = db.collection('passwords');

  // const result = await collection.updateOne(
  //   { id: id }, // match by your custom id field (or use _id if you're using MongoDB's ObjectId)
  //   { $set: updatedFields }
  // );

  // console.log(result)
  res.send({ success: true});
});




app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

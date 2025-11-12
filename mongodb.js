// Import MongoDB client
const { MongoClient } = require('mongodb');

// Database connection URL
const client = new MongoClient('mongodb://localhost:27017');

// Async function
async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    // Select database & collection
    const db = client.db('school');
    const students = db.collection('students');

    // 1️⃣ INSERT MANY 
    const insertResult = await students.insertMany([
      { name: 'ali', age: 50, department: 'Computer Science' },
      { name: 'Amina', age: 22, department: 'IT' },
      { name: 'Khalid', age: 23, department: 'Software Engineering' },
      { name: 'Abdi', age: 21, department: 'Networking' }
    ]);
    console.log(" Students inserted:", insertResult.insertedCount);

    // 2️⃣ READ ALL 
    const allStudents = await students.find().toArray();
    console.log(" All Students:");
    console.table(allStudents);

    // 3️⃣ UPDATE ALL 
    const updateAll = await students.updateMany({}, { $set: { department: "Updated Department" } });
    console.log("🟡 All students updated:", updateAll.modifiedCount);

    // 4️⃣ UPDATE ONE 
    const updateOne = await students.updateOne(
      { name: 'Ramla' },
      { $set: { age: 25, department: 'AI & Data Science' } }
    );
    console.log(" Updated one student:", updateOne.modifiedCount);

    // 5️⃣ DELETE ONE 
    const deleteOne = await students.deleteOne({ name: 'Abdi' });
    console.log(" Deleted one student:", deleteOne.deletedCount);

    // 6️⃣ READ FINAL DATA 
    const finalStudents = await students.find().toArray();
    console.log(" Final Students Data:");
    console.table(finalStudents);

  } catch (err) {
    console.error(" Error:", err);
  } finally {
    await client.close();
    console.log(" Connection closed");
  }
}

// Run the code
run();

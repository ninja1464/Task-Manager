const { MongoClient } = require("mongodb");

// Replace the following with your MongoDB server's IP address and port
const uri = "mongodb://<server-ip-address>:27017";

async function main() {
  const client = new MongoClient(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  try {
    // Connect to the MongoDB server
    await client.connect();

    console.log("Connected successfully to MongoDB server");

    // Specify the database and collection you want to work with
    const database = client.db("mydatabase");
    const collection = database.collection("mycollection");

    // Perform operations on the collection
    const document = await collection.findOne({});
    console.log("First document in the collection:", document);
  } catch (e) {
    console.error(e);
  } finally {
    // Close the connection to the MongoDB server
    await client.close();
  }
}

main().catch(console.error);

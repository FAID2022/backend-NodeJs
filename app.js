const {MongoClient} = require('mongodb');
const express = require('express');
const cors = require('cors');
const app = new express();
const uri = require('./atlas_url');
const products = require('./products_atlas');
const product = require('./single.js');
console.log(uri);
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 30000 });
const categories = [
  "beauty",
  "fragrances",
  "furniture",
  "groceries",
  "home-decoration",
  "kitchen-accessories",
  "laptops",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "mobile-accessories",
  "motorcycle",
  "skin-care",
  "smartphones",
  "sports-accessories",
  "sunglasses",
  "tablets",
  "tops",
  "vehicle",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
  "womens-watches"
];
const Categories = categories.map((category)=>({category}))
const db = "NodeApi"
const coll = "products"
const coll2 = "users"
const accountcoll = client.db(db).collection(coll);
const accountcat = client.db(db).collection("categories");
const accountcat2 = client.db(db).collection(coll2);
const docTofind = {balance: {$gt : 5035243} }
app.use(cors());
app.use(express.json());
const sampleAccount =  
  {
  account_holder : "Linus Trovalds",
  account_id : "MDB12367",
  account_type : "checking",
  balance : 50352434,
  last_updated : new Date()
}
const connectData = async () => {
    try {
      await client.connect();
    //  let result = await accountcat.insertMany(Categories);
    // let result = await accountcoll.insertMany(products);
    //  let result = await accountcoll.countDocuments(docTofind);
   // let result = await accountcoll.find(docTofind).toArray()
    //await result.forEach((doc)=>{console.log(doc)})
    console.log("inserted")
    

    } catch (error) {
      console.error("Connection error:", error);
    }
  };

  
  const main = async () => {
    try {
      await connectData();
    } catch (error) {
      console.error("Main error:", error);
    } finally {
      await client.close();
    }
  };
  app.listen(3000, () => {
    console.log('Server is running on http://localhost:');
  });
  app.get('/products', async (req, res) => {
    try {
      await client.connect();
      res.status(200).json(await accountcoll.find({}).toArray());
    } catch (error) {
      console.error("Main error:", error);
      res.status(500).send("An error occurred while fetching products.");
    } finally {
      await client.close();
    }
  });;

  app.get('/categories', async (req, res) => {


      res.status(200).json(categories);

  });;
  app.post('/addUser', async (req, res) => {
    let user = req.body;
    console.log("User data received:", user); // Log the received user data
    try {
        await client.connect();
        res.status(200).json(await accountcat2.insertOne(user));
    } catch (error) {
        console.error("Main error:", error);
        res.status(500).send("An error occurred while adding the user");
    } finally {
        await client.close();
    }
});
app.post('/getUser', async (req, res) => {
  let email = req.body.email;
  const docTofind1 = {email: email} 
 
// Log the received user data
  try {
      await client.connect();
      res.status(200).json(await accountcat2.findOne(docTofind1));

      console.log("found successefully")
  } catch (error) {
      console.error("Main error:", error);
      res.status(500).send("An error occurred while searching the user");
  } finally {
      await client.close();
  }
});
app.put('/putUser', async (req, res) => {
  let user = req.body;
  const docTofind2 = {email: user.email} 
  console.log(user)
  delete user._id;
// Log the received user data
  try {
      await client.connect();
      res.status(200).json(await accountcat2.replaceOne(docTofind2,user));
      console.log("saved successfully")
  } catch (error) {
      console.error("Main error:", error);
      res.status(500).send("An error occurred while updating the user");
  } finally {
      await client.close();
  }
});


  app.get('/',  (req, res) => {
    res.send()
  });
  
//main();

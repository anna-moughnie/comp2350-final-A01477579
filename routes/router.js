const router = require("express").Router();
const database = include("databaseConnection");
const dbModel = include("databaseAccessLayer");

router.get("/", async (req, res) => {
  console.log("page hit");

  try {
    const result = await dbModel.getAllItems();
    res.render("index", { allItems: result });

    //Output the results of the query to the Heroku Logs
    console.log(result);
  } catch (err) {
    res.render("error", { message: "Error reading from MySQL" });
    console.log("Error reading from mysql");
    console.log(err);
  }
});

router.post("/addItem", async (req, res) => {
  console.log("form submit");
  console.log(req.body);

  try {
    const success = await dbModel.addItem(req.body);
    if (success) {
      res.redirect("/");
    } else {
      res.render("error", { message: "Error writing to MySQL" });
      console.log("Error writing to MySQL");
    }
  } catch (err) {
    res.render("error", { message: "Error writing to MySQL" });
    console.log("Error writing to MySQL");
    console.log(err);
  }
});

router.get("/plusOne", async (req, res) => {
  console.log("plusOne");
  console.log(req.query);
  const item = req.query.id;

  try {
    const success = await dbModel.inc_or_dec_qty(item, 1);
    if (success) {
      res.redirect("/");
    } else {
      res.render("error", { message: "Error writing to MySQL" });
      console.log("Error writing to MySQL");
    }
  } catch (err) {
    res.render("error", { message: "Error writing to MySQL" });
    console.log("Error writing to MySQL");
    console.log(err);
  }
});

router.get("/minusOne", async (req, res) => {
  console.log("minus One");
  console.log(req.query);
  const item = req.query.id;

  try {
    const success = await dbModel.inc_or_dec_qty(item, -1);
    if (success) {
      res.redirect("/");
    } else {
      res.render("error", { message: "Error writing to MySQL" });
      console.log("Error writing to MySQL");
    }
  } catch (err) {
    res.render("error", { message: "Error writing to MySQL" });
    console.log("Error writing to MySQL");
    console.log(err);
  }
});

// router.post("/addUser", async (req, res) => {
//   console.log("form submit");
//   console.log(req.body);

//   try {
//     const success = await dbModel.addUser(req.body);
//     if (success) {
//       res.redirect("/");
//     } else {
//       res.render("error", { message: "Error writing to MySQL" });
//       console.log("Error writing to MySQL");
//     }
//   } catch (err) {
//     res.render("error", { message: "Error writing to MySQL" });
//     console.log("Error writing to MySQL");
//     console.log(err);
//   }
// });

router.get("/deleteItem", async (req, res) => {
  console.log("delete item");
  console.log(req.query);
  let userId = req.query.id;
  if (userId) {
    const success = await dbModel.deleteItem(userId);
    if (success) {
      res.redirect("/");
    } else {
      res.render("error", { message: "Error writing to MySQL" });
      console.log("Error writing to mysql");
      console.log(err);
    }
  }
});

module.exports = router;

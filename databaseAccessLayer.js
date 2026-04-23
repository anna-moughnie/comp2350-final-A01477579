const database = include("/databaseConnection");
// const bcrypt = require("bcrypt");
// const saltRounds = 12;

// async function getAllUsers() {
//   let sqlQuery = `
// 		SELECT * FROM purchase_item;
// 	`;

//   try {
//     const results = await database.query(sqlQuery);
//     console.log(results[0]);
//     return results[0];
//   } catch (err) {
//     console.log("Error selecting from user table");
//     console.log(err);
//     return null;
//   }
// }

// async function addUser(postData) {
//   let hashedPassword = await bcrypt.hash(postData.password, saltRounds);
//   let sqlInsertUser = `
// INSERT INTO purchase_item (first_name, last_name, email, password_hash)
// VALUES (:first_name, :last_name, :email, :hashedPassword);
// `;
//   let params = {
//     first_name: postData.first_name,
//     last_name: postData.last_name,
//     email: postData.email,
//     hashedPassword: hashedPassword,
//   };
//   console.log(sqlInsertUser);
//   try {
//     const results = await database.query(sqlInsertUser, params);
//     let insertedID = results[0].insertId;
//     console.log("🙋Inserted new user with ID:");
//     console.log(insertedID);
//     return true;
//   } catch (err) {
//     console.log(err);
//     return false;
//   }
// }

// async function deleteUser(webUserId) {
//   let sqlDeleteUser = `
// DELETE FROM purchase_item
// WHERE purchase_item_id = :userID
// `;
//   let params = {
//     userID: webUserId,
//   };
//   console.log(sqlDeleteUser);
//   try {
//     await database.query(sqlDeleteUser, params);
//     return true;
//   } catch (err) {
//     console.log(err);
//     return false;
//   }
// }

async function getAllItems() {
  let sqlQuery = `
		SELECT * FROM purchase_item;
	`;

  try {
    const results = await database.query(sqlQuery);
    console.log(results[0]);
    return results[0];
  } catch (err) {
    console.log("Error selecting from table");
    console.log(err);
    return null;
  }
}

async function addItem(postData) {
  let sqlInsertItem = `
INSERT INTO purchase_item (item_name, item_description, cost,quantity)
VALUES (:item_name, :item_description, :cost, :quantity);
`;
  let params = {
    item_name: postData.name,
    item_description: postData.description,
    cost: postData.cost,
    quantity: postData.quantity,
  };
  console.log(sqlInsertItem);
  try {
    const results = await database.query(sqlInsertItem, params);
    let insertedID = results[0].insertId;
    console.log("🙋Inserted new item with ID:");
    console.log(insertedID);
    return true;
  } catch (err) {
    console.log(err);
    return false;
  }
}

async function inc_or_dec_qty(item_id, delta) {
  const query = `
  UPDATE purchase_item
  SET quantity = quantity + :delta
  WHERE purchase_item_id = :item_id
  `;

  let params = {
    delta: delta,
    item_id: item_id,
  };

  try {
    const result = await database.query(query, params);
    return result[0].affectedRows === 1;
  } catch (err) {
    console.log(err);
    return false;
  }
}

async function deleteItem(item_id) {
  let sqlDeleteItem = `
DELETE FROM purchase_item
WHERE purchase_item_id = :item_id
`;
  let params = {
    item_id: item_id,
  };
  console.log(sqlDeleteItem);
  try {
    await database.query(sqlDeleteItem, params);
    return true;
  } catch (err) {
    console.log(err);
    return false;
  }
}

module.exports = { getAllItems, addItem, inc_or_dec_qty, deleteItem };

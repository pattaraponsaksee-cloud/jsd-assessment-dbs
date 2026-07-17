// Task 4 Bonus: Supplier Dependency Check
// The manager has just heard that 'Freshest Farm Produce' may be delayed on their next delivery.
// Before deciding whether to source from an alternative supplier, they need to know exactly
// which ingredients depend on that supplier, so they can assess the impact on the menu.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: In the ingredients collection, supplier references are stored as ObjectIds rather than names.
// Use an aggregation pipeline with $lookup to join the ingredients collection with the suppliers
// collection, then filter where the supplier name is 'Freshest Farm Produce' and return
// only the ingredient names.

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// - Task Interpretation: We need to find all ingredient names that are supplied by 'Freshest Farm Produce'.
// - Data and Collections: We need the `ingredients` collection (to get ingredient names and supplier IDs) and the `suppliers` collection (to map supplier IDs to names).
// - MongoDB Concepts: Use an aggregation pipeline starting with `$lookup` to perform a join between `ingredients` and `suppliers`. Then, use `$match` to filter by the supplier name, and `$project` to display only the ingredient names while excluding the `_id`.

db.ingredients.aggregate([
  {
    $lookup: {
      from: "suppliers",
      localField: "supplier_id",
      foreignField: "_id",
      as: "supplier_info"
    }
  },
  {
    $match: {
      "supplier_info.name": "Freshest Farm Produce"
    }
  },
  {
    $project: {
      _id: 0,
      name: 1
    }
  }
]);

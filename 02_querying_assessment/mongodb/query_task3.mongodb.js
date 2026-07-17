// Task 3: Stock Replenishment Check
// Before placing the weekly supply order, the manager wants to avoid over-ordering ingredients
// that are already well-stocked. They need a list of every ingredient with a stock level
// of 100 or more so those can be deprioritised in this week's order.
//
// Hint: Write a query to find all ingredients in the ingredients collection that have a stock_level of 100.00 or more.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task3_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// - Task Interpretation: We need to identify ingredients that are well-stocked to deprioritize them in the upcoming supply order. Specifically, we are looking for ingredients with a stock level of 100 or more.
// - Data and Collections: The data is located in the `ingredients` collection.
// - MongoDB Concepts: Use `db.collection.find()` to query the documents. Apply the Comparison Operator `$gte` (Greater Than or Equal) to filter the `stock_level` field for values >= 100.
db.ingredients.find({ stock_level: { $gte: 100 } });

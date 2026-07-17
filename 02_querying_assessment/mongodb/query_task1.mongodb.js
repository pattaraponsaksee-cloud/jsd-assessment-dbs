use('jsd-assessment-dbs');

// Task 1: Budget Meal Deal
// The owner wants to introduce a budget-friendly meal deal promotion and needs to identify
// which menu items could be included. To qualify, an item must be priced under $10.00,
// so they can offer good value without cutting too deep into margins.
//
// Hint: Write a query to find all menu items in the menu_items collection that have a price less than 10.00.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task1_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// - Task Interpretation: We need to find all menu items that can be included in a budget-friendly meal deal, meaning their price must be less than $10.00.
// - Data and Collections: We need to retrieve data from the `menu_items` collection.
// - MongoDB Concepts: Use the `db.collection.find()` method to retrieve documents matching the condition. We will use the Comparison Operator `$lt` (Less Than) to filter documents where the `price` field is strictly less than 10.00.
db.menu_items.find({ price: { $lt: 10.00 } });
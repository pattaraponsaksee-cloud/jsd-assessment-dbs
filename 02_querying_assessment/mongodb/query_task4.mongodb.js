// Task 4: Total Revenue Summary
// At the end of the trading period, the owner wants a single figure that shows how much revenue
// the truck has generated across all recorded orders. This number will be used in their
// financial summary report, so the result should be returned as a single value named total_revenue.
//
// Hint: Write an aggregation query on the orders collection to calculate the total revenue from all orders combined.
// The result should be a single document with a field named total_revenue.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task4_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// - Task Interpretation: We need to calculate the total revenue generated from all recorded orders to include in a financial summary report. The result must be a single value named `total_revenue`.
// - Data and Collections: We will use the `orders` collection which contains the `total_price` for each order.
// - MongoDB Concepts: Use `db.collection.aggregate()` for data processing. Start with the `$group` stage, setting `_id: null` to group all documents together, and use the `$sum` accumulator on `$total_price` to calculate the total. Then, use `$project` to output only the `total_revenue` field and hide `_id`.
db.orders.aggregate([
  {
    $group: {
      _id: null,
      total_revenue: { $sum: "$total_price" }
    }
  },
  {
    $project: {
      _id: 0,
      total_revenue: 1
    }
  }
]);

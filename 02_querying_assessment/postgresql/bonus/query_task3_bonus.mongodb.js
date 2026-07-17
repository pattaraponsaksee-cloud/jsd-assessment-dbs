// Task 3 Bonus: Staff Performance Review
// At the end of the month, the owner wants to reward the hardest-working cashiers.
// To decide fairly, they want to see how many orders each staff member has processed,
// with the busiest staff member appearing at the top of the list.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write an aggregation query on the orders collection to count the number of orders
// per staff member. Each order embeds the staff member's first and last name directly.
// The result should show each staff member's full name and their total order count,
// ordered by the count in descending order.

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// - Task Interpretation: I need to count how many orders each staff member processed and rank them from highest to lowest count.
// - Data and Collections: I am using the `orders` collection.
// - MongoDB Concepts: I will use the `aggregate` pipeline. First, I'll use `$group` to group documents by the staff member's name and calculate the `$sum` of orders. Finally, I will use `$sort` to order the results by the total count in descending order (`-1`).

db.orders.aggregate([
  {
    $group: {
      _id: { firstName: "$staff.firstName", lastName: "$staff.lastName" },
      totalOrders: { $sum: 1 }
    }
  },
  {
    $sort: { totalOrders: -1 }
  }
]);

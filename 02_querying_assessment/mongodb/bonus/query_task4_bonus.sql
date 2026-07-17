-- Task 4 Bonus: Total Revenue Summary
-- At the end of the trading period, the owner wants a single figure that shows how much revenue
-- the truck has generated across all recorded orders. This number will be used in their
-- financial summary report, so the result should be returned as a single value named total_revenue.
--
-- The dataset is identical in PostgreSQL — the same business insight can be retrieved.
--
-- Hint: Write a query that uses an aggregate function on the Orders table
-- to sum the total_price across all orders, returning the result as total_revenue.

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- - Task Interpretation: We need to calculate the total revenue generated from all recorded orders to include in a financial summary report. The result must be a single value named `total_revenue`.
-- - Data and Tables: We will use the `Orders` table which contains the `total_price` for each order.
-- - SQL Concepts: Use the `SUM()` aggregate function on the `total_price` column. Use the `AS` keyword to alias the resulting column as `total_revenue`.

SELECT SUM(total_price) AS total_revenue FROM Orders;

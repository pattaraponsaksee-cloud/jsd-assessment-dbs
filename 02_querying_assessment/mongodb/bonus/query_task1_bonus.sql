-- Task 1 Bonus: Budget Meal Deal
-- The owner wants to introduce a budget-friendly meal deal promotion and needs to identify
-- which menu items could be included. To qualify, an item must be priced under $10.00,
-- so they can offer good value without cutting too deep into margins.
--
-- The dataset is identical in PostgreSQL — the same business insight can be retrieved.
--
-- Hint: Write a query to find the name and price of all rows in the MenuItems table
-- where the price is less than 10.

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- - Task Interpretation: We need to find all menu items that can be included in a budget-friendly meal deal, meaning their price must be less than $10.00.
-- - Data and Tables: We need to retrieve data from the `MenuItems` table.
-- - SQL Concepts: Use a `SELECT` statement to get the item names and prices. Use a `WHERE` clause with the `<` operator to filter for `price < 10.00`.

SELECT item_name, price 
FROM MenuItems 
WHERE price < 10.00;

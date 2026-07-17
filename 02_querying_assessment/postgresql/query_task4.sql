-- Task 4: Supplier Dependency Check
-- The manager has just heard that 'Freshest Farm Produce' may be delayed on their next delivery.
-- Before deciding whether to source from an alternative supplier, they need to know exactly
-- which ingredients depend on that supplier, so they can assess the impact on the menu.
--
-- Hint: Write a query to find the names of all ingredients supplied by 'Freshest Farm Produce'.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task4_bonus.mongodb.js

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- - Task Interpretation: We need to find the names of ingredients that are provided by the supplier named 'Freshest Farm Produce'.
-- - Data and Tables: We need the `Ingredients` table for ingredient names and the `Suppliers` table to filter by the supplier's name. They are related by `supplier_id`.
-- - SQL Concepts: Use an `INNER JOIN` to connect `Ingredients` and `Suppliers` on `supplier_id`. Use a `WHERE` clause to filter for `Suppliers.name = 'Freshest Farm Produce'`. Select the `Ingredients.name` column.

SELECT Ingredients.name
FROM Ingredients
JOIN Suppliers ON Ingredients.supplier_id = Suppliers.supplier_id
WHERE Suppliers.name = 'Freshest Farm Produce';
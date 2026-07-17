-- Task 2 Bonus: Shift Activity Report
-- Jane Doe has an upcoming performance review and the manager wants to look at her order history
-- ahead of the meeting. They only need to see when each order was placed and what it was worth —
-- no other details are required for this particular review.
--
-- The dataset is identical in PostgreSQL — the same business insight can be retrieved.
--
-- Hint: Write a query to find the order_date and total_price from the Orders table
-- for all orders handled by Jane Doe. You will need to join with the Staff table
-- to filter by the staff member's name.

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- - Task Interpretation: We need to find the order history for the staff member named "Jane Doe". The manager only wants to see the order date and total price.
-- - Data and Tables: The data is in the `Orders` table, but we need to filter by staff name which is in the `Staff` table.
-- - SQL Concepts: Use `JOIN` to connect `Orders` and `Staff`. Use a `WHERE` clause to filter `first_name = 'Jane'` and `last_name = 'Doe'`. `SELECT` only the `order_date` and `total_price`.

SELECT order_date, total_price 
FROM Orders 
JOIN Staff ON Orders.staff_id = Staff.staff_id 
WHERE Staff.first_name = 'Jane' AND Staff.last_name = 'Doe';

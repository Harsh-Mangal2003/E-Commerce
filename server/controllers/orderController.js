import db from "../config/db.js";

export const checkout = (req, res) => {
  const { customerName, customerEmail, userId = "default_user" } = req.body;

  if (!customerName || !customerEmail)
    return res.status(400).json({ error: "Missing customer details" });

  db.all(
    `
    SELECT c.id, c.product_id, c.quantity, p.name, p.price, p.image
    FROM cart c
    JOIN products p ON c.product_id = p.id
    WHERE c.user_id = ?
    `,
    [userId],
    (err, cartItems) => {
      if (!cartItems.length) return res.status(400).json({ error: "Cart empty" });

      const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const timestamp = new Date().toISOString();

      db.run(
        `
      INSERT INTO orders (order_id, customer_name, customer_email, total, timestamp)
      VALUES (?, ?, ?, ?, ?)
      `,
        [orderId, customerName, customerEmail, total, timestamp],
        () => {
          const stmt = db.prepare(
            `
          INSERT INTO order_items (order_id, product_id, quantity, price)
          VALUES (?, ?, ?, ?)
        `
          );

          cartItems.forEach(item =>
            stmt.run(orderId, item.product_id, item.quantity, item.price)
          );

          stmt.finalize();

          db.run("DELETE FROM cart WHERE user_id = ?", [userId]);

          res.json({
            orderId,
            customerName,
            customerEmail,
            items: cartItems,
            total,
            timestamp
          });
        }
      );
    }
  );
};

export const getOrders = (req, res) => {
  db.all(
    `
    SELECT o.*, GROUP_CONCAT(oi.product_id || ':' || oi.quantity || ':' || oi.price) AS items
    FROM orders o
    LEFT JOIN order_items oi ON o.order_id = oi.order_id
    GROUP BY o.order_id
    ORDER BY o.timestamp DESC
    `,
    [],
    (err, rows) => res.json(rows)
  );
};

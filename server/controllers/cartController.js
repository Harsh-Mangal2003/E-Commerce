import db from "../config/db.js";

const getCartData = (userId, res) => {
  db.all(
    `
    SELECT c.id, c.product_id, c.quantity, p.name, p.price, p.image, p.category
    FROM cart c
    JOIN products p ON c.product_id = p.id
    WHERE c.user_id = ?
    `,
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });

      const total = rows.reduce((sum, item) => sum + item.price * item.quantity, 0);

      res.json({ items: rows, total });
    }
  );
};

export const getCart = (req, res) => {
  const userId = req.query.userId || "default_user";
  getCartData(userId, res);
};

export const addToCart = (req, res) => {
  const { productId, quantity = 1, userId = "default_user" } = req.body;

  if (!productId) return res.status(400).json({ error: "Product ID missing" });

  db.get("SELECT * FROM products WHERE id = ?", [productId], (err, product) => {
    if (!product) return res.status(404).json({ error: "Product not found" });

    db.get(
      "SELECT * FROM cart WHERE product_id = ? AND user_id = ?",
      [productId, userId],
      (err, existing) => {
        if (existing) {
          db.run(
            "UPDATE cart SET quantity = quantity + ? WHERE id = ?",
            [quantity, existing.id],
            () => getCartData(userId, res)
          );
        } else {
          db.run(
            "INSERT INTO cart (product_id, quantity, user_id) VALUES (?, ?, ?)",
            [productId, quantity, userId],
            () => getCartData(userId, res)
          );
        }
      }
    );
  });
};

export const updateCart = (req, res) => {
  const { quantity, userId = "default_user" } = req.body;

  if (quantity === 0) {
    db.run(
      "DELETE FROM cart WHERE id = ? AND user_id = ?",
      [req.params.id, userId],
      () => getCartData(userId, res)
    );
  } else {
    db.run(
      "UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?",
      [quantity, req.params.id, userId],
      () => getCartData(userId, res)
    );
  }
};

export const deleteCartItem = (req, res) => {
  const userId = req.query.userId || "default_user";

  db.run(
    "DELETE FROM cart WHERE id = ? AND user_id = ?",
    [req.params.id, userId],
    () => getCartData(userId, res)
  );
};

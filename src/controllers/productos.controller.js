import { pool } from "../config/db.js";

/* =========================
   OBTENER PRODUCTOS
========================= */
export const getProductos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM productos");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Error al obtener productos",
      error: error.message,
    });
  }
};

/* =========================
   CREAR PRODUCTO CON IMAGEN
========================= */
export const createProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, categoria, stock } = req.body;

    const imagen = req.file ? `/uploads/${req.file.filename}` : "";

    const [result] = await pool.query(
      `INSERT INTO productos
      (Nombre, Descripcion, Precio, Categoria, Stock, Imagen, Disponible)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nombre, descripcion, precio, categoria, stock, imagen, 1]
    );

    res.status(201).json({
      mensaje: "Producto creado",
      id: result.insertId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Error al crear producto",
      error: error.message,
    });
  }
};

/* =========================
   ACTUALIZAR PRODUCTO CON IMAGEN
========================= */
export const updateProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, categoria, stock, disponible } = req.body;

    let imagen = null;

    if (req.file) {
      imagen = `/uploads/${req.file.filename}`;
    }

    if (imagen) {
      await pool.query(
        `UPDATE productos
        SET Nombre = ?, Descripcion = ?, Precio = ?, Categoria = ?, Stock = ?, Imagen = ?, Disponible = ?
        WHERE Id = ?`,
        [nombre, descripcion, precio, categoria, stock, imagen, disponible ?? 1, id]
      );
    } else {
      await pool.query(
        `UPDATE productos
        SET Nombre = ?, Descripcion = ?, Precio = ?, Categoria = ?, Stock = ?, Disponible = ?
        WHERE Id = ?`,
        [nombre, descripcion, precio, categoria, stock, disponible ?? 1, id]
      );
    }

    res.json({
      mensaje: "Producto actualizado",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Error al actualizar",
      error: error.message,
    });
  }
};

/* =========================
   ELIMINAR PRODUCTO
========================= */
export const deleteProducto = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM detalle_venta WHERE Producto_id = ?", [id]);
    await pool.query("DELETE FROM productos WHERE Id = ?", [id]);

    res.json({
      mensaje: "Producto eliminado",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Error al eliminar",
      error: error.message,
    });
  }
};
import { Router } from "express";
import upload from "../middlewares/upload.js";

import {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto,
} from "../controllers/productos.controller.js";

const router = Router();

router.get("/", getProductos);

router.post(
  "/",
  upload.single("imagen"),
  createProducto
);

router.put(
  "/:id",
  upload.single("imagen"),
  updateProducto
);

router.delete("/:id", deleteProducto);

export default router;
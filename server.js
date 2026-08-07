
const express = require("express");
const path = require("path");
const conexion = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

/* =========================================
   MIDDLEWARE
========================================= */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Permite acceder a HTML, CSS, JavaScript e imágenes.
app.use(express.static(__dirname));

/* =========================================
   RUTAS DE PÁGINAS
========================================= */

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "Inicio.html"));
});

app.get("/catalogo", (req, res) => {
    res.sendFile(path.join(__dirname, "Catalogo.html"));
});

app.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "Admin.html"));
});

/* =========================================
   API DEL CATÁLOGO
   Solo devuelve productos activos
========================================= */

app.get("/api/productos", (req, res) => {
    const sql = `
        SELECT
            id,
            nombre,
            descripcion,
            imagen
        FROM productos
        WHERE activo = 1
        ORDER BY id DESC
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            console.error("Error al consultar productos:", error);

            return res.status(500).json({
                mensaje: "No fue posible obtener los productos."
            });
        }

        res.json(resultados);
    });
});

/* =========================================
   API DEL ADMINISTRADOR
   Devuelve activos e inactivos
========================================= */

app.get("/api/admin/productos", (req, res) => {
    const sql = `
        SELECT
            id,
            nombre,
            descripcion,
            imagen,
            activo
        FROM productos
        ORDER BY id DESC
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            console.error(
                "Error al consultar productos del administrador:",
                error
            );

            return res.status(500).json({
                mensaje: "No fue posible obtener los productos."
            });
        }

        res.json(resultados);
    });
});

/* =========================================
   CREAR PRODUCTO
========================================= */

app.post("/api/admin/productos", (req, res) => {
    const { nombre, descripcion, imagen, activo } = req.body;

    if (!nombre?.trim() || !imagen?.trim()) {
        return res.status(400).json({
            mensaje: "El nombre y la imagen son obligatorios."
        });
    }

    const sql = `
        INSERT INTO productos
            (nombre, descripcion, imagen, activo)
        VALUES
            (?, ?, ?, ?)
    `;

    const valores = [
        nombre.trim(),
        descripcion?.trim() || "",
        imagen.trim(),
        activo ? 1 : 0
    ];

    conexion.query(sql, valores, (error, resultado) => {
        if (error) {
            console.error("Error al crear producto:", error);

            return res.status(500).json({
                mensaje: "No fue posible guardar el producto."
            });
        }

        res.status(201).json({
            mensaje: "Producto guardado correctamente.",
            id: resultado.insertId
        });
    });
});

/* =========================================
   EDITAR PRODUCTO
========================================= */

app.put("/api/admin/productos/:id", (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, imagen, activo } = req.body;

    if (!nombre?.trim() || !imagen?.trim()) {
        return res.status(400).json({
            mensaje: "El nombre y la imagen son obligatorios."
        });
    }

    const sql = `
        UPDATE productos
        SET
            nombre = ?,
            descripcion = ?,
            imagen = ?,
            activo = ?
        WHERE id = ?
    `;

    const valores = [
        nombre.trim(),
        descripcion?.trim() || "",
        imagen.trim(),
        activo ? 1 : 0,
        id
    ];

    conexion.query(sql, valores, (error, resultado) => {
        if (error) {
            console.error("Error al editar producto:", error);

            return res.status(500).json({
                mensaje: "No fue posible actualizar el producto."
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Producto no encontrado."
            });
        }

        res.json({
            mensaje: "Producto actualizado correctamente."
        });
    });
});

/* =========================================
   ELIMINAR PRODUCTO
========================================= */

app.delete("/api/admin/productos/:id", (req, res) => {
    const { id } = req.params;

    const sql = `
        DELETE FROM productos
        WHERE id = ?
    `;

    conexion.query(sql, [id], (error, resultado) => {
        if (error) {
            console.error("Error al eliminar producto:", error);

            return res.status(500).json({
                mensaje: "No fue posible eliminar el producto."
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Producto no encontrado."
            });
        }

        res.json({
            mensaje: "Producto eliminado correctamente."
        });
    });
});

/* =========================================
   MOSTRAR U OCULTAR PRODUCTO
========================================= */

app.patch("/api/admin/productos/:id/estado", (req, res) => {
    const { id } = req.params;
    const { activo } = req.body;

    if (typeof activo !== "boolean") {
        return res.status(400).json({
            mensaje: "El estado del producto no es válido."
        });
    }

    const sql = `
        UPDATE productos
        SET activo = ?
        WHERE id = ?
    `;

    conexion.query(
        sql,
        [activo ? 1 : 0, id],
        (error, resultado) => {
            if (error) {
                console.error(
                    "Error al cambiar el estado:",
                    error
                );

                return res.status(500).json({
                    mensaje:
                        "No fue posible cambiar el estado del producto."
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Producto no encontrado."
                });
            }

            res.json({
                mensaje: activo
                    ? "Producto visible en el catálogo."
                    : "Producto ocultado del catálogo."
            });
        }
    );
});



/* =========================================
   RUTA 404 PARA API
========================================= */

app.use("/api", (req, res) => {
    res.status(404).json({
        mensaje: "Ruta de API no encontrada."
    });
});

/* =========================================
   INICIAR SERVIDOR
========================================= */

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor activo en el puerto ${PORT}`);
});
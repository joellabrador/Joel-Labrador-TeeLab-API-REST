# TeeLab API REST - Joel Labrador

Esta es una API construida con Node.js y Express para gestionar el catálogo y los pedidos de una tienda de camisetas.


## Cómo arrancar el proyecto

Sigue estos pasos para instalar y levantar el servidor en tu ordenador:

**1. Instalar las dependencias**

Abre la terminal en la carpeta del proyecto y ejecuta:

`npm install`

**2. Iniciar el servidor**

Para arrancar en modo desarrollo ejecuta:

`npm run dev`

El servidor estará escuchando en http://localhost:3000


## Cómo ejecutar los Tests (Punto Extra)

El proyecto incluye tests automatizados con Jest y Supertest.

Para lanzarlos, detén el servidor (Ctrl + C) y ejecuta:

`npm run test`

---

## Lista de Endpoints

### Catálogo de Camisetas

**1. Listar Camisetas**

* URL: GET /api/camisetas

* Descripción: Devuelve un array con todas las camisetas.

* Filtros permitidos: talla, color, tag, q (búsqueda), sort.

**2. Detalle de una Camiseta**

* URL: GET /api/camisetas/:id

* Descripción: Devuelve los datos de una camiseta concreta.


### Comandas (Pedidos)

**1. Crear una Comanda**

* URL: POST /api/comandas

* Descripción: Recibe los datos del cliente y los artículos, comprueba que todo sea correcto y genera el ticket.

**2. Listar todas las Comandas**

* URL: GET /api/comandas

* Descripción: Devuelve un array con todas las comandas guardadas.

**3. Detalle de una Comanda**

* URL: GET /api/comandas/:id

* Descripción: Devuelve el ticket de una comanda buscando por su ID.

---

Tecnologías utilizadas: Node.js, Express, CORS, Nodemon, Jest, Supertest.
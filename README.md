# Mercado Raíces del Huila

Catálogo de productores basado en Tienda SENA v2. El frontend React se sirve con Nginx, la API Express registra los productos en MySQL y Adminer permite consultar la base de datos desde el navegador.

## Requisitos

- Docker con contenedores Linux y Docker Compose.
- Puertos locales 8080, 3000 y 8081 disponibles.

## Cómo desplegar

1. Clona este repositorio y entra en su carpeta raíz.
2. Copia `.env.example` a `.env`. En PowerShell usa `Copy-Item .env.example .env`. En Linux o macOS usa `cp .env.example .env`.
3. Reemplaza el valor de `DB_PASSWORD` por una contraseña local. Mantén `DB_HOST=db`.
4. Ejecuta `docker compose up -d --build`.
5. Abre [la tienda](http://localhost:8080) y verifica los servicios con `docker compose ps`.

## Servicios y puertos

| Servicio | Imagen | Dirección publicada |
| --- | --- | --- |
| Frontend React y Nginx | `andrespabon08/web-tienda:3.0` | [localhost:8080](http://localhost:8080) |
| API Express | `andrespabon08/api-tienda:3.0` | [localhost:3000/api/health](http://localhost:3000/api/health) |
| MySQL | `mysql:8.4` | Puerto 3306 en la red interna de Compose |
| Adminer | `adminer:6.3.1-standalone` | [localhost:8081](http://localhost:8081) |

Los puertos publicados escuchan en la interfaz local. Nginx entrega el frontend y reenvía las peticiones `/api/` al backend por la red de Compose. El backend y Adminer esperan a que MySQL responda por TCP. El frontend espera a que la API esté lista.

En Adminer selecciona MySQL, usa el servidor `db` y toma el usuario, la contraseña y la base de datos de tu `.env`. La configuración de la base se aplica cuando se inicializa el volumen por primera vez.

## Verificar persistencia

Registra un producto en la tienda. Ejecuta `docker compose down` y luego `docker compose up -d`. Al recargar la página, el producto debe seguir en el catálogo. El volumen `tienda-sena-final_datos` conserva la tabla `productos`.

## Imágenes en Docker Hub

- [Frontend 3.0](https://hub.docker.com/r/andrespabon08/web-tienda/tags?name=3.0)
- [API 3.0](https://hub.docker.com/r/andrespabon08/api-tienda/tags?name=3.0)

## Autor

Andrés Felipe Pabón Ardila, ficha 3663942. SENA Regional Huila, CIES.

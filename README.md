# Portfolio de Juan Pablo Toledo

Portfolio personal de Juan Pablo Toledo, estudiante de Ingeniería en Computación interesado en la ingeniería de datos, la analítica y la construcción de soluciones digitales.

## Sitio publicado

Puedes visitar el portfolio en [jotapeeeeeeee.github.io/portfolio](https://jotapeeeeeeee.github.io/portfolio/).

## Sobre el proyecto

Este sitio reúne mi formación, experiencia, proyectos, certificaciones y habilidades técnicas. El contenido principal se encuentra en [`src/portfolio.js`](src/portfolio.js), mientras que los estilos, animaciones e imágenes se organizan dentro de `src/`.

Entre las tecnologías y herramientas presentadas se encuentran:

- Python, SQL, Java y JavaScript
- Pandas, PySpark y Databricks
- AWS, Power BI y Tableau
- React, Sass y Git

## Ejecutar localmente

Requisitos: Node.js y npm.

```bash
git clone https://github.com/jotapeeeeeeee/portfolio.git
cd portfolio
npm install
npm start
```

La aplicación estará disponible en `http://localhost:3000`.

## Configuración opcional

Para cargar información desde GitHub, crea un archivo `.env` en la raíz del proyecto a partir de `env.example`:

```env
REACT_APP_GITHUB_TOKEN="TU_TOKEN_DE_GITHUB"
GITHUB_USERNAME="jotapeeeeeeee"
USE_GITHUB_DATA="true"
```

El archivo `.env` está excluido de Git para no publicar credenciales. Nunca incluyas tokens directamente en el código.

## Construcción y despliegue

Para generar la versión de producción:

```bash
npm run build
```

El despliegue en GitHub Pages se realiza mediante GitHub Actions al actualizar la rama `master`. La configuración se encuentra en [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Créditos y licencia

Este proyecto parte de la estructura base de [developerFolio](https://github.com/saadpasta/developerFolio), que fue modificada para crear este portfolio personal. Se conserva la licencia GNU GPL v3 incluida en [`LICENSE`](LICENSE).

El contenido personal, los textos, las imágenes propias y las modificaciones realizadas en este repositorio corresponden a Juan Pablo Toledo.

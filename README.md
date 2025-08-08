# Pokédex Angular App

Aplicación web para buscar información de Pokémon usando la PokeAPI.

**Prueba técnica realizada por: Martin Peña Anzaldo**

## Descripción

Esta aplicación permite a los usuarios buscar información detallada de Pokémon ingresando su nombre o número. Utiliza la PokeAPI para obtener datos en tiempo real y presenta la información de manera organizada y visualmente atractiva.

## Características

- **Búsqueda de Pokémon**: Busca por nombre o número
- **Información detallada**: Muestra estadísticas, tipos, habilidades y movimientos
- **Búsquedas recientes**: Historial de búsquedas previas
- **Cache local**: Almacenamiento local para mejorar el rendimiento
- **Diseño responsivo**: Optimizado para diferentes dispositivos
- **Validación de entrada**: Validación del lado del cliente
- **Manejo de errores**: Mensajes informativos para errores

## Tecnologías utilizadas

- **Angular 14**: Framework principal
- **TypeScript**: Lenguaje de programación
- **Tailwind CSS**: Framework de estilos
- **PokeAPI**: API para datos de Pokémon
- **RxJS**: Programación reactiva
- **Reactive Forms**: Manejo de formularios

## Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd prueba-tecnica-angular
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta la aplicación:
```bash
ng serve
```

4. Abre tu navegador en `http://localhost:4200`

## Uso

1. Ingresa el nombre o número del Pokémon en el campo de búsqueda
2. Haz clic en "Buscar" o presiona Enter
3. Visualiza la información detallada del Pokémon
4. Usa las búsquedas recientes para acceder rápidamente a Pokémon buscados anteriormente

## Estructura del proyecto

```
src/
├── app/
│   ├── components/
│   │   └── pokemon-search/
│   │       ├── pokemon-search.component.ts
│   │       ├── pokemon-search.component.html
│   │       └── pokemon-search.component.css
│   ├── models/
│   │   └── pokemon.model.ts
│   ├── services/
│   │   └── pokemon.service.ts
│   └── app.module.ts
├── assets/
└── styles.css
```

## Funcionalidades principales

### Búsqueda de Pokémon
- Validación de entrada (1-50 caracteres)
- Búsqueda por nombre o número
- Indicador de carga durante la búsqueda

### Información mostrada
- Nombre y número del Pokémon
- Imagen oficial
- Tipos con colores distintivos
- Estadísticas base con barras de progreso
- Altura, peso y experiencia base
- Habilidades (normales y ocultas)
- Lista de movimientos (primeros 12)

### Características adicionales
- Cache local con expiración (1 hora)
- Historial de búsquedas recientes
- Limpieza de cache
- Manejo de errores de red y API
- Diseño responsivo

## Seguridad

- Validación de entrada del lado del cliente
- Escape de HTML para prevenir XSS
- Sanitización de datos de la API

## Despliegue

### GitHub Pages
```bash
npm run deploy
```

### Netlify
1. Conecta tu repositorio a Netlify
2. Configura el comando de build: `npm run build:prod`
3. Directorio de publicación: `dist/prueba-tecnica-angular`

### Vercel
1. Conecta tu repositorio a Vercel
2. La configuración se detecta automáticamente

## Scripts disponibles

- `ng serve`: Servidor de desarrollo
- `ng build`: Construcción para producción
- `ng test`: Ejecutar pruebas
- `npm run deploy`: Desplegar en GitHub Pages

## Autor

Martin Peña Anzaldo

## Licencia

MIT

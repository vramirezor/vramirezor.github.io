/**
 * Los proyectos, en el orden de los puestos.
 * Para agregar uno: copia un bloque, cambia los textos en `es` y `en`
 * y guarda su dibujo en assets/vehicles/<vehicle>.svg.
 * `singleLight` es para vehículos con una sola luz, como la moto.
 */
export const projects = [
  {
    id: 'yourtruck',
    vehicle: 'truck',
    name: { es: 'YourTruck', en: 'YourTruck' },
    text: {
      es: 'Plataforma de transporte de carga pesada. API REST por capas, pagos con Mercado Pago, rutas con Google Directions y respaldo en OSRM, acceso con JWT y doble factor, y un panel con estadísticas de envíos e ingresos.',
      en: 'Heavy freight platform. Layered REST API, Mercado Pago payments, Google Directions routes with OSRM as a fallback, JWT and two-factor sign-in, and a dashboard with shipping and revenue statistics.',
    },
    stack: {
      es: 'Python, Django REST, MongoDB Atlas, JavaScript, Playwright',
      en: 'Python, Django REST, MongoDB Atlas, JavaScript, Playwright',
    },
  },
  {
    id: 'adopcion',
    vehicle: 'pets',
    name: { es: 'Adopción de mascotas', en: 'Pet adoption' },
    text: {
      es: 'Tres microservicios con patrón CQRS. Se escribe en MongoDB, se lee en PostgreSQL y cada adopción publica un evento en RabbitMQ que sincroniza los dos lados.',
      en: 'Three microservices using CQRS. Writes go to MongoDB, reads come from PostgreSQL, and every adoption publishes a RabbitMQ event that keeps both sides in sync.',
    },
    stack: {
      es: 'Java 17, Spring Boot, RabbitMQ, PostgreSQL, MongoDB, JavaFX',
      en: 'Java 17, Spring Boot, RabbitMQ, PostgreSQL, MongoDB, JavaFX',
    },
  },
  {
    id: 'rag',
    vehicle: 'rag',
    name: { es: 'Asistente RAG', en: 'RAG assistant' },
    text: {
      es: 'Responde en lenguaje natural preguntas sobre el parqueadero de la Universidad Central. Recolecté, depuré e indexé los datos, y el asistente responde solo con base en ellos.',
      en: 'Answers plain-language questions about the car park at Universidad Central. I collected, cleaned and indexed the data, and the assistant answers only from it.',
    },
    stack: {
      es: 'Python, embeddings, base vectorial, LLM',
      en: 'Python, embeddings, vector database, LLM',
    },
  },
  {
    id: 'publicacion',
    vehicle: 'video',
    singleLight: true,
    name: { es: 'Publicación automática', en: 'Automated publishing' },
    text: {
      es: 'Automatización que sube videos a YouTube y publica contenido sin repetir el proceso a mano.',
      en: 'Automation that uploads videos to YouTube and publishes content without repeating the process by hand.',
    },
    stack: { es: 'Automatización de procesos', en: 'Process automation' },
  },
  {
    id: 'bigquery',
    vehicle: 'bq',
    name: { es: 'Datos en BigQuery', en: 'Data in BigQuery' },
    text: {
      es: 'Consultas y análisis de grandes volúmenes de datos en Google BigQuery.',
      en: 'Queries and analysis of large data sets in Google BigQuery.',
    },
    stack: { es: 'SQL, Google BigQuery', en: 'SQL, Google BigQuery' },
  },
  {
    id: 'nube',
    vehicle: 'cloud',
    name: { es: 'Nube y seguridad', en: 'Cloud and security' },
    text: {
      es: 'Máquinas virtuales en Google Cloud para desplegar y probar aplicaciones con Nginx, y análisis de paquetes de red con Kali Linux.',
      en: 'Google Cloud virtual machines to deploy and test apps with Nginx, and network packet analysis with Kali Linux.',
    },
    stack: { es: 'Google Cloud, Nginx, Linux, Kali Linux', en: 'Google Cloud, Nginx, Linux, Kali Linux' },
  },
];

ThiagoTech - Backend
====================

Instrucciones rápidas:

1. Copiar .env y llenar variables (DB y Cloudinary).
2. Instalar dependencias:
   npm install
3. Ejecutar en modo desarrollo:
   npm run dev

Usuario admin por defecto (si no existe):
usuario: admin
contraseña: admin123

API endpoints:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/news
- GET /api/news/:id
- POST /api/news (auth + multipart/form-data 'image')
- PUT /api/news/:id (auth + multipart/form-data 'image')
- DELETE /api/news/:id (auth)

 ¿Qué es BadRequestException?
 Es un error que envía NestJS cuando algo está mal en la petición
BadRequestException = error cuando los datos están mal
NotFoundException = error cuando no existe algo
Inicializacion para  el proyecto 
en la terminal escribimos los siguientes 

 Entrar al proyecto
git clone
cd proyecto
npm install
npm run start:dev
SI HAY DOCKER
docker compose up

 Instalar base de datos (TypeORM + Postgres)
npm install @nestjs/typeorm typeorm pg
Crear módulo, service y controller
Para cliente:
nest g module clients
nest g service clients
nest g controller clients

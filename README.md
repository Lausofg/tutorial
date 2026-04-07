[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/LguML0L3)
# Backend games

Comandos de interés en Nest:

- Crear nuevo módulo: `nest g module <nombre-del-modulo>`
    - Ejemplo: `nest g module auth`
    - Ejemplo: `nest g module auth/user`

- Crear nuevo service: `nest g service <nombre-del-service>`
    - Ejemplo: `nest g service auth/services/user`
    - Ejemplo: `nest g service auth/services/role`
    - Ejemplo: `nest g service auth/services/auth`
    - Ejemplo: `nest g service auth/services/auth --no-spec` (para no generar el archivo de pruebas)
    - Ejemplo: `nest g service auth/services/*`

- Crear nuevo controller: `nest g controller <nombre-del-controller>`
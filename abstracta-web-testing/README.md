# PetStore API Testing

Esta carpeta contiene las pruebas automatizadas para la API de PetStore utilizando Cypress y Cucumber.

## Estructura de Carpetas

```
cypress/e2e/web/api/
├── features/           # Archivos de características (Gherkin)
├── pages/             # Page Objects para operaciones de API
├── steps/             # Definiciones de pasos (Step Definitions)
└── README.md          # Este archivo
```

## Archivos Principales

### Features
- `petstore-user-crud.feature` - Escenarios de prueba para operaciones CRUD de usuarios

### Pages
- `petstore.page.ts` - Page Object que maneja todas las operaciones de la API de PetStore

### Steps
- `petstore-user.step.ts` - Definiciones de pasos para los escenarios de usuario

### Fixtures
- `petstore.json` - Configuración y datos de prueba para la API

## Operaciones Implementadas

### 1. Crear Usuario
- **Endpoint**: `POST /user`
- **Descripción**: Crea un nuevo usuario en el sistema
- **Datos requeridos**: username, firstName, lastName, email, password, phone, userStatus

### 2. Buscar Usuario
- **Endpoint**: `GET /user/{username}`
- **Descripción**: Obtiene los datos de un usuario por su nombre de usuario
- **Parámetros**: username

### 3. Actualizar Usuario
- **Endpoint**: `PUT /user/{username}`
- **Descripción**: Actualiza los datos de un usuario existente
- **Parámetros**: username
- **Datos actualizables**: firstName, lastName, email

### 4. Eliminar Usuario
- **Endpoint**: `DELETE /user/{username}`
- **Descripción**: Elimina un usuario del sistema
- **Parámetros**: username

## Configuración

### Variables de Entorno
- `PETSTORE_API_URL`: URL base de la API de PetStore (https://petstore.swagger.io/v2)

### Fixtures
El archivo `petstore.json` contiene:
- URLs de endpoints
- Headers por defecto
- Datos de prueba
- Códigos de estado HTTP esperados

## Comandos Personalizados

### API Commands
- `cy.apiRequest(method, url, body?, headers?)` - Realiza una petición HTTP
- `cy.verifyApiResponse(expectedStatus)` - Verifica el código de estado
- `cy.verifyApiResponseBody(expectedBody)` - Verifica el cuerpo de la respuesta
- `cy.logApiResponse()` - Registra la respuesta en el log

## Ejecución de Pruebas

### Ejecutar todas las pruebas de API
```bash
npm run cypress:execution
```

### Ejecutar solo las pruebas de PetStore
```bash
npx cypress run --spec "cypress/e2e/web/api/features/*.feature"
```

### Ejecutar en modo interactivo
```bash
npm run cypress:runner
```

## Estructura de Datos

### Usuario
```json
{
  "id": 12345,
  "username": "testuser",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@test.com",
  "password": "password123",
  "phone": "1234567890",
  "userStatus": 1
}
```

### Respuesta de la API
```json
{
  "code": 200,
  "type": "unknown",
  "message": "ok"
}
```

## Flujo de Pruebas

1. **Crear Usuario** → Verificar creación exitosa (200)
2. **Buscar Usuario** → Verificar que existe (200) y datos correctos
3. **Actualizar Usuario** → Verificar actualización exitosa (200)
4. **Buscar Usuario Actualizado** → Verificar datos actualizados (200)
5. **Eliminar Usuario** → Verificar eliminación exitosa (200)
6. **Buscar Usuario Eliminado** → Verificar que no existe (404)

## Notas Importantes

- Las pruebas utilizan datos aleatorios para evitar conflictos
- Se implementa manejo de errores con `failOnStatusCode: false`
- Los datos se almacenan en variables de clase para reutilización
- Se incluyen logs detallados para debugging

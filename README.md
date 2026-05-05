# Calculator Application

A full-stack calculator application that performs basic arithmetic operations (addition, subtraction, multiplication, and division). The application consists of a React-based frontend for user interaction and a NestJS backend with a microservice architecture for computation logic.

## Frontend

### Description

The frontend is a single-page application built with React, providing an intuitive calculator interface. It communicates with the backend API to perform calculations and displays results in real-time.

### Technologies Used

- **React**: 19.2.5
- **TypeScript**: ~6.0.2
- **Vite**: 8.0.10
- **Vitest**: 4.1.5 (for testing)
- **Node.js Compatibility**: Compatible with Vite 8 (e.g., Node.js 24.x or 22.12+)

### Commands

- **Test**: `npm run test`
- **Build**: `npm run build`

### Testing

Unit tests are implemented using Vitest and React Testing Library. Tests cover component behavior, hooks, and API interactions.

- Run tests: `npm test`
- Run tests with coverage report: `npm run test:coverage`
- Run tests report with UI: `npm run test:ui`

### Folder Structure and Responsibilities

- `src/app/`: Contains the main application component and entry point.
- `src/features/calculator/`: Feature-specific code for the calculator functionality.
  - `hooks/`: Custom hooks for calculator logic.
  - `model/`: State management with reducer and TypeScript types.
  - `ui/`: UI components including Calculator, Display, and Keypad.
- `src/shared/`: Reusable utilities and components.
  - `api/`: API client and service for backend communication.
  - `http/`: HTTP client configuration.
  - `ui/`: Shared UI components like Spinner and Toast notifications.

## Backend

### Description

The backend is built with NestJS and provides RESTful API endpoints for calculator operations. It includes a microservice for computation logic to demonstrate scalable architecture.

### Technologies Used

- **NestJS**: 10.4.22
- **TypeScript**: ~5.6.3
- **Vitest**: 4.1.5 (for testing)
- **Node.js Compatibility**: Compatible with NestJS 10.x (e.g., Node.js 20.x or later)

### Commands

- **Test**: `npm test`
- **Build**: `npm run build`

### Testing

Unit tests are implemented using Vitest. Tests cover service logic, controllers, and validation. Run tests with `npm test`.

### API Usage

The backend exposes RESTful endpoints for arithmetic operations. All endpoints accept POST requests with JSON payloads.

#### Endpoints

- **POST http://localhost:3000/calc/add**: Adds two numbers.
- **POST http://localhost:3000/calc/sub**: Subtracts the second number from the first.
- **POST http://localhost:3000/calc/mul**: Multiplies two numbers.
- **POST http://localhost:3000/calc/div**: Divides the first number by the second.

#### Request Body

```json
{
  "firstOperand": number,
  "secondOperand": number
}
```

#### Response

```json
{
  "result": number
}
```

#### Error Handling

- Returns 400 Bad Request for invalid numbers or division by zero.
- Includes descriptive error messages in the response.

### Folder Structure and Responsibilities

- `src/`: Core application files.
  - `app.controller.ts`: Main API controller with HTTP endpoints.
  - `app.service.ts`: Application service logic.
  - `main.ts`: Application entry point.
- `src/calculator/`: Calculator-specific module.
  - `calculator.controller.ts`: Microservice controller for computation.
  - `calculator.service.ts`: Business logic for arithmetic operations.
- `src/common/`: Shared utilities.
  - `exceptions/`: Custom exception classes for error handling.
  - `pipes/`: Validation pipes (e.g., Zod validation).
- `src/dto/`: Data transfer objects for API payloads.
- `test/`: Unit test files.

## Running the Whole Project

To run the entire application (frontend, backend, and microservice), use Docker Compose:

```bash
docker-compose up --build
```

This command builds and starts all services, exposing the frontend on port 5173 and the backend on port 3000. Ensure Docker and Docker Compose are installed on your system.

## Improvements and Assumptions

The backend microservice was created under the assumptions that the logic for calculation needs to be executed on the backend for logging or monitoring purposes. Otherwise, there is no need for delegating this responsibility from the client (frontend). Only critical functions of the app were tested with unit testing.

Interfaces were used following SOLID principles for the HTTP API calls with the purpose of further changing the way of requesting data (React Query, Axios, or others). Clean code was applied as much as possible in the short timeframe for this POC.

### Improvements

- Well-structured linter and formatter rules.
- If the app grows and more API calls are needed, using React Query for caching responses and reducing request operations is a solid option.
- Testing: Not only unit tests but also integrations. Snapshots for the frontend.

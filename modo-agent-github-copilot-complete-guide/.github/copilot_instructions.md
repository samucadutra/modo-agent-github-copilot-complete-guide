# GitHub Copilot Instructions

This document provides guidelines for GitHub Copilot to follow when generating code for this Next.js + React + PostgreSQL project.

## Technology Stack

- **Frontend**: Next.js 14+ with App Router
- **Framework**: React 18+
- **Database**: PostgreSQL
- **Language**: TypeScript (preferred)
- **Styling**: Tailwind CSS
- **ORM**: Prisma (if applicable)

## Code Style and Standards

### General Principles
- Use TypeScript for all new files
- Follow functional programming patterns over class components
- Prioritize readability and maintainability
- Use descriptive variable and function names
- Include proper error handling and validation

### File Structure and Naming
- Use kebab-case for file and folder names
- Component files should use PascalCase (e.g., `UserProfile.tsx`)
- Use descriptive names that reflect the component's purpose
- Keep related files grouped in feature-based folders

### React Best Practices

#### Components
- Use functional components with hooks
- Implement proper prop validation with TypeScript interfaces
- Use React.memo() for components that render frequently
- Keep components small and focused on single responsibility

```typescript
interface UserCardProps {
  user: {
    id: string;
    name: string;
    email: string;
  };
  onEdit: (userId: string) => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, onEdit }) => {
  // Component logic
};
```

#### Hooks
- Use custom hooks for reusable logic
- Follow the "use" prefix convention
- Keep hooks focused and composable
- Properly handle cleanup in useEffect

#### State Management
- Use useState for local component state
- Use useContext for shared state across components
- Consider useReducer for complex state logic
- Avoid prop drilling by using context when appropriate

### Next.js Specific Guidelines

#### App Router (Next.js 13+)
- Use the new app directory structure
- Implement Server Components where possible
- Use Client Components only when necessary (interactivity, browser APIs)
- Properly handle loading and error states

#### API Routes
- Use route handlers in the app directory
- Implement proper HTTP status codes
- Include error handling and validation
- Use middleware for authentication and CORS

```typescript
// app/api/series/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Implementation
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

#### Performance
- Use dynamic imports for code splitting
- Implement proper image optimization with next/image
- Use next/font for font optimization
- Implement proper caching strategies

### Database and PostgreSQL

#### Query Optimization
- Use parameterized queries to prevent SQL injection
- Implement proper indexing strategies
- Use connection pooling
- Avoid N+1 query problems

#### Schema Design
- Use descriptive table and column names
- Implement proper foreign key relationships
- Use appropriate data types
- Include created_at and updated_at timestamps

#### ORM Usage (Prisma)
- Define clear schema models
- Use Prisma Client for type-safe database access
- Implement proper error handling for database operations
- Use transactions for related operations

```typescript
// Example Prisma model
model Series {
  id          String   @id @default(cuid())
  title       String
  description String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  userId      String
  user        User     @relation(fields: [userId], references: [id])
}
```

## Security Best Practices

### Authentication and Authorization
- Implement proper session management
- Use environment variables for sensitive data
- Validate all user inputs
- Implement rate limiting for API endpoints

### Data Validation
- Validate data on both client and server side
- Use schema validation libraries (Zod, Yup)
- Sanitize user inputs before database operations
- Implement proper CORS policies

## Error Handling

### Client Side
- Use error boundaries for React error handling
- Implement proper loading states
- Show user-friendly error messages
- Log errors for debugging

### Server Side
- Return appropriate HTTP status codes
- Log errors with sufficient context
- Don't expose sensitive information in error messages
- Implement proper error monitoring

## Testing Guidelines

### Unit Tests
- Test individual components and functions
- Mock external dependencies
- Test both happy path and error scenarios
- Aim for good test coverage

### Integration Tests
- Test API endpoints
- Test database operations
- Test authentication flows
- Test critical user journeys

## Code Comments and Documentation

### When to Comment
- Complex business logic
- API endpoint documentation
- Component prop interfaces
- Database schema relationships

### JSDoc for Functions
```typescript
/**
 * Creates a new series list for the authenticated user
 * @param userId - The ID of the user creating the list
 * @param listData - The series list data
 * @returns Promise resolving to the created list
 */
export async function createSeriesList(
  userId: string,
  listData: CreateListInput
): Promise<SeriesList> {
  // Implementation
}
```

## Environment and Configuration

### Environment Variables
- Use different env files for different environments
- Never commit sensitive data to version control
- Use proper variable naming (NEXT_PUBLIC_ for client-side)
- Validate required environment variables at startup

### Configuration
- Keep configuration in separate files
- Use TypeScript for configuration objects
- Implement proper fallbacks for optional configs

## Import and Export Standards

### Import Order
1. React and Next.js imports
2. Third-party libraries
3. Internal components and utilities
4. Type imports (with type keyword)

```typescript
import React from 'react';
import { NextPage } from 'next';
import { prisma } from '@/lib/prisma';
import { UserCard } from '@/components/UserCard';
import type { User } from '@/types/user';
```

### Export Standards
- Use named exports for utilities and components
- Use default exports for pages and main components
- Be consistent within the project

## Performance Considerations

- Use React.lazy() for code splitting
- Implement proper memoization with useMemo and useCallback
- Optimize database queries and use appropriate indexes
- Use Next.js Image component for image optimization
- Implement proper caching strategies (Redis if needed)

## Accessibility

- Use semantic HTML elements
- Implement proper ARIA attributes
- Ensure keyboard navigation works
- Test with screen readers
- Maintain proper color contrast ratios

## Deployment and Production

- Use environment-specific configurations
- Implement proper logging and monitoring
- Use SSL/HTTPS in production
- Implement proper backup strategies for database
- Use CDN for static assets
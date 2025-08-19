# Series List Application

A modern web application for organizing and sharing your favorite TV series lists, built with Next.js 14, React, TypeScript, and PostgreSQL.

## Features

✅ **All Requirements Implemented:**

- **RF001**: Create a New Series List - ✅ Users can create new empty lists
- **RF002**: Add Series to List - ✅ Users can add series with names and descriptions
- **RF003**: View Series in List - ✅ Display all series in organized lists
- **RF004**: Edit Series in List - ✅ Inline editing of series names and descriptions
- **RF005**: Remove Series from List - ✅ Delete individual series from lists
- **RF006**: Publish a List - ✅ Toggle list publication status
- **RF007**: Share a List - ✅ Copy shareable links to clipboard
- **RF008**: Access a Shared List - ✅ Public view of shared lists
- **RF009**: View All Lists - ✅ Dashboard showing all user lists
- **RF010**: Delete a List - ✅ Remove entire lists with confirmation

## Technology Stack

- **Frontend**: Next.js 14 with App Router
- **Framework**: React 18 with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **Development**: ESLint, TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database running on localhost:5432
- Database named "serieslist" with user "postgres" and password "postgres"

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   # .env file is already configured for local PostgreSQL
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/serieslist"
   ```

3. **Set up the database:**
   ```bash
   # Push the schema to your database
   npx prisma db push
   
   # Generate Prisma client
   npx prisma generate
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── lists/
│   │   │   ├── [id]/route.ts      # CRUD operations for individual lists
│   │   │   ├── share/[shareLink]/ # Public access to shared lists
│   │   │   └── route.ts           # Create and fetch all lists
│   │   └── series/
│   │       ├── [id]/route.ts      # CRUD operations for individual series
│   │       └── route.ts           # Create series
│   ├── lists/[id]/page.tsx        # List detail and management page
│   ├── share/[shareLink]/page.tsx # Public shared list view
│   └── page.tsx                   # Main dashboard
├── components/
│   ├── AddSeriesForm.tsx          # Modal for adding new series
│   ├── CreateListModal.tsx        # Modal for creating new lists
│   ├── ListCard.tsx               # List preview cards
│   └── SeriesItem.tsx             # Individual series items with editing
├── lib/
│   ├── api.ts                     # API service functions
│   └── prisma.ts                  # Prisma client configuration
└── types/
    └── series.ts                  # TypeScript interfaces
```

## Database Schema

The application uses two main tables:

- **`list`**: Stores series lists with metadata (name, description, publication status, share links)
- **`serie`**: Stores individual series items linked to lists (name, description, position)

## API Endpoints

### Lists
- `GET /api/lists` - Get all lists
- `POST /api/lists` - Create a new list
- `GET /api/lists/[id]` - Get specific list by ID
- `PUT /api/lists/[id]` - Update list details
- `DELETE /api/lists/[id]` - Delete a list
- `GET /api/lists/share/[shareLink]` - Get published list by share link

### Series
- `POST /api/series` - Add series to a list
- `PUT /api/series/[id]` - Update series details
- `DELETE /api/series/[id]` - Remove series from list

## Key Features

### List Management
- Create lists with names and descriptions
- Publish/unpublish lists for sharing
- Generate unique shareable links
- Delete lists with confirmation dialogs

### Series Management
- Add series with names and optional descriptions
- Inline editing of series details
- Automatic position management
- Remove series with confirmation

### Sharing System
- Public URLs for published lists (`/share/[shareLink]`)
- Copy-to-clipboard functionality
- Read-only view for visitors
- Call-to-action for creating own lists

### User Experience
- Responsive design for all screen sizes
- Loading states and error handling
- Confirmation dialogs for destructive actions
- Intuitive icons and clear navigation

## Development

### Code Style
- TypeScript for type safety
- Functional React components with hooks
- Proper error handling and validation
- RESTful API design
- Responsive Tailwind CSS styling

### Best Practices Followed
- Server Components where possible
- Client Components only for interactivity
- Proper data validation on both client and server
- Error boundaries and user-friendly error messages
- Accessibility considerations

## Sample Data

The database includes sample data with popular series like:
- Breaking Bad, Game of Thrones, Stranger Things
- The Office, Friends, Sherlock
- And many more organized in different themed lists

## Contributing

This project follows the guidelines in `.github/copilot_instructions.md` for consistent code style and best practices.

## License

This project is built for educational purposes as part of a YouTube tutorial series.

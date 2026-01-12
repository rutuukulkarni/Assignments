# Bill of Materials CSV Viewer

A production-quality React application for analyzing Bill of Materials (BoM) CSV files with advanced table features including heatmap visualization, column freezing, sorting, and hiding capabilities.

## Features

### Core Functionality
- **CSV File Upload**: Drag-and-drop or click-to-browse file selection with validation
- **Data Preview**: Preview first 5 rows before proceeding to full analysis
- **Heatmap Visualization**: Color-coded supplier rates (green = lowest, red = highest)
- **Percentage Difference**: Shows variance from estimated rate for each supplier
- **Column Sorting**: Sort by any column (ascending/descending/none)
- **Column Freezing**: Freeze columns for horizontal scrolling (like Excel)
- **Column Hiding**: Toggle column visibility with persistent state
- **Responsive Design**: Clean, modern UI with proper contrast and accessibility

### Technical Highlights
- **TypeScript**: Full type safety with strict mode enabled
- **Component Architecture**: Clean separation of concerns, minimal prop drilling
- **Performance**: Memoized calculations for heatmap and sorting
- **Error Handling**: Comprehensive validation with user-friendly error messages
- **Code Quality**: JSDoc comments, intentional naming, reusable hooks

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Usage

1. **Upload CSV File**
   - Navigate to the home page
   - Drag and drop a CSV file or click to browse
   - File must be .csv format and under 10MB
   - Preview data and proceed to analysis

2. **Analyze Data**
   - View heatmap colors showing competitive rates
   - Check percentage differences from estimated rates
   - Sort columns by clicking header icons
   - Freeze columns by clicking the freeze icon
   - Hide/show columns using the "Columns" dropdown
   - Reset all features with the "Reset View" button

### CSV Format

Your CSV file must contain these exact column headers:

```
Item Code, Material, Quantity, Estimated Rate, Supplier 1 (Rate), Supplier 2 (Rate), Supplier 3 (Rate), Supplier 4 (Rate), Supplier 5 (Rate)
```

**Sample CSV** is available at `public/samples/sample_bom.csv`

## Project Structure

```
src/
├── components/          # React components
│   ├── FileUpload.tsx      # Page 1: CSV upload and preview
│   ├── DataTable.tsx       # Page 2: Main table container
│   ├── TableHeader.tsx     # Column headers with controls
│   ├── TableRow.tsx        # Individual row with heatmap
│   ├── ColumnControls.tsx  # Column visibility controls
│   └── ErrorBoundary.tsx   # Error handling wrapper
├── hooks/              # Custom React hooks
│   ├── useCSVParser.ts     # CSV parsing logic
│   ├── useHeatmap.ts       # Heatmap color calculation
│   └── useTableFeatures.ts # Sort, freeze, hide state
├── utils/              # Utility functions
│   ├── colorUtils.ts       # Color gradient calculations
│   ├── csvValidator.ts     # CSV validation logic
│   └── tableUtils.ts       # Table manipulation helpers
├── types/              # TypeScript definitions
│   └── index.ts            # All interfaces and types
└── App.tsx             # Main app with routing
```

## Architecture Decisions

### Component Design
- **Separation of Concerns**: Logic separated from UI (hooks vs components)
- **Single Responsibility**: Each component has one clear purpose
- **Composition**: Small, reusable components composed together
- **No Prop Drilling**: Context avoided in favor of clear prop passing for this scale

### State Management
- **Local State**: React hooks for component-specific state
- **Derived State**: useMemo for computed values (sorting, filtering)
- **Immutable Updates**: Proper state immutability patterns

### Performance
- **Memoization**: useMemo for expensive calculations (heatmap, sorting)
- **Callbacks**: useCallback for event handlers to prevent re-renders
- **Efficient Rendering**: Only re-render when necessary

## Assumptions

1. **CSV Format**: Headers must match exactly (case-sensitive)
2. **Currency**: All rates are in the same currency unit
3. **Data Integrity**: Estimated Rate is always present and non-zero
4. **Supplier Columns**: At least one supplier column should have data
5. **File Size**: Reasonable dataset size (<1000 rows for optimal performance)
6. **Browser**: Modern browsers with ES2022 support

## Known Limitations

1. **No Virtual Scrolling**: Current implementation works well for <1000 rows. For larger datasets, virtual scrolling would be needed.
2. **Client-Side Only**: No backend, data is not persisted between sessions
3. **No Export**: Cannot export filtered/sorted data back to CSV
4. **No State Persistence**: Table state (sort, freeze, hide) resets on page reload
5. **Single File**: Can only analyze one file at a time

## Edge Cases Handled

- ✅ Empty CSV files
- ✅ Missing or malformed headers
- ✅ Invalid rate values (non-numeric, negative)
- ✅ Null/empty supplier rates
- ✅ All suppliers with same rate (heatmap shows neutral yellow)
- ✅ Zero estimated rate (percentage calculation returns null)
- ✅ File size validation (10MB limit)
- ✅ File type validation (.csv only)
- ✅ Inconsistent row data

## Future Improvements

### High Priority
1. **Virtual Scrolling**: Use react-window for 10,000+ rows
2. **Export Functionality**: Export filtered/sorted table to CSV
3. **State Persistence**: Save table state to localStorage
4. **Responsive Mobile View**: Optimize for smaller screens

### Medium Priority
5. **Dark Mode**: Theme toggle for better accessibility
6. **Comparison Mode**: Select two suppliers to highlight differences
7. **Bulk Operations**: Hide/show multiple columns at once
8. **Search/Filter**: Filter rows by item code or material

### Low Priority
9. **Historical Tracking**: Compare multiple CSV files over time
10. **Backend Integration**: Save and retrieve analyses
11. **Unit Tests**: Jest + React Testing Library
12. **E2E Tests**: Playwright or Cypress
13. **Color-Blind Mode**: Alternative color schemes
14. **Keyboard Navigation**: Full keyboard accessibility

## Trade-offs

### Chosen Approach
- **Client-Side Processing**: Simpler deployment, no backend needed
  - *Trade-off*: Limited by browser memory, no data persistence
  
- **No Virtualization**: Simpler code, easier to maintain
  - *Trade-off*: Performance degrades with very large datasets
  
- **Manual Column Widths**: Fixed widths for frozen columns
  - *Trade-off*: Not fully responsive, but predictable behavior
  
- **HSL Color Space**: Smooth, perceptually uniform gradients
  - *Trade-off*: May not be ideal for color-blind users

### Alternative Approaches Considered
1. **Redux/Zustand**: Decided against for this scale - local state is sufficient
2. **Material-UI/Ant Design**: Chose Tailwind for more control and smaller bundle
3. **Server-Side Parsing**: Would enable larger files but adds complexity
4. **WebWorkers**: Would improve parsing performance but adds complexity

## Code Quality Standards

- **TypeScript Strict Mode**: All code is fully typed
- **ESLint**: Configured with recommended rules
- **Naming Conventions**: Clear, descriptive names for all functions/variables
- **Comments**: JSDoc for complex functions, inline for non-obvious logic
- **No Magic Numbers**: Constants defined and named
- **Error Handling**: Graceful degradation with user-friendly messages

## Testing Strategy

While tests are not implemented (time constraint), the code is structured to be testable:

- **Pure Functions**: All utility functions are pure and easily testable
- **Custom Hooks**: Can be tested with @testing-library/react-hooks
- **Component Isolation**: Components can be tested independently
- **Mock-Friendly**: Hooks and utilities accept dependencies as parameters

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

This is a demonstration project. For production use, consider:
- Adding comprehensive test coverage
- Implementing CI/CD pipeline
- Adding performance monitoring
- Implementing analytics
- Adding user authentication (if needed)

## License

MIT

## Author

Built as a technical assessment demonstrating production-quality React development with TypeScript, clean architecture, and thoughtful UX design.

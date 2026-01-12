# Quick Start Guide

## Get Started in 3 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### 3. Try It Out

#### Option A: Use Sample Data
1. Download the sample CSV: `public/samples/sample_bom.csv`
2. Drag and drop it onto the upload area
3. Click "Proceed to Analysis"

#### Option B: Use Your Own CSV
Your CSV must have these exact headers:
```
Item Code,Material,Quantity,Estimated Rate,Supplier 1 (Rate),Supplier 2 (Rate),Supplier 3 (Rate),Supplier 4 (Rate),Supplier 5 (Rate)
```

### 4. Explore Features

#### Heatmap Visualization
- **Green cells**: Lowest rates (best value)
- **Red cells**: Highest rates (least competitive)
- **Yellow cells**: Mid-range rates

#### Percentage Differences
- Each supplier cell shows % difference from estimated rate
- **Green text**: Below estimate (good)
- **Red text**: Above estimate (high)

#### Column Sorting
- Click the sort icon (↕) in any column header
- Cycles through: ascending → descending → no sort

#### Column Freezing
- Click the freeze icon (◀) in any column header
- All columns up to and including that column will freeze
- Frozen columns stay visible when scrolling horizontally

#### Column Hiding
- Click "Columns" dropdown in the toolbar
- Check/uncheck columns to show/hide
- "Item Code" cannot be hidden (primary identifier)
- Click "Show All" to restore all columns

#### Reset View
- Click "Reset View" to restore all default settings
- Clears sorting, freezing, and hidden columns

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

## Project Structure

```
src/
├── components/     # React components
├── hooks/          # Custom React hooks
├── utils/          # Utility functions
├── types/          # TypeScript types
└── App.tsx         # Main application

public/
└── samples/        # Sample CSV files
```

## Common Issues

### Issue: CSV file rejected
**Solution**: Ensure your CSV has the exact headers listed above (case-sensitive)

### Issue: No heatmap colors showing
**Solution**: Ensure supplier rate columns contain numeric values

### Issue: Table not scrolling smoothly
**Solution**: Try with fewer frozen columns (freezing many columns can impact performance)

### Issue: Build fails
**Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

## Tips for Best Experience

1. **File Size**: Keep CSV files under 10MB for best performance
2. **Browser**: Use latest Chrome, Firefox, Safari, or Edge
3. **Screen Size**: Works best on desktop/laptop screens (1280px+ width)
4. **Data Quality**: Ensure numeric fields contain valid numbers

## Need Help?

- Check `README.md` for detailed documentation
- Check `IMPLEMENTATION_NOTES.md` for technical details
- Review sample CSV format in `public/samples/sample_bom.csv`

## Next Steps

After exploring the basic features, try:
1. Sorting by different columns to find best suppliers
2. Freezing "Item Code" and "Material" while scrolling through suppliers
3. Hiding columns you don't need for a cleaner view
4. Comparing percentage differences to find cost savings opportunities

Enjoy analyzing your Bill of Materials! 🎉


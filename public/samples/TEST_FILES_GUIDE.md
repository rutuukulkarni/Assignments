# Test CSV Files Guide

This directory contains several test CSV files designed to showcase and test different features of the Bill of Materials CSV Viewer application.

## Available Test Files

### 1. `sample_bom.csv` (Original Sample - 15 items)
**Purpose**: Basic functionality demonstration
**Best for**: Quick testing and first-time users

**Features to test**:
- Basic heatmap visualization
- Simple percentage calculations
- All table features (sort, freeze, hide)

---

### 2. `test_bom.csv` (Comprehensive Test - 30 items)
**Purpose**: Realistic production scenario with diverse materials
**Best for**: Comprehensive feature testing

**Contains**:
- 30 different material types
- Various quantities (25 to 10,000 units)
- Price ranges from $0.75 to $450.00
- Diverse supplier rate variations
- Complete data for all suppliers

**Features to test**:
- Heatmap across different price ranges
- Sorting by different columns
- Column freezing with more data
- Percentage differences with various estimates
- Performance with moderate dataset size

**Example items**:
- `STEEL-001`: Stainless Steel Sheets (Est: $85.00)
- `MOTOR-018`: Electric Motors 2HP (Est: $450.00)
- `WIRE-029`: Hook-up Wire 18AWG (Est: $1.25)

---

### 3. `edge_cases_test.csv` (Edge Cases - 15 items)
**Purpose**: Test application robustness and error handling
**Best for**: Quality assurance and edge case validation

**Contains**:

#### Equal Rates
- `EQUAL-001`: All 5 suppliers quote exactly the same rate
- Tests: Heatmap with no variation (should show neutral color)

#### Missing Data
- `MISSING-002`: Only 3 out of 5 suppliers provided quotes
- `ONESUPP-004`: Only 1 supplier provided a quote
- `SPARSE-011`: Only 1 supplier has data
- Tests: Null value handling, heatmap with limited data

#### Extreme Variations
- `EXTREME-003`: Prices range from 50% below to 100% above estimate
- `OUTLIER-015`: One supplier quote is 3x higher than others
- Tests: Heatmap gradient with extreme outliers

#### Price Patterns
- `ALLLOW-005`: All suppliers below estimate
- `ALLHIGH-006`: All suppliers above estimate
- `EXACT-007`: One supplier matches estimate exactly
- Tests: Percentage difference calculations and color coding

#### Precision & Scale
- `DECIMAL-008`: Rates with many decimal places (e.g., 32.4567)
- `LARGE-009`: Very large numbers (Est: $9,999.00)
- `SMALL-010`: Very small numbers (Est: $0.05)
- Tests: Number formatting and precision handling

#### Limited Suppliers
- `TWOSUPP-013`: Only 2 suppliers provided quotes
- Tests: Heatmap with minimal data points

#### Near-Equal Rates
- `EXTREME2-014`: All rates within $0.05 of each other
- Tests: Subtle heatmap gradients

---

### 4. `large_dataset_test.csv` (Performance Test - 50 items)
**Purpose**: Test performance and scalability
**Best for**: Performance testing and UI responsiveness

**Contains**:
- 50 items with systematic naming (ITM-00001 to ITM-00050)
- Multiple material type categories (Type A through Type N)
- Quantities ranging from 120 to 870 units
- Prices ranging from $22.00 to $185.00
- Complete supplier data for all items

**Features to test**:
- Scrolling performance
- Column freezing with more rows
- Sorting speed with larger dataset
- Heatmap calculation performance
- Table rendering responsiveness

**Use cases**:
- Test if the table remains responsive with more data
- Verify frozen columns work smoothly when scrolling
- Check sorting performance
- Validate memory usage

---

## How to Use These Files

### Quick Test
1. Start with `sample_bom.csv` for a quick overview
2. Upload the file and explore basic features

### Comprehensive Test
1. Use `test_bom.csv` for realistic scenario testing
2. Test all features: sort, freeze, hide, heatmap
3. Compare different supplier quotes

### Edge Case Testing
1. Use `edge_cases_test.csv` to validate robustness
2. Check how the app handles:
   - Missing data
   - Extreme values
   - Edge cases in calculations
3. Verify error handling and graceful degradation

### Performance Testing
1. Use `large_dataset_test.csv` for performance validation
2. Test scrolling smoothness
3. Verify table responsiveness
4. Check frozen column performance

---

## Expected Results

### Heatmap Colors
- **Green**: Lowest supplier rate in each row
- **Yellow**: Mid-range supplier rate
- **Red**: Highest supplier rate in each row
- **Gray/No color**: Missing data (null values)

### Percentage Differences
- **Green text with minus sign**: Below estimate (good deal)
- **Red text with plus sign**: Above estimate (expensive)
- **Gray dash (-)**: No data available

### Special Cases
- **All equal rates**: Should show neutral yellow color
- **Single supplier**: No heatmap (need at least 2 for comparison)
- **Missing suppliers**: Heatmap calculated only from available data

---

## Creating Your Own Test Files

### Required Headers (exact, case-sensitive):
```csv
Item Code,Material,Quantity,Estimated Rate,Supplier 1 (Rate),Supplier 2 (Rate),Supplier 3 (Rate),Supplier 4 (Rate),Supplier 5 (Rate)
```

### Rules:
- **Item Code**: Required, unique identifier
- **Material**: Required, description
- **Quantity**: Required, must be numeric
- **Estimated Rate**: Required, must be numeric
- **Supplier Rates**: Optional, can be empty/blank for missing quotes

### Tips:
- Leave supplier cells empty for missing quotes (don't use 0)
- Use consistent decimal places for readability
- Keep quantities and rates realistic for your use case
- Test with various price ranges to see heatmap in action

---

## Troubleshooting

### File Not Uploading
- Check that headers match exactly (case-sensitive)
- Ensure file is UTF-8 encoded
- Verify file size is under 10MB

### No Heatmap Colors
- Ensure at least 2 suppliers have rates for each item
- Check that rates are numeric (not text)
- Verify rates are different (not all the same)

### Percentage Showing as Dash (-)
- Check that Estimated Rate is not zero
- Verify supplier rate is present and numeric

---

## Performance Notes

- **Optimal**: Up to 100 rows work smoothly
- **Good**: 100-500 rows perform well
- **Acceptable**: 500-1000 rows (may notice slight lag)
- **Not Recommended**: Over 1000 rows (consider splitting data)

For datasets over 1000 rows, consider implementing virtual scrolling (see README.md Future Improvements section).


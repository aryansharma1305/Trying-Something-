# Date Dictionary Processor

A JavaScript function that transforms a dictionary of dates with integer values into a dictionary organized by day names, intelligently filling in missing dates using interpolation.

## Problem Description

Given a dictionary where:
- Keys are dates in format `YYYY-MM-DD`
- Values are integers within the range `[-1,000,000, 1,000,000]`

The function returns a new dictionary where:
- Keys are day names (Mon, Tue, Wed, Thu, Fri, Sat, Sun)
- Values represent the sum of all values for that particular day of the week

### Special Logic for Missing Dates

When a date in the input dictionary is missing a value, the output dictionary calculates it as the mean of the nearest previous and next dates that have values. If only one neighbor exists, that value is used directly.

## Installation

```bash
npm install
```

## Usage

```javascript
const solution = require('./solution');

const input = {
  '2020-01-01': 4,
  '2020-01-02': 4,
  '2020-01-03': 6,
  '2020-01-04': 8,
  '2020-01-05': 2,
  '2020-01-06': -6,
  '2020-01-07': 2,
  '2020-01-08': -2
};

const result = solution(input);
console.log(result);
```

Output:
```javascript
{
  Mon: -6,
  Tue: 2,
  Wed: 4,
  Thu: 4,
  Fri: 6,
  Sat: 8,
  Sun: 2
}
```

## Examples

### Example 1: Complete Week
```javascript
const input = {
  '2020-01-01': 4,
  '2020-01-02': 4,
  '2020-01-03': 6,
  '2020-01-04': 8,
  '2020-01-05': 2,
  '2020-01-06': -6,
  '2020-01-07': 2,
  '2020-01-08': -2
};

solution(input);
// { Mon: -6, Tue: 2, Wed: 4, Thu: 4, Fri: 6, Sat: 8, Sun: 2 }
```

### Example 2: Missing Dates with Interpolation
```javascript
const input = {
  '2020-01-01': 8,
  '2020-01-04': 12,
  '2020-01-05': 14,
  '2020-01-06': 2,
  '2020-01-07': 4
};

solution(input);
// { Mon: 2, Tue: 4, Wed: 8, Thu: 10, Fri: 10, Sat: 12, Sun: 14 }
```

In this case, Thursday (Jan 2) and Friday (Jan 3) were missing, so their values were calculated as the mean of Wednesday (8) and Saturday (12), resulting in 10 for both days.

## Running Tests

The project includes comprehensive unit tests covering various scenarios:

```bash
npm test
```

Test coverage includes:
- Complete weeks with all values
- Missing dates with interpolation
- Edge cases (single dates, boundary values)
- Negative and zero values
- Leap years and month boundaries
- Large date ranges

## Algorithm Efficiency

The solution is optimized for the given constraints:
- Handles date ranges from 1970-01-01 to 2100-01-01
- Processes integer values in range [-1,000,000 to 1,000,000]
- Efficient sorting and lookup operations
- Time complexity: O(n log n) where n is the number of dates
- Space complexity: O(n)

## Requirements

- Node.js (v12 or higher)
- Jest (for running tests)

## License

ISC

const solution = require('./solution');

describe('Date Dictionary Processor', () => {
  test('Example 1: Complete week with all values', () => {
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
    const expected = {
      'Mon': -6,
      'Tue': 2,
      'Wed': 2,  // 4 + (-2) = 2 (two Wednesdays: 01-01 and 01-08)
      'Thu': 4,
      'Fri': 6,
      'Sat': 8,
      'Sun': 2
    };
    expect(solution(input)).toEqual(expected);
  });

  test('Example 2: Missing Thursday and Friday, calculates mean', () => {
    const input = {
      '2020-01-01': 8,
      '2020-01-04': 12,
      '2020-01-05': 14,
      '2020-01-06': 2,
      '2020-01-07': 4
    };
    const expected = {
      'Mon': 2,
      'Tue': 4,
      'Wed': 8,
      'Thu': 10,
      'Fri': 10,
      'Sat': 12,
      'Sun': 14
    };
    expect(solution(input)).toEqual(expected);
  });

  test('Single date entry', () => {
    const input = {
      '2020-01-01': 10
    };
    const expected = {
      'Wed': 10
    };
    expect(solution(input)).toEqual(expected);
  });

  test('Two consecutive days', () => {
    const input = {
      '2020-01-01': 5,
      '2020-01-02': 15
    };
    const expected = {
      'Wed': 5,
      'Thu': 15
    };
    expect(solution(input)).toEqual(expected);
  });

  test('Missing first day uses next value', () => {
    const input = {
      '2020-01-02': 10,
      '2020-01-03': 20
    };
    const expected = {
      'Thu': 10,
      'Fri': 20
    };
    expect(solution(input)).toEqual(expected);
  });

  test('Missing last day uses previous value', () => {
    const input = {
      '2020-01-01': 5,
      '2020-01-02': 10
    };
    const expected = {
      'Wed': 5,
      'Thu': 10
    };
    expect(solution(input)).toEqual(expected);
  });

  test('Large gaps with mean calculation', () => {
    const input = {
      '2020-01-01': 100,
      '2020-01-10': 200
    };
    const result = solution(input);
    // 01-01 is Wed (100), 01-08 is Wed (interpolated 150) → Wed = 250
    expect(result['Wed']).toBe(250);
    // 01-03 is Fri (150), 01-10 is Fri (200) → Fri = 350
    expect(result['Fri']).toBe(350);
    // 01-02 is Thu (150), 01-09 is Thu (150) → Thu = 300
    expect(result['Thu']).toBe(300);
    expect(result['Sat']).toBe(150);
    expect(result['Sun']).toBe(150);
    expect(result['Mon']).toBe(150);
    expect(result['Tue']).toBe(150);
  });


  test('Negative values', () => {
    const input = {
      '2020-01-01': -100,
      '2020-01-03': -200
    };
    const expected = {
      'Wed': -100,
      'Thu': -150,
      'Fri': -200
    };
    expect(solution(input)).toEqual(expected);
  });

  test('Zero values', () => {
    const input = {
      '2020-01-01': 0,
      '2020-01-02': 0,
      '2020-01-03': 0
    };
    const expected = {
      'Wed': 0,
      'Thu': 0,
      'Fri': 0
    };
    expect(solution(input)).toEqual(expected);
  });

  test('All days of week represented', () => {
    const input = {
      '2020-01-06': 1,
      '2020-01-07': 2,
      '2020-01-08': 3,
      '2020-01-09': 4,
      '2020-01-10': 5,
      '2020-01-11': 6,
      '2020-01-12': 7
    };
    const expected = {
      'Mon': 1,
      'Tue': 2,
      'Wed': 3,
      'Thu': 4,
      'Fri': 5,
      'Sat': 6,
      'Sun': 7
    };
    expect(solution(input)).toEqual(expected);
  });

  test('Only Monday and Sunday present', () => {
    const input = {
      '2020-01-06': 10,
      '2020-01-12': 30
    };
    const result = solution(input);
    expect(result['Mon']).toBe(10);
    expect(result['Sun']).toBe(30);
    expect(result['Tue']).toBe(20);
    expect(result['Wed']).toBe(20);
  });

  test('Dates span multiple months', () => {
    const input = {
      '2020-01-30': 100,
      '2020-02-05': 200
    };
    const result = solution(input);
    expect(result['Thu']).toBe(100);
    expect(result['Wed']).toBe(200);
  });

  test('Leap year date', () => {
    const input = {
      '2020-02-29': 500,
      '2020-03-01': 600
    };
    const expected = {
      'Sat': 500,
      'Sun': 600
    };
    expect(solution(input)).toEqual(expected);
  });

  test('Values at edge of integer range', () => {
    const input = {
      '2020-01-01': 1000000,
      '2020-01-03': 1000000
    };
    const expected = {
      'Wed': 1000000,
      'Thu': 1000000,
      'Fri': 1000000
    };
    expect(solution(input)).toEqual(expected);
  });
});

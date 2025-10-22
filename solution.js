function solution(D) {
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const parseDateString = (dateStr) => {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  };
  
  const formatDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  
  const getDayName = (date) => {
    const dayIndex = date.getDay();
    return dayIndex === 0 ? 'Sun' : weekDays[dayIndex - 1];
  };
  
  const addDays = (date, days) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  };
  
  const sortedDates = Object.keys(D).sort();
  
  if (sortedDates.length === 0) {
    return {};
  }
  
  const filledData = {};
  
  for (const dateStr of sortedDates) {
    filledData[dateStr] = D[dateStr];
  }
  
  const startDate = parseDateString(sortedDates[0]);
  const endDate = parseDateString(sortedDates[sortedDates.length - 1]);
  const daysDiff = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24));
  
  if (daysDiff < 1000) {
    for (let i = 0; i <= daysDiff; i++) {
      const currentDate = addDays(startDate, i);
      const dateStr = formatDateString(currentDate);
      
      if (filledData[dateStr] === undefined) {
        let prevValue = null;
        let nextValue = null;
        let prevIdx = -1;
        let nextIdx = -1;
        
        for (let j = 0; j < sortedDates.length; j++) {
          const checkDate = parseDateString(sortedDates[j]);
          if (checkDate < currentDate) {
            prevIdx = j;
          } else if (checkDate > currentDate && nextIdx === -1) {
            nextIdx = j;
            break;
          }
        }
        
        if (prevIdx >= 0) prevValue = D[sortedDates[prevIdx]];
        if (nextIdx >= 0) nextValue = D[sortedDates[nextIdx]];
        
        if (prevValue !== null && nextValue !== null) {
          filledData[dateStr] = Math.round((prevValue + nextValue) / 2);
        } else if (prevValue !== null) {
          filledData[dateStr] = prevValue;
        } else if (nextValue !== null) {
          filledData[dateStr] = nextValue;
        }
      }
    }
  }
  
  const result = {};
  
  for (const dateStr in filledData) {
    const date = parseDateString(dateStr);
    const dayName = getDayName(date);
    
    if (result[dayName] === undefined) {
      result[dayName] = filledData[dateStr];
    } else {
      result[dayName] += filledData[dateStr];
    }
  }
  
  return result;
}

module.exports = solution;

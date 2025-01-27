
// Function to convert number to nearest K, M, B format
export function formatNumber(num) {
  // Handle invalid input
  if (typeof num !== 'number') return '0';
  
  // Convert to absolute value
  const absNum = Math.abs(num);
  
  // Billion
  if (absNum >= 1000000000) {
    return [(num / 1000000000).toFixed(1),'B'];
  }
  
  // Million 
  if (absNum >= 1000000) {
    return [(num / 1000000).toFixed(1), 'M'];
  }
  
  // Thousand
  if (absNum >= 1000) {
    return [(num / 1000).toFixed(1), 'K'];
  }
  
  // Less than thousand
  return num.toString();
}
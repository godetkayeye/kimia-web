// required this function to element this issue: https://github.com/recharts/recharts/issues/3615
export default function hideRechartsConsoleError() {
  const error = console.error;
  return (console.error = (...args: any) => {
    // Filter out defaultProps warnings
    if (/defaultProps/.test(args[0])) return;
    
    // Filter out duplicate key warnings from Recharts
    if (/Warning: Encountered two children with the same key/.test(args[0]) && 
        args[2]?.includes('recharts')) return;
    
    // Pass through all other errors
    error(...args);
  });
}

const calculator = {
  add(a, b) {
    return a + b; 
  },
  subtract(a, b) {
    return a - b;
  },
  divide(a, b) {
    return a / b;
  },
  multiply(a, b) {
    // adding 0 after multiplying to convert -0 to 0 
    return (a * b) + 0; 
  }
};

export { calculator }; 
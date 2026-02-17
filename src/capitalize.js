function capitalize(str) {
  if (str.charAt(0).toUpperCase() === str.charAt(0)) {
    return str;
  }
  else {
    return str.charAt(0).toUpperCase() + str.slice(1); 
  }
}

export { capitalize }; 
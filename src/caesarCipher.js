function caesarCipher(str, shift) {
  if (shift >= 26) {
    shift %= 26; 
  }
  let cipherString = '';
  for (let i = 0; i < str.length; i++) {
    if (!isLetter(str[i])) {
      cipherString += str[i]; 
    }
    else {
      let code = str.charCodeAt(i) + shift;
      if ((isLowerCase(str[i]) && code > 122) || (isUpperCase(str[i]) && code > 90)) {
        code -= 26;
      }
      cipherString += String.fromCharCode(code);
    }
  }
  return cipherString; 
}

function isLetter(char) {
  return (isLowerCase(char) || isUpperCase(char)); 
}

function isLowerCase(char) {
  return (char.charCodeAt(0) >= 97 && char.charCodeAt(0) <= 122);
}

function isUpperCase(char) {
  return (char.charCodeAt(0) >= 65 && char.charCodeAt(0) <= 90);
}

export { caesarCipher }; 
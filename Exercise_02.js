const capitalize = (str) => {
  const [first, ...rest] = str; // destructure first character and the rest
  return first.toUpperCase() + rest.join('').toLowerCase(); // capitalize first, lowercase rest
};

console.log(capitalize('fooBar'));  // Footbar
console.log(capitalize('nodeJs'));  // Nodejs

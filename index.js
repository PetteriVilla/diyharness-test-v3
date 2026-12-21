'use strict';

function hello() {
  return 'Hello, World!';
}

function helloName(name) {
  if (name === undefined) throw new Error('name is required');
  return `Hello, ${name}!`;
}

module.exports = { hello, helloName };

if (require.main === module) {
  console.log(hello());
}

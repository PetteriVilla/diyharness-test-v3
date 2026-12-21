'use strict';

function hello() {
  return 'Hello, World!';
}

module.exports = { hello };

if (require.main === module) {
  console.log(hello());
}

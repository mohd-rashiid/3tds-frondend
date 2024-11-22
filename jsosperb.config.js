// const osperbKey = process.env.REACT_APP_OSPERB_KEY;

// console.log(osperbKey);
// if (!osperbKey) {
//   console.error('Error: REACT_APP_OSPERB_KEY is not set.');
//   process.exit(1); // Exit the script with an error code
// } else {
//   console.log('REACT_APP_OSPERB_KEY is set. Starting the application...');
// }

const fs = require('fs');
const path = require('path');

const appProviderPath = path.join(__dirname, 'src', 'utils', 'appProvider.js');

// Check if the file exists
if (fs.existsSync(appProviderPath)) {
  console.log('AppProvider file exists at:', appProviderPath);
} else {
  console.error('Error: AppProvider file does not exist at:', appProviderPath);
  process.exit(1);
}

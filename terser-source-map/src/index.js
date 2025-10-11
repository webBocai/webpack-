function createDetailedError() {
  const errorPrefix = 'VALIDATION_FAILED';
  throw new Error(`Error_Code: ${errorPrefix}`);
}

function processUserData(user) {
  console.log(`Processing user: ${user.name}`);
  if (!user.id) {
    createDetailedError();
  }
  console.log('User processed successfully.');
}

processUserData({ name: 'Alice' });

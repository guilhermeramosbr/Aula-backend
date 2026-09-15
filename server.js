import app from './src/app.js';
import dbConnect from './src/config/dbConnect.js';

const PORT = 3000;

try {
  await dbConnect();

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('Não foi possível iniciar a API:', error.message);
}
import mongoose from 'mongoose';

const defaultMongoUri = 'mongodb+srv://ramosguilherme175_db_user:BJBY3Lw7a9pHOe7c@cluster0.cutx6om.mongodb.net/Livraria?retryWrites=true&w=majority';

async function dbConnect() {
  const uri = process.env.MONGODB_URI || defaultMongoUri;

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000
    });

    console.log('Conexão com o MongoDB estabelecida com sucesso.');
    return mongoose.connection;
  } catch (error) {
    console.error('Erro ao conectar ao MongoDB:', error.message);
    console.error('Verifique se o IP da máquina está na whitelist do Atlas ou se a string MONGODB_URI está correta.');
    return null;
  }
}

export default dbConnect;

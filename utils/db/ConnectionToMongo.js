import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Obtener __dirname en módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lee el archivo JSON y parsea su contenido
const mongoConfigPath = path.resolve(__dirname, '../../config/mongoConfig.json');
const mongoConfig = JSON.parse(fs.readFileSync(mongoConfigPath, 'utf-8'));

const createConnectionToMongo = async (uri) => {
    try {
        // console.log(uri);
        return mongoose.createConnection(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
    } catch (error) {
        console.log(error);
        throw error;
    }
};
console.log(mongoConfig);

const conn_string = process.env.MONGO_URI || mongoConfig.uri_deployed;
console.log('la variable de entorno es',process.env.MONGO_URI)
//console.log(conn_string)
export const connectionToMongo = await createConnectionToMongo(conn_string);
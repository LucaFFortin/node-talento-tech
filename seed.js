// seed.js
// Utilidad para crear el primer documento de producto en Firestore, con
// estructura y tipos de datos definidos (pedido en el Requerimiento #6).
//
// Uso: primero configurá tus credenciales REALES de Firebase en .env, y
// después corré: npm run seed
import 'dotenv/config';
import productsModel from './src/models/products.model.js';

const productoEjemplo = {
  nombre: 'Auriculares Inalámbricos',
  descripcion: 'Auriculares Bluetooth con cancelación de ruido activa',
  precio: 45999.99,
  stock: 120,
  categoria: 'Audio',
};

const seed = async () => {
  try {
    console.log('Creando producto de ejemplo en Firestore...');
    const nuevoProducto = await productsModel.create(productoEjemplo);
    console.log('✅ Producto creado con éxito:');
    console.log(nuevoProducto);
    process.exit(0);
  } catch (error) {
    console.error('❌ No se pudo crear el producto. Revisá tus credenciales de Firebase en .env');
    console.error(error.message);
    process.exit(1);
  }
};

seed();

// src/models/products.model.js
// Capa de modelos: es la única capa que conoce los detalles de Firestore.
// Los servicios le hablan a este modelo, nunca directamente a Firebase.
import {
  collection,
  getDocsFromServer,
  getDocFromServer,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from '../config/firebase.config.js';
import { withTimeout } from '../utils/withTimeout.js';

const COLLECTION_NAME = 'products';
const productsCollection = collection(db, COLLECTION_NAME);

// Nota: usamos getDocsFromServer/getDocFromServer (no getDocs/getDoc) a
// propósito. El SDK cliente de Firebase tiene soporte offline: si usáramos
// las versiones normales, ante una caída del servicio Firestore el SDK
// devolvería silenciosamente datos de caché (o vacíos) en lugar de fallar,
// y nunca dispararíamos el 500 pedido para "servicios externos de datos que
// no responden". Forzando la consulta al servidor, un Firestore caído sí
// rechaza la promesa y el error viaja hasta errorHandler.

// Devuelve todos los documentos de la colección "products"
const getAll = async () => {
  const snapshot = await withTimeout(getDocsFromServer(productsCollection));
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
};

// Devuelve un producto puntual por su ID de documento, o null si no existe
const getById = async (id) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  const docSnap = await withTimeout(getDocFromServer(docRef));

  if (!docSnap.exists()) return null;

  return { id: docSnap.id, ...docSnap.data() };
};

// Crea un nuevo documento de producto y devuelve el producto ya con su ID
const create = async (productData) => {
  const docRef = await withTimeout(addDoc(productsCollection, productData));
  return { id: docRef.id, ...productData };
};

// Actualiza parcialmente un producto existente
const update = async (id, productData) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  await withTimeout(updateDoc(docRef, productData));
  return { id, ...productData };
};

// Elimina un producto por ID
const remove = async (id) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  await withTimeout(deleteDoc(docRef));
  return true;
};

export default { getAll, getById, create, update, remove };

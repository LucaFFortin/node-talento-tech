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

const getAll = async () => {
  const snapshot = await withTimeout(getDocsFromServer(productsCollection));
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
};

const getById = async (id) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  const docSnap = await withTimeout(getDocFromServer(docRef));

  if (!docSnap.exists()) return null;

  return { id: docSnap.id, ...docSnap.data() };
};

const create = async (productData) => {
  const docRef = await withTimeout(addDoc(productsCollection, productData));
  return { id: docRef.id, ...productData };
};

const update = async (id, productData) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  await withTimeout(updateDoc(docRef, productData));
  return { id, ...productData };
};

const remove = async (id) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  await withTimeout(deleteDoc(docRef));
  return true;
};

export default { getAll, getById, create, update, remove };

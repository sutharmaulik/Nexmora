import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  onSnapshot,
  type QueryConstraint,
} from "firebase/firestore";
import { db } from "@/firebase/config";
import type {
  Service,
  Product,
  Project,
  Department,
  GalleryItem,
  Testimonial,
  Inquiry,
  SiteSettings,
} from "@/utils/types";

export const COLLECTIONS = {
  users: "users",
  services: "services",
  machinery: "machinery",
  team: "team",
  products: "products",
  projects: "projects",
  departments: "departments",
  gallery: "gallery",
  inquiries: "inquiries",
  testimonials: "testimonials",
  settings: "settings",
} as const;

const SETTINGS_DOC_ID = "site";

async function getCollection<T>(
  name: string,
  constraints: QueryConstraint[] = []
): Promise<(T & { id: string })[]> {
  if (!db) return [];
  const q = query(collection(db, name), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T & { id: string });
}

export function subscribeCollection<T>(
  name: string,
  callback: (data: (T & { id: string })[]) => void,
  constraints: QueryConstraint[] = []
) {
  if (!db) {
    callback([]);
    return () => {};
  }
  const q = query(collection(db, name), ...constraints);
  return onSnapshot(
    q,
    (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T & { id: string });
      callback(data);
    },
    (err) => {
      console.warn(`Firestore subscribe error (${name}):`, err);
      callback([]);
    }
  );
}

export async function getServices(activeOnly = true) {
  const constraints: QueryConstraint[] = [orderBy("order", "asc")];
  if (activeOnly) constraints.unshift(where("status", "==", "active"));
  try {
    return getCollection<Service>(COLLECTIONS.services, constraints);
  } catch {
    return getCollection<Service>(COLLECTIONS.services, activeOnly ? [where("status", "==", "active")] : []);
  }
}

export async function getProducts(category?: string, activeOnly = true) {
  const constraints: QueryConstraint[] = [];
  if (activeOnly) constraints.push(where("status", "==", "active"));
  if (category) constraints.push(where("category", "==", category));
  return getCollection<Product>(COLLECTIONS.products, constraints);
}

export async function getProjects(featuredOnly = false, activeOnly = true) {
  const constraints: QueryConstraint[] = [];
  if (activeOnly) constraints.push(where("status", "==", "active"));
  if (featuredOnly) constraints.push(where("featured", "==", true));
  return getCollection<Project>(COLLECTIONS.projects, constraints);
}

export async function getDepartments(activeOnly = true) {
  const constraints: QueryConstraint[] = [];
  if (activeOnly) constraints.push(where("status", "==", "active"));
  return getCollection<Department>(COLLECTIONS.departments, constraints);
}

export async function getGallery(category?: string) {
  const constraints: QueryConstraint[] = [where("status", "==", "active")];
  if (category) constraints.push(where("category", "==", category));
  return getCollection<GalleryItem>(COLLECTIONS.gallery, constraints);
}

export async function getTestimonials() {
  return getCollection<Testimonial>(COLLECTIONS.testimonials, [
    where("status", "==", "active"),
  ]);
}

export async function getInquiries() {
  try {
    return await getCollection<Inquiry>(COLLECTIONS.inquiries, [
      orderBy("createdAt", "desc"),
    ]);
  } catch {
    return getCollection<Inquiry>(COLLECTIONS.inquiries);
  }
}

export async function getSettings(): Promise<SiteSettings | null> {
  if (!db) return null;
  const ref = doc(db, COLLECTIONS.settings, SETTINGS_DOC_ID);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data() as SiteSettings;
}

export async function createDocument<T extends object>(
  collectionName: string,
  data: T
) {
  if (!db) throw new Error("Firebase is not configured");
  return addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateDocument(
  collectionName: string,
  id: string,
  data: Record<string, unknown>
) {
  if (!db) throw new Error("Firebase is not configured");
  return updateDoc(doc(db, collectionName, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteDocument(collectionName: string, id: string) {
  if (!db) throw new Error("Firebase is not configured");
  return deleteDoc(doc(db, collectionName, id));
}

export async function getDashboardStats() {
  if (!db) return { services: 0, products: 0, projects: 0, inquiries: 0 };
  const [services, products, projects, inquiries] = await Promise.all([
    getDocs(collection(db, COLLECTIONS.services)),
    getDocs(collection(db, COLLECTIONS.products)),
    getDocs(collection(db, COLLECTIONS.projects)),
    getDocs(collection(db, COLLECTIONS.inquiries)),
  ]);
  return {
    services: services.size,
    products: products.size,
    projects: projects.size,
    inquiries: inquiries.size,
  };
}

export async function getRecentInquiries(count = 5) {
  return getCollection<Inquiry>(COLLECTIONS.inquiries, [
    orderBy("createdAt", "desc"),
    limit(count),
  ]);
}

export { SETTINGS_DOC_ID };

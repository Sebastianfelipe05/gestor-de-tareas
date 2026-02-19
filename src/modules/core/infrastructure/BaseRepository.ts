import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  Timestamp,
  updateDoc,
  where,
  type CollectionReference,
  type DocumentData,
  type DocumentReference,
  type QueryConstraint,
} from 'firebase/firestore'
import type { BaseEntity, QueryOptions } from '@/modules/core/domain/entities/firebase.interface'
import { db } from '@/config/firebase/config'

export abstract class BaseRepository<T extends BaseEntity> {
  protected collectionName: string

  constructor(collectionName: string) {
    this.collectionName = collectionName
  }

  getCollectionRef(path?: string): CollectionReference<DocumentData> {
    return collection(db, path ?? this.collectionName)
  }

  getDocRef(collectionPath: string, id?: string): DocumentReference<DocumentData> {
    const colRef = collection(db, collectionPath)
    return id ? doc(colRef, id) : doc(colRef)
  }

  async create(collectionPath: string, data: Omit<T, 'docId' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const now = this.getNow()
    const docRef = await addDoc(collection(db, collectionPath), {
      ...data,
      createdAt: now,
      updatedAt: now,
    })
    return docRef.id
  }

  async getById(collectionPath: string, id: string): Promise<T | null> {
    const docRef = doc(db, collectionPath, id)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return { docId: docSnap.id, ...docSnap.data() } as T
    }
    return null
  }

  async update(
    docRef: DocumentReference<DocumentData>,
    data: Partial<Omit<T, 'docId' | 'createdAt'>>,
  ): Promise<void> {
    await updateDoc(docRef, { ...data, updatedAt: this.getNow() })
  }

  async delete(docRef: DocumentReference<DocumentData>): Promise<void> {
    await deleteDoc(docRef)
  }

  async getAll(options: QueryOptions = {}, collectionPath?: string): Promise<T[]> {
    const colRef = this.getCollectionRef(collectionPath)
    const constraints = this.buildQueryConstraints(options)
    const q = query(colRef, ...constraints)
    const snapshot = await getDocs(q)
    if (snapshot.empty) return []
    return snapshot.docs.map((d) => ({ docId: d.id, ...d.data() })) as T[]
  }

  private buildQueryConstraints(options: QueryOptions): QueryConstraint[] {
    const constraints: QueryConstraint[] = []
    if (options.where) {
      options.where.forEach(({ field, operator, value }) => {
        constraints.push(where(field, operator, value))
      })
    }
    if (options.orderBy) {
      options.orderBy.forEach(({ field, direction }) => {
        constraints.push(orderBy(field, direction))
      })
    }
    if (options.limit) constraints.push(limit(options.limit))
    if (options.startAfter) constraints.push(startAfter(options.startAfter))
    return constraints
  }

  getNow(): Timestamp {
    return Timestamp.now()
  }
}

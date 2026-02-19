import type { QueryDocumentSnapshot, Timestamp, WhereFilterOp } from 'firebase/firestore'

export interface BaseEntity {
  docId?: string
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

export interface QueryOptions {
  limit?: number
  orderBy?: Array<{ field: string; direction: 'asc' | 'desc' }>
  where?: Array<{ field: string; operator: WhereFilterOp; value: string | number | boolean }>
  startAfter?: QueryDocumentSnapshot
}

export interface PaginatedResult<T> {
  data: T[]
  lastDoc?: QueryDocumentSnapshot
  hasMore: boolean
  count?: number
}

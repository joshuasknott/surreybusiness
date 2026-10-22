import { makeFunctionReference } from 'convex/server';

/**
 * Public committee data returned by the shared Surrey societies Convex
 * deployment. The database and function implementation live in surreyai;
 * this repository only consumes the stable public query contract.
 */
export type PublicCommitteeMember = {
  _id: string;
  _creationTime: number;
  societyId: string;
  name: string;
  role: string;
  bio?: string;
  image?: string;
  imageStorageId?: string;
  imageUrl: string | null;
  email?: string;
  linkedIn?: string;
  displayOrder: number;
  isActive: boolean;
};

export const committeeListActiveRef = makeFunctionReference<
  'query',
  { societySlug: string },
  PublicCommitteeMember[]
>('committee:listActive');

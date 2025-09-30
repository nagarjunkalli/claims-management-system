export enum ClaimStatus {
  SUBMITTED = 'SUBMITTED',
  IN_REVIEW = 'IN_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CLOSED = 'CLOSED'
}

export interface Claim {
  id: number;
  title: string;
  description: string;
  amount: number;
  status: ClaimStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClaimPayload {
  title: string;
  description: string;
  amount: number;
}


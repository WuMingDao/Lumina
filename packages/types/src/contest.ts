/**
 * Contest scoring modes
 */
export enum ContestMode {
  ACM = "ACM", // First AC wins, penalty for wrong submissions
  OI = "OI", // Partial scoring, no penalty
  IOI = "IOI", // Best score per problem, partial scoring
}

/**
 * Contest visibility
 */
export enum ContestVisibility {
  PUBLIC = "PUBLIC",
  PRIVATE = "PRIVATE",
  PASSWORD = "PASSWORD",
}

/**
 * Contest status
 */
export enum ContestStatus {
  UPCOMING = "UPCOMING",
  RUNNING = "RUNNING",
  FROZEN = "FROZEN",
  ENDED = "ENDED",
}

/**
 * Base contest interface
 */
export interface Contest {
  id: string;
  title: string;
  slug: string;
  description: string;
  rules: string;
  startTime: Date;
  endTime: Date;
  freezeTime?: Date;
  mode: ContestMode;
  visibility: ContestVisibility;
  allowRegistration: boolean;
  registrationDeadline?: Date;
  maxParticipants?: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Contest problem (problem in contest context)
 */
export interface ContestProblem {
  id: string;
  contestId: string;
  problemId: string;
  label: string; // A, B, C, ...
  score: number;
  order: number;
  color?: string;
}

/**
 * Contest participant
 */
export interface ContestParticipant {
  id: string;
  contestId: string;
  userId: string;
  registeredAt: Date;
  isVirtual: boolean;
  virtualStartTime?: Date;
}

/**
 * Problem result in standings
 */
export interface ProblemResult {
  problemLabel: string;
  score: number;
  penalty: number; // minutes
  attempts: number;
  isFirstSolve: boolean;
  solvedAt?: Date;
}

/**
 * Contest standing entry
 */
export interface ContestStanding {
  rank: number;
  userId: string;
  username: string;
  totalScore: number;
  totalPenalty: number;
  solvedCount: number;
  problemResults: Record<string, ProblemResult>;
  lastAcceptedAt?: Date;
}

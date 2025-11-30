/**
 * Supported programming languages
 */
export enum Language {
  C = "C",
  CPP = "CPP",
  JAVA = "JAVA",
  PYTHON = "PYTHON",
  JAVASCRIPT = "JAVASCRIPT",
}

/**
 * Submission status
 */
export enum SubmissionStatus {
  PENDING = "PENDING",
  JUDGING = "JUDGING",
  ACCEPTED = "ACCEPTED",
  WRONG_ANSWER = "WRONG_ANSWER",
  TIME_LIMIT_EXCEEDED = "TIME_LIMIT_EXCEEDED",
  MEMORY_LIMIT_EXCEEDED = "MEMORY_LIMIT_EXCEEDED",
  RUNTIME_ERROR = "RUNTIME_ERROR",
  COMPILE_ERROR = "COMPILE_ERROR",
  SYSTEM_ERROR = "SYSTEM_ERROR",
}

/**
 * Individual test case result
 */
export interface TestCaseResult {
  testCaseId: string;
  status: SubmissionStatus;
  time: number; // milliseconds
  memory: number; // KB
  output?: string; // First N chars if wrong
}

/**
 * Base submission interface
 */
export interface Submission {
  id: string;
  problemId: string;
  userId: string;
  language: Language;
  code: string;
  status: SubmissionStatus;
  score: number; // 0-100
  time: number; // max time in ms
  memory: number; // max memory in KB
  compileMessage?: string;
  results: TestCaseResult[];
  createdAt: Date;
  judgedAt?: Date;
}

/**
 * Submission creation input
 */
export interface CreateSubmissionInput {
  problemId: string;
  language: Language;
  code: string;
}

/**
 * Submission list item (summary)
 */
export interface SubmissionListItem {
  id: string;
  problemId: string;
  problemTitle: string;
  userId: string;
  username: string;
  language: Language;
  status: SubmissionStatus;
  time: number;
  memory: number;
  score: number;
  createdAt: Date;
}

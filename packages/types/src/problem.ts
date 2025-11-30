/**
 * Problem difficulty levels
 */
export enum ProblemDifficulty {
  EASY = "EASY",
  MEDIUM = "MEDIUM",
  HARD = "HARD",
}

/**
 * Sample test case (visible to users)
 */
export interface SampleCase {
  input: string;
  output: string;
}

/**
 * Base problem interface
 */
export interface Problem {
  id: string;
  title: string;
  slug: string;
  description: string;
  inputFormat: string;
  outputFormat: string;
  samples: SampleCase[];
  hint?: string;
  source?: string;
  difficulty: ProblemDifficulty;
  timeLimit: number; // milliseconds
  memoryLimit: number; // MB
  isPublic: boolean;
  acceptedCount: number;
  submissionCount: number;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Problem creation input
 */
export interface CreateProblemInput {
  title: string;
  description: string;
  inputFormat: string;
  outputFormat: string;
  samples: SampleCase[];
  hint?: string;
  source?: string;
  difficulty: ProblemDifficulty;
  timeLimit?: number;
  memoryLimit?: number;
}

/**
 * Problem list item (summary)
 */
export interface ProblemListItem {
  id: string;
  title: string;
  slug: string;
  difficulty: ProblemDifficulty;
  acceptedCount: number;
  submissionCount: number;
  tags: string[];
}

/**
 * Tag interface
 */
export interface Tag {
  id: string;
  name: string;
  slug: string;
  color: string;
  problemCount: number;
}

/**
 * Test case (hidden from users)
 */
export interface TestCase {
  id: string;
  problemId: string;
  input: string;
  expectedOutput: string;
  isExample: boolean;
  score: number;
  order: number;
}

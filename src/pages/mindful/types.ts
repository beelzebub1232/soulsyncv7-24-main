
export interface MindfulnessStep {
  title: string;
  instruction: string;
  duration: number;
}

export interface MindfulnessExerciseType {
  id: string;
  name: string;
  description: string;
  duration: number;
  focus: string;
  color: string;
  steps: MindfulnessStep[];
}

export interface BreathingExerciseType {
  id: string;
  name: string;
  description: string;
  duration: number;
  difficulty?: string;
  breathPattern: BreathPattern;
  color?: string;
  benefits?: string[];
}

export interface BreathPattern {
  inhale: number;
  hold1?: number;
  exhale: number;
  hold2?: number;
}

export interface ProgressLogItem {
  id: string;
  date: string;
  exerciseId: string;
  exerciseType: "breathing" | "mindfulness";
  duration: number;
  completed?: boolean;
}

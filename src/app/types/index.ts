export interface Emotion {
  name: string;
  intensity: number;
}

export interface Thought {
  text: string;
  beliefLevel: number;
}

export interface Event {
  id: string;
  date: string;
  situation: string;
  emotions: Emotion[];
  automaticThoughts: Thought[];
  rationalThoughts: Thought[];
  reevaluatedEmotions: Emotion[];
  reevaluatedThoughts: Thought[];
  archived: boolean;
  cognitiveDistortions?: string[];
}

export interface StressRecord {
  id: string;
  date: string;
  level: number;
}

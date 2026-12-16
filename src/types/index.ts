export interface HistoryPeriod {
  slug: string;
  name: string;
  years: string;
  shortDesc: string;
  description: string;
  highlights: string[];
  tone: 'hong' | 'vang' | 'xanh' | 'tim';
  image?: string;
}

export interface HistoricalFigure {
  slug: string;
  name: string;
  title: string;
  years: string;
  era: string;
  shortDesc: string;
  description: string;
  quote?: string;
  image?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  era: string;
}

export interface MuseumItem {
  id: string;
  name: string;
  origin: string;
  period: string;
  description: string;
  category: 'Hiện vật' | 'Di tích' | 'Tư liệu' | 'Nghệ thuật';
  tone: 'hong' | 'vang' | 'xanh' | 'tim';
  image?: string;
}

export interface Lesson {
  id: string;
  title: string;
  period: string;
  level: 'Cơ bản' | 'Nâng cao';
  duration: string;
  description: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

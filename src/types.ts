/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AITool {
  id: string;
  name: string;
  logo: string; // Used to determine icon styling/emoji/or specific layout icon
  category: 'teaching' | 'assessment' | 'presentation' | 'design' | 'image-generation' | 'video-generation' | 'audio' | 'research' | 'documents';
  description: string;
  bestFor: string;
  pricing: 'Free' | 'Freemium' | 'Paid';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  pros: string[];
  cons: string[];
  tutorial: string;
  videoPlaceholder: string;
  readyPrompts: string[];
  launchUrl: string;
  isBookmarked?: boolean;
}

export interface Prompt {
  id: string;
  title: string;
  category: 'Lesson Plan' | 'Question Paper' | 'Presentation' | 'Homework' | 'Reports' | 'Teaching Activities' | 'Administration' | 'Certificate' | 'Notice';
  promptText: string;
  isBookmarked?: boolean;
  recommendedTool: string;
  recommendedToolId: string;
}

export interface CurriculumChapter {
  id: string;
  title: string;
  outcomes: string[];
  resources: string[];
  teachingGuide: string;
  assessmentGuide: string;
}

export interface CurriculumSubject {
  id: string;
  name: string;
  chapters: CurriculumChapter[];
}

export interface CurriculumClass {
  id: string;
  name: string; // e.g. "Class 9"
  subjects: CurriculumSubject[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  lessonsCount: number;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  modules: {
    id: string;
    title: string;
    content: string;
    duration: string;
  }[];
}

export interface AIUpdate {
  id: string;
  title: string;
  category: 'New AI Tool' | 'AI News' | 'Education AI' | 'Feature Update';
  date: string;
  summary: string;
  content: string;
  readTime: string;
  imageUrl?: string;
}

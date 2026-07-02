/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course } from '../types';

export const COURSES_DATA: Course[] = [
  {
    id: 'course-ai-basics',
    title: 'AI Fundamentals for Contemporary Educators',
    category: 'AI Basics',
    lessonsCount: 4,
    duration: '2 Hours',
    difficulty: 'Beginner',
    description: 'Learn the essentials of Generative AI, how Large Language Models (LLMs) work, and how they can be used responsibly in the Nepalese educational ecosystem.',
    modules: [
      {
        id: 'cb-m1',
        title: 'Module 1: What is Generative AI?',
        content: 'Generative Artificial Intelligence refers to models that can create new text, images, audio, or code based on training data. Unlike traditional AI that analyzes, Generative AI predicts the next most logical token (word/pixel) based on your prompt. In education, this acts as an infinite creative sandbox.',
        duration: '25 min'
      },
      {
        id: 'cb-m2',
        title: 'Module 2: LLMs in the Classroom',
        content: 'Large Language Models (like GPT-4, Claude, or Gemini) are trained on massive textual databases. They understand sentence structures, pedagogical theories, and academic subjects. They are excellent assistants for drafting curriculum, brainstorming creative activities, and translating between languages.',
        duration: '30 min'
      },
      {
        id: 'cb-m3',
        title: 'Module 3: Understanding AI Hallucinations',
        content: 'AI models do not possess true self-awareness; they operate on probabilities. Occasionally, they generate facts, historical events, or math answers that look plausible but are entirely incorrect—called "Hallucinations." As educators, we must ALWAYS verify AI output before presenting it to our students.',
        duration: '30 min'
      },
      {
        id: 'cb-m4',
        title: 'Module 4: Ethical Guidelines and Student Policy',
        content: 'Incorporate AI as a learning guide rather than a shortcut. Teach students to cite AI assistance, understand the bias present in western datasets, and establish transparent rules for when AI can and cannot be used in essays or project work.',
        duration: '35 min'
      }
    ]
  },
  {
    id: 'course-prompt-eng',
    title: 'Professional Prompt Engineering for Teachers',
    category: 'Prompt Engineering',
    lessonsCount: 5,
    duration: '3 Hours',
    difficulty: 'Intermediate',
    description: 'Master the art of crafting highly precise instructions to extract pristine educational plans, assessments, and feedback from conversational AI models.',
    modules: [
      {
        id: 'pe-m1',
        title: 'Module 1: The Role, Task, Format, Context (RTFC) Framework',
        content: 'The secret to professional prompts is structure. Use the RTFC model: \n- **Role**: Define who the AI is (e.g., "Act as an expert primary school science coordinator").\n- **Task**: Describe exactly what to build ("Create a 45-minute lesson plan on pressure").\n- **Format**: Specify the layout ("Write in bullet points under clear headings").\n- **Context**: State the target audience and constraints ("For Class 8 students with no technology in the room").',
        duration: '35 min'
      },
      {
        id: 'pe-m2',
        title: 'Module 2: Differentiating Text with Few-Shot Prompts',
        content: 'Few-Shot prompting involves providing the AI with 1 or 2 concrete examples of the style, tone, and depth you want before asking it to write. This is perfect for generating matching reading levels or custom exam questions.',
        duration: '30 min'
      },
      {
        id: 'pe-m3',
        title: 'Module 3: Designing Effective Evaluation Rubrics',
        content: 'Construct prompts that ask the AI to generate tabular analytical rubrics (with columns for Criteria, Excellent, Satisfactory, and Needs Improvement). Ensure to specify local curriculum benchmarks.',
        duration: '40 min'
      }
    ]
  },
  {
    id: 'course-image-gen',
    title: 'Visual Asset Creation & Image AI',
    category: 'Image Generation',
    lessonsCount: 3,
    duration: '1.5 Hours',
    difficulty: 'Intermediate',
    description: 'Learn how to generate child-friendly flashcards, modern classroom posters, science diagrams, and historical illustrations with precise prompts.',
    modules: [
      {
        id: 'ig-m1',
        title: 'Module 1: Intro to Educational Graphic Prompts',
        content: 'Learn how to describe visual styles like "watercolor storybook", "claymation 3D", "minimalist flat vector icon", or "chalk board drawing" to keep classroom slides consistent and visually engaging.',
        duration: '30 min'
      },
      {
        id: 'ig-m2',
        title: 'Module 2: Generating Images with Readable Text',
        content: 'Discover how to use Ideogram AI to put accurate typography directly on your graphic flashcards or notices, bypassing manual graphic editing tools completely.',
        duration: '30 min'
      }
    ]
  }
];

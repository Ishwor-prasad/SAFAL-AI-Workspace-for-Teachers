/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Prompt } from '../types';

export const PROMPTS_DATA: Prompt[] = [
  // --- LESSON PLAN ---
  {
    id: 'pr-lp-1',
    title: '5E Constructivist Science Lesson Plan',
    category: 'Lesson Plan',
    promptText: 'Act as a Senior Pedagogy Consultant and experienced science teacher. Create a comprehensive 45-minute lesson plan for Class [Class_Number] on the topic of "[Topic]" aligned with Nepal’s Curriculum Development Centre (CDC) standards. Write the lesson plan using the constructivist 5E Instructional Model (Engage, Explore, Explain, Elaborate, Evaluate). For the "Engage" phase, include an interesting, low-cost real-world hook or demonstration. For "Explore", design an active student-centric group activity. Provide clear teacher scripts, expected student misconceptions, and a rubric for final evaluation. Keep the tone inspiring and hands-on.',
    recommendedTool: 'Google Gemini',
    recommendedToolId: 'gemini'
  },
  {
    id: 'pr-lp-2',
    title: 'Differentiated Literature Lesson',
    category: 'Lesson Plan',
    promptText: 'I am teaching a diverse class of [Grade_Level] students a unit on "[Story_or_Poem_Title]". I have students who struggle with reading comprehension, some who are right on grade level, and a few advanced readers. Please create a lesson plan that uses tiered instruction: Tier 1 (supported reading, basic plot questions, visual vocabulary matching), Tier 2 (on-level analysis, character motivation charts), and Tier 3 (advanced analytical essay prompt, looking at underlying motifs). Provide 3 distinct reading passage lengths and matching discussion worksheets.',
    recommendedTool: 'Anthropic Claude',
    recommendedToolId: 'claude'
  },

  // --- QUESTION PAPER ---
  {
    id: 'pr-qp-1',
    title: 'Bloom’s Taxonomy Assessment Creator',
    category: 'Question Paper',
    promptText: 'Create a comprehensive [Total_Marks]-mark terminal exam paper for Class [Grade_Level] "[Subject]" on the chapter "[Chapter_Name]" following Nepal CDC blueprints. Divide the assessment into three cognitive levels based on Bloom’s Taxonomy: 1. Remember and Understand (30% - MCQs and short fill-in-the-blanks), 2. Apply and Analyze (40% - structured short answer questions, practical calculations/scenarios), 3. Evaluate and Create (30% - critical thinking essay questions requiring synthesis and judgment). Include a complete and detailed marking scheme, exact correct answers, and ideal student essay points for grading.',
    recommendedTool: 'Google Gemini',
    recommendedToolId: 'gemini'
  },
  {
    id: 'pr-qp-2',
    title: 'High-Quality MCQ Bank with Distractor Explanations',
    category: 'Question Paper',
    promptText: 'Generate a bank of 10 high-quality Multiple Choice Questions (MCQs) for Class [Grade] [Subject] covering "[Topic]". For each question, provide: A) The question stem (which must be clear and avoid "none of the above" or "all of the above"), B) Four plausible options (1 correct, 3 logical distractors based on common student errors), C) The correct answer key, and D) A detailed explanation of why the correct option is right and WHY each distractor is wrong, so I can use it for diagnostic review.',
    recommendedTool: 'OpenAI ChatGPT',
    recommendedToolId: 'chatgpt'
  },

  // --- PRESENTATION ---
  {
    id: 'pr-pres-1',
    title: 'Visual Slide Deck Outline and Speaker Notes',
    category: 'Presentation',
    promptText: 'Act as a professional educational slide designer. I need to create a [Number_of_Slides]-slide presentation to introduce Class [Grade] to the topic "[Topic]". For each slide, write: A) Slide Title, B) Proposed visual layout or graphic recommendation (e.g. "show a split comparison layout", "diagram of the sun"), C) Clear, concise bullet points (max 3, using active verbs, keeping text density low), and D) An engaging 100-word spoken script for the teacher (Speaker Notes) that expands on the slide bullets with interactive questions to ask the audience.',
    recommendedTool: 'Gamma App',
    recommendedToolId: 'gamma'
  },

  // --- HOMEWORK ---
  {
    id: 'pr-hw-1',
    title: 'Real-World Family Connection Homework',
    category: 'Homework',
    promptText: 'Design an interactive, real-world homework activity for Grade [Grade] students learning "[Topic]" in their [Subject] class. Instead of standard rote worksheet practice, create an assignment called a "Family Interview and Household Exploration" where students must: 1. Locate 3 examples of [Topic] in their own house or neighborhood, 2. Ask their parents or guardians 2 interview questions about how they use [Topic] in their daily life or profession, and 3. Write a short 3-sentence summary of their findings. Include a simple self-reflection checkbox at the bottom.',
    recommendedTool: 'OpenAI ChatGPT',
    recommendedToolId: 'chatgpt'
  },

  // --- REPORTS ---
  {
    id: 'pr-rep-1',
    title: 'Constructive Student Report Card Comments',
    category: 'Reports',
    promptText: 'Help me write 5 distinct, highly professional, and growth-minded report card comments for my Grade [Grade] students in [Subject]. I want comments that follow this structure: [Strength of student] + [Specific area they can focus on to improve] + [Encouraging concluding sentence]. Write comments for these 5 types of students: 1) The quiet high-achiever, 2) The enthusiastic participant who struggles with homework deadlines, 3) The student who is weak in calculations but works very hard, 4) The highly social student who gets easily distracted, and 5) The student who has shown massive improvement over this term.',
    recommendedTool: 'Anthropic Claude',
    recommendedToolId: 'claude'
  },

  // --- TEACHING ACTIVITIES ---
  {
    id: 'pr-act-1',
    title: 'Kinesthetic and Collaborative Group Games',
    category: 'Teaching Activities',
    promptText: 'Design 3 low-prep, highly collaborative classroom games or simulations to teach Grade [Grade] students the concept of "[Topic]" in [Subject]. The activities must require NO technology, use items commonly found in a typical Nepali classroom (like chalk, notebooks, waste papers, or benches), take exactly 15 minutes, and encourage 100% student movement and oral discussion. For each game, outline: Name, Setup, Rules, Teacher Facilitator role, and 3 debrief questions.',
    recommendedTool: 'Google Gemini',
    recommendedToolId: 'gemini'
  },

  // --- ADMINISTRATION ---
  {
    id: 'pr-adm-1',
    title: 'School Event Coordination Plan',
    category: 'Administration',
    promptText: 'Draft a complete coordination project plan and timeline for organizing a school-wide "[Event_Name]" (e.g., Science Fair, Math Olympiad, Cultural Day) in our secondary school. Break down the tasks into 4 chronological phases: 1. Planning and Budgeting (4 weeks prior), 2. Execution and Class Preparation (2 weeks prior), 3. Event Day Roles and Logistics (Registration, Sound, Seating, Judges), and 4. Post-event cleanup and Certificates. Create a checklist format for committees.',
    recommendedTool: 'OpenAI ChatGPT',
    recommendedToolId: 'chatgpt'
  },

  // --- CERTIFICATE ---
  {
    id: 'pr-cert-1',
    title: 'Creative Student Award Title Generator',
    category: 'Certificate',
    promptText: 'I want to award every student in my Grade [Grade] classroom a personalized certificate at the end of the year, celebrating their unique positive character traits or academic triumphs. Generate 15 distinct, positive, and highly creative award titles (e.g. "The Curiosity Catalyst Award" for the student who always asks great questions, "The Quiet Anchor Award" for the reliable, calm helper, "The Mathematical Explorer Award"). For each title, write a 1-sentence description that explains what makes a student qualify for it.',
    recommendedTool: 'Canva Design',
    recommendedToolId: 'canva'
  },

  // --- NOTICE ---
  {
    id: 'pr-not-1',
    title: 'Clear Parent Notice for Field Trip',
    category: 'Notice',
    promptText: 'Draft an official, highly clear, and polite Parent Notice to be printed and shared in our school Viber group, announcing an upcoming educational field trip for Grade [Grade] students to [Location] on [Date]. Include clear sections for: 1. Educational objective (why we are going), 2. Departure and Return times, 3. Dress code and items to carry (water bottle, lunchbox, diary), 4. Cost and deadline for submission, and 5. A parent consent slip outline. Keep the tone warm, welcoming, and emphasizing safety.',
    recommendedTool: 'OpenAI ChatGPT',
    recommendedToolId: 'chatgpt'
  }
];

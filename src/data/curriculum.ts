/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CurriculumClass } from '../types';

export const NEPAL_CURRICULUM_DATA: CurriculumClass[] = [
  {
    id: 'class-9',
    name: 'Class 9',
    subjects: [
      {
        id: 'science-9',
        name: 'Science & Technology',
        chapters: [
          {
            id: 'c9-sci-1',
            title: 'Chapter 1: Force (बल)',
            outcomes: [
              'Understand and define gravitational force, gravity, and acceleration due to gravity (g).',
              'Calculate gravitational force using Newton’s universal law of gravitation.',
              'Explain factors affecting the value of acceleration due to gravity (g).',
              'Differentiate between mass and weight, and understand weightlessness.'
            ],
            resources: [
              'CDC Science Class 9 Textbook PDF',
              'Gravity simulation model (PhET Interactive)',
              'Chalkboard illustrations of planetary bodies'
            ],
            teachingGuide: 'Begin by dropping a feather and a small stone from the same height in the classroom. Lead into a discussion on air resistance vs. gravity. Show the PhET "Gravity Force Lab" simulation. Ask students to calculate their own weight on Mars and the Moon based on gravity differences.',
            assessmentGuide: 'Conduct a 15-mark quiz on Newton’s law calculations. Assign a homework task asking students to list 3 scenarios where weightlessness is experienced in space and explain why.'
          },
          {
            id: 'c9-sci-2',
            title: 'Chapter 2: Classification of Living Beings (जीवहरूको वर्गीकरण)',
            outcomes: [
              'Explain the five-kingdom system of classification (Monera, Protista, Fungi, Plantae, Animalia).',
              'State the main characteristics and examples of major phyla in the animal kingdom.',
              'Classify local plants and animals found in Nepal’s ecosystems into their respective taxonomic divisions.'
            ],
            resources: [
              'Ecosystem species catalog of Nepal (Dept of National Parks)',
              'Microscopic slides of amoeba, paramecium, and spirogyra',
              'Classification flashcards'
            ],
            teachingGuide: 'Organize a school garden biodiversity walk. Have students collect photographs of 3 plants and 3 animals, then research and classify them down to their Phylum/Class. Use flashcards for active group testing.',
            assessmentGuide: 'Evaluate based on a group project portfolio. Administer a diagrammatic quiz where students label parts of a typical fungi and identify its kingdom characteristics.'
          }
        ]
      },
      {
        id: 'math-9',
        name: 'Mathematics',
        chapters: [
          {
            id: 'c9-math-1',
            title: 'Chapter 1: Sets (समूह)',
            outcomes: [
              'Understand, describe, and find subsets of a set.',
              'Represent intersection, union, complement, and difference of sets using Venn diagrams.',
              'Solve practical verbal word problems involving two sets in local context.'
            ],
            resources: [
              'CDC Math Class 9 Textbook Chapter 1',
              'Venn diagram templates and circular cutout tools'
            ],
            teachingGuide: 'Create active class sets based on student preferences (e.g., Set A = students who like momo, Set B = students who like chowmein). Physically arrange students on the floor using large chalk circles to demonstrate intersections and unions.',
            assessmentGuide: 'Give a 10-mark worksheet featuring 5 verbal word problems based on local school census numbers (e.g., sports preferences).'
          }
        ]
      },
      {
        id: 'english-9',
        name: 'English',
        chapters: [
          {
            id: 'c9-eng-1',
            title: 'Chapter 1: Giving Opinions and Expressing Agreement',
            outcomes: [
              'Express personal opinions on social issues, school topics, and technology.',
              'Agree and disagree politely using standard phrases (e.g., "I see your point, but...", "I totally agree").',
              'Read and analyze essays expressing diverse perspectives.'
            ],
            resources: [
              'Grade 9 English Unit 1 Student Reader',
              'Audio recordings of polite debates'
            ],
            teachingGuide: 'Write controversial school topics on the board (e.g., "Should mobile phones be allowed in class?"). Divide students into pairs and hand them "Polite Disagreement Phrase Sheets". Run a structured debate rotation.',
            assessmentGuide: 'Assess based on oral participation rubrics (pronunciation, politeness, logic). Assign a 150-word opinion paragraph homework.'
          }
        ]
      }
    ]
  },
  {
    id: 'class-10',
    name: 'Class 10',
    subjects: [
      {
        id: 'science-10',
        name: 'Science & Technology',
        chapters: [
          {
            id: 'c10-sci-1',
            title: 'Chapter 1: Heredity & Evolution (वंशानुक्रम र विकास)',
            outcomes: [
              'Describe the structure of DNA and RNA and explain the role of chromosomes.',
              'Understand and apply Mendel’s laws of inheritance (Law of Dominance, Law of Segregation).',
              'Construct and calculate genotypes/phenotypes using Punnett Squares for monohybrid crosses.'
            ],
            resources: [
              'Punnett Square worksheets',
              'Bead-model kits for chromosome demonstration',
              'CDC Class 10 Biology text resource'
            ],
            teachingGuide: 'Demonstrate dominant traits using a student survey (e.g., tongue rolling, free earlobes). Have students construct Punnett squares of pea plants in their notebooks to predict color outcomes.',
            assessmentGuide: 'Grade a 20-minute Punnett square test. Review student notebooks for accuracy in drawing double-helix DNA structures.'
          }
        ]
      },
      {
        id: 'social-10',
        name: 'Social Studies',
        chapters: [
          {
            id: 'c10-soc-1',
            title: 'Chapter 1: History of Nepal & Unification',
            outcomes: [
              'Analyze the historical conditions of Nepal before unification (Baise and Chaubise Rajyas).',
              'Explain the stages and key battles of King Prithvi Narayan Shah’s unification campaign.',
              'Critically evaluate the cultural and geopolitical consequences of unification.'
            ],
            resources: [
              'Historical Maps of 18th century Nepal',
              'Biographical texts on Prithvi Narayan Shah'
            ],
            teachingGuide: 'Project historical maps of the Baise and Chaubise principalities. Conduct a chronological timeline jigsaw activity where students represent different battles (Nuwakot, Kirtipur, Kathmandu Valley).',
            assessmentGuide: 'Assign a 300-word critical essay comparing pre-unification fragmented states with the unified nation. Use a historical accuracy and source analysis rubric.'
          }
        ]
      }
    ]
  },
  {
    id: 'class-8',
    name: 'Class 8',
    subjects: [
      {
        id: 'science-8',
        name: 'Science & Technology',
        chapters: [
          {
            id: 'c8-sci-1',
            title: 'Chapter 1: Pressure (चाप)',
            outcomes: [
              'Define pressure and express its SI unit (Pascal).',
              'Understand and state Pascal’s Law and its practical application in hydraulic machines.',
              'Explain atmospheric pressure and demonstrate the working of a syringe or water pump.'
            ],
            resources: [
              'Syringe and plastic tubing setups',
              'Classroom demonstration water jars'
            ],
            teachingGuide: 'Bring two medical syringes connected by water-filled plastic tubes. Have students press one and watch the other rise to experience hydraulic transmission physically. Explain how brakes work in buses.',
            assessmentGuide: 'Evaluate using a short homework test with 3 calculation problems on liquid pressure and a diagrammatic drawing of a hydraulic press.'
          }
        ]
      }
    ]
  }
];

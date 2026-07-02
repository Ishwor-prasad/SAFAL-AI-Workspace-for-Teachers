/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AITool } from '../types';

export const AI_TOOLS_DATA: AITool[] = [
  // --- TEACHING ---
  {
    id: 'gemini',
    name: 'Google Gemini',
    logo: 'Sparkles',
    category: 'teaching',
    description: 'Google’s advanced conversational AI, exceptionally skilled at generating structured lesson plans, explaining complex topics with multiple teaching methodologies, and integrating with Google Workspace.',
    bestFor: 'Creating highly interactive lesson plans, standard-aligned lesson materials, and real-world analogies for complex science/math concepts.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'Incredible speed and accuracy',
      'Excellent support for Nepali translation and local context',
      'Up-to-date search grounding with Google Search',
      'Integration with Google Docs, Slides, and Drive'
    ],
    cons: [
      'Advanced models require Gemini Advanced subscription',
      'Code formatting can sometimes be inconsistent'
    ],
    tutorial: 'Type your teaching curriculum directly into Gemini and ask it to structure a 45-minute lesson plan according to the 5E instructional model (Engage, Explore, Explain, Elaborate, Evaluate). Ask it to include active learning strategies suited for large classrooms.',
    videoPlaceholder: 'How to use Google Gemini to save 10 hours of lesson planning every single week.',
    readyPrompts: [
      'Act as an expert high school Science teacher in Nepal. Create a 45-minute lesson plan for Class 9 on "Force and Motion" following the CDC curriculum guidelines. Include 3 hands-on classroom activities requiring zero cost materials, and 5 conceptual check-for-understanding questions.',
      'Explain the concept of Photosynthesis to a Class 6 student using a highly engaging, local Nepali farming analogy. Avoid heavy jargon and focus on the relationship between leaves, soil, and the sun.'
    ],
    launchUrl: 'https://gemini.google.com'
  },
  {
    id: 'chatgpt',
    name: 'OpenAI ChatGPT',
    logo: 'MessageSquareText',
    category: 'teaching',
    description: 'The world’s most famous conversational AI. ChatGPT is a highly versatile teacher assistant that excels at writing model essays, drafting complex email updates, summarizing educational reports, and creating personalized student feedback.',
    bestFor: 'Differentiating learning materials, drafting professional administrative communications, and simulating interactive roleplay debates for students.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'Massive knowledge base and strong deductive reasoning',
      'Extensive library of pre-made custom GPTs for teachers',
      'Excellent formatting and code-generation output',
      'Easy to share chat links directly with students or colleagues'
    ],
    cons: [
      'Free tier has limits on GPT-4o usage and image generation',
      'Occasional connection timeouts during high traffic times'
    ],
    tutorial: 'Use ChatGPT to differentiate a single text for 3 distinct reading levels (struggling, on-level, and advanced). Copy the text, specify the target grade levels, and ask it to adjust vocabulary while keeping core learning facts intact.',
    videoPlaceholder: 'Supercharging classroom differentiation with customized ChatGPT reading levels.',
    readyPrompts: [
      'I have a short reading passage about climate change. Please rewrite it into three versions: Version A for a student reading at a Class 4 level (simple sentences, bolded vocabulary), Version B for Class 7 (on-level), and Version C for Class 9 (advanced, with critical thinking discussion questions).',
      'Draft a warm, professional, and reassuring email to a parent explaining that their child is highly creative but needs to focus on completing math homework on time. Offer 2 concrete, supportive action steps they can take at home.'
    ],
    launchUrl: 'https://chatgpt.com'
  },
  {
    id: 'claude',
    name: 'Anthropic Claude',
    logo: 'BookOpen',
    category: 'teaching',
    description: 'Anthropic’s Claude is celebrated for its natural, nuanced writing style and high-capacity safety protocols. It acts as an incredibly thoughtful pedagogical partner that excels at grading essays, providing constructive feedback, and drafting poetic or narrative pieces.',
    bestFor: 'Providing extensive, empathetic, qualitative grading feedback and writing beautiful educational narratives or stories.',
    pricing: 'Freemium',
    difficulty: 'Intermediate',
    pros: [
      'Very natural, warm, and highly human-like writing tone',
      'Massive context window—upload entire textbooks or syllabus guidelines',
      'Exceptional performance at qualitative feedback and essay analysis',
      'Great for complex reasoning tasks and curriculum design'
    ],
    cons: [
      'Very strict rate limits on the free tier',
      'Does not have a built-in search engine for real-time web news'
    ],
    tutorial: 'Upload a rubric and a student’s essay draft into Claude. Ask Claude to act as a highly supportive, growth-oriented teacher. Have it outline 2 major strengths of the essay and 3 precise areas of improvement, matched directly to the rubric categories.',
    videoPlaceholder: 'How Claude provides empathetic, detailed feedback on student essays.',
    readyPrompts: [
      'Here is an essay written by a Grade 8 student about "The Importance of Tourism in Nepal". Analyze this essay against standard grammar, organization, and argumentative writing metrics. Write a growth-minded feedback note directly to the student, highlighting their excellent use of local descriptions, and giving them specific guidance on how to strengthen their thesis statement.',
      'Write an engaging 500-word historical fiction story about a student living in Kathmandu during the ancient Licchavi period to help Grade 7 Social Studies students understand ancient Nepali culture, trade, and daily life.'
    ],
    launchUrl: 'https://claude.ai'
  },
  {
    id: 'notebooklm',
    name: 'Google NotebookLM',
    logo: 'Notebook',
    category: 'research',
    description: 'An AI-powered research and note-taking assistant by Google that relies strictly on the documents you upload. It creates instant summaries, structures study guides, and generates a stunning dual-speaker audio podcast discussing your materials.',
    bestFor: 'Transforming dense teacher guides, textbooks, or research PDFs into study guides, interactive quizzes, and lifelike audio summaries.',
    pricing: 'Free',
    difficulty: 'Intermediate',
    pros: [
      'Completely free with zero subscription walls',
      'Zero hallucinations because it is grounded 100% in your uploaded source files',
      'Generates a mind-blowing, professional English audio podcast discussing your files',
      'Creates instant glossaries, FAQs, and topic study outlines'
    ],
    cons: [
      'You must upload high-quality source documents to get good results',
      'Currently does not output formatted slides or direct presentation files'
    ],
    tutorial: 'Upload your Nepalese curriculum PDF or a specific chapter from a school textbook. Once uploaded, click "Generate Audio Overview" to hear a highly engaging, natural discussion between two AI speakers. Use the FAQ generator to instantly create a study sheet.',
    videoPlaceholder: 'How to turn a 50-page curriculum PDF into a 10-minute educational podcast.',
    readyPrompts: [
      'Generate a comprehensive Study Guide from my uploaded textbook chapter. The guide should include a list of 10 key terms with definitions, 5 essential concept summaries, and a 10-question self-assessment with an answer key.',
      'Using only the uploaded curriculum PDF, create a classroom syllabus for Class 9 Computer Science. Break down the year into 4 terms, mapping specific chapters to the required learning hours.'
    ],
    launchUrl: 'https://notebooklm.google.com'
  },

  // --- ASSESSMENT ---
  {
    id: 'quizizz',
    name: 'Quizizz AI',
    logo: 'CheckSquare',
    category: 'assessment',
    description: 'An interactive, game-based learning platform that lets teachers create multiplayer quizzes, interactive lessons, and custom homework. Its built-in AI can instantly convert YouTube videos, websites, or textbook passages into full quizzes.',
    bestFor: 'Creating gamified formative assessments, rapid lesson reviews, and interactive digital worksheets.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'Highly engaging, colorful game formats that students absolutely love',
      'Real-time student performance tracking and diagnostic analytics',
      'Directly imports questions from YouTube links, website URLs, and PDFs using AI',
      'Huge public library of premade templates'
    ],
    cons: [
      'Advanced game modes and analytics require a premium paid tier',
      'Requires student devices with active internet connection'
    ],
    tutorial: 'Go to Quizizz AI, paste a YouTube link of an educational video (e.g., a crash course on ecosystems), and select the number of questions. Quizizz AI will scan the audio script of the video and instantly build a 10-question MCQ quiz complete with answer options.',
    videoPlaceholder: 'Building high-engagement gamified quizzes in under 60 seconds with Quizizz AI.',
    readyPrompts: [
      'Create a 15-question Multiple Choice Quiz for Grade 10 Mathematics on "Trigonometry". Include questions ranging from basic ratio identification to real-world applications (height of a temple). Ensure there is an explanatory rationale for the correct answer of each question.',
      'Generate a set of 5 interactive fill-in-the-blank questions to test Grade 8 students on English passive voice rules, incorporating local names and landmarks.'
    ],
    launchUrl: 'https://quizizz.com'
  },
  {
    id: 'kahoot',
    name: 'Kahoot! AI',
    logo: 'Tv',
    category: 'assessment',
    description: 'The global leader in gamified classroom polling and trivia. Kahoot’s new AI Question Generator allows educators to type a simple topic and instantly generate interactive kahoots to boost student engagement.',
    bestFor: 'Classroom icebreakers, unit review battles, and high-energy diagnostic tests.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'Maximum levels of student engagement and positive competitive drive',
      'Great for whole-class instruction using a shared projector screen',
      'AI prompt-to-kahoot feature is extremely simple to operate',
      'Extensive integration with school platforms'
    ],
    cons: [
      'Free tier has strict limits on maximum student players',
      'Can sometimes make the classroom noisy and over-excited'
    ],
    tutorial: 'Open Kahoot, choose "Create with AI Generator", type your topic (e.g., "Our Solar System, Grade 5"), choose the quiz tone, and the AI will assemble a structured game slide deck that is immediately playable.',
    videoPlaceholder: 'How to run a high-energy classroom review session with Kahoot AI.',
    readyPrompts: [
      'Create a 10-question Kahoot game outline on "Famous Landmarks and History of Nepal" designed for Grade 6 students. Make the questions fun, engaging, and include funny wrong options that still test conceptual knowledge.',
      'Generate a 5-question true/false trivia sequence about "Renewable Energy Sources" to start a Grade 9 Science lesson.'
    ],
    launchUrl: 'https://kahoot.com'
  },

  // --- PRESENTATION ---
  {
    id: 'gamma',
    name: 'Gamma App',
    logo: 'Presentation',
    category: 'presentation',
    description: 'A revolutionary AI design partner that turns raw text, outlines, or basic ideas into beautiful, fully formatted, professional presentations, webpages, or documents in less than a minute.',
    bestFor: 'Creating stunning, modern visual slides from simple text prompts or lesson notes, bypassing traditional template-building.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'No design skills required—AI arranges all layout, images, and text boxes',
      'Allows easy editing of slide cards with a conversational chat-editor',
      'Exports directly to PDF or PowerPoint formats',
      'Beautiful preconfigured typography and professional color themes'
    ],
    cons: [
      'Free tier places watermark badges on slides',
      'Exporting complex animations to PowerPoint may lose original styling'
    ],
    tutorial: 'Go to Gamma, select "Create with AI", paste your lesson notes or a detailed prompt about a topic (e.g., "Ancient civilizations of the Kathmandu Valley"). Choose a clean visual theme, and watch the AI partition information and lay out beautiful graphics in real-time.',
    videoPlaceholder: 'How to build premium, fully illustrated lesson presentations with Gamma AI.',
    readyPrompts: [
      'Generate an 8-slide educational presentation on "The Water Cycle and Climate Systems" for Grade 7 Science. Slide 1: Title, Slide 2: Evaporation, Slide 3: Condensation, Slide 4: Precipitation, Slide 5: Runoff, Slide 6: Human Impact, Slide 7: Interactive Quiz, Slide 8: Key takeaways. Use a professional, clean layout with teal accents.',
      'Create a presentation outline and slides summarizing "The 1951 Democratic Movement of Nepal" for Grade 10 Social Studies. Keep the content clear, structured, and factual.'
    ],
    launchUrl: 'https://gamma.app'
  },
  {
    id: 'beautiful-ai',
    name: 'Beautiful.ai',
    logo: 'LayoutTemplate',
    category: 'presentation',
    description: 'An intelligent presentation software that automatically enforces clean design standards. As you add content, the slides automatically adjust their layout, alignment, font sizes, and charts in real-time.',
    bestFor: 'Educators who want high-end corporate-quality presentation charts, data visualizations, and clean infographic slides.',
    pricing: 'Paid',
    difficulty: 'Intermediate',
    pros: [
      'Enforces layout grids automatically—content never overlaps or breaks rules',
      'Stunning pre-designed templates for timelines, bar graphs, and venn diagrams',
      'Collaboration features and custom slide templates for school branding',
      'Direct import from existing outlines'
    ],
    cons: [
      'No permanent free tier—limited trial, then requires a paid subscription',
      'Less creative freedom for manually placing elements exactly where you want'
    ],
    tutorial: 'Select a template category like "Classroom Curriculum Introduction". Type your data points directly into their charts, and the bars or nodes will scale themselves automatically. Use the AI design assistant to re-color the deck with one click.',
    videoPlaceholder: 'Enforcing immaculate design standards with Beautiful.ai smart slides.',
    readyPrompts: [
      'Design a professional presentation outline about "Modern Artificial Intelligence in Education". I need specific smart-slides comparing traditional teaching with AI-augmented teaching, a timeline of tech in schools, and a bar chart showing teacher administrative time distribution.',
      'Generate a structured lesson deck introduce the concept of "Constitutional Bodies of Nepal" for Grade 10 Civics, utilizing clear bullet points and hierarchical organization.'
    ],
    launchUrl: 'https://beautiful.ai'
  },

  // --- DESIGN ---
  {
    id: 'canva',
    name: 'Canva Magic Design',
    logo: 'Palette',
    category: 'design',
    description: 'Canva’s AI-powered design tool suite. It enables teachers to describe what they want to create (such as a school flyer, notice, student certificate, or graphic poster) and instantly generates customized, editable templates.',
    bestFor: 'Creating stunning educational graphics, student certificates, notices, school event flyers, and classroom worksheets.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'Canva for Education is completely free for verified school teachers!',
      'Millions of royalty-free educational graphics, icons, and photos',
      'Insanely intuitive drag-and-drop editor that is simple to learn',
      'Directly export designs to PNG, PDF, or interactive shared links'
    ],
    cons: [
      'Verification process for the free teacher account can take a few days',
      'Advanced brand assets and premium elements require paid subscription or teacher approval'
    ],
    tutorial: 'Go to Canva, type "Magic Design", and enter "A colorful student of the month certificate with stars". Canva AI will create 5 custom templates. Choose one, modify the name text, insert your school logo, and download it as high-quality PDF.',
    videoPlaceholder: 'How to unlock Canva for Education and use Magic Design for classroom flyers.',
    readyPrompts: [
      'Create a modern, clean, and welcoming Parent-Teacher Meeting (PTM) Notice Flyer. It must have space for the date, time, venue, and 3 key agenda points (Academic progress, Extra-curriculars, and Terminal examinations). Use a warm school-friendly color palette.',
      'Generate a highly professional, elegant "Certificate of Achievement" template for outstanding performance in the School Science Fair. Include placeholders for Student Name, Project Title, Date, and Teacher Signature.'
    ],
    launchUrl: 'https://canva.com'
  },
  {
    id: 'adobe-express',
    name: 'Adobe Express',
    logo: 'Image',
    category: 'design',
    description: 'Adobe’s answer to quick visual design, integrated with powerful Firefly AI. Teachers can use plain text prompts to generate high-end text effects, remove backgrounds in one click, and edit prebuilt templates with professional assets.',
    bestFor: 'High-quality graphic design templates, vector graphics editing, and professional image background removals.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'Unmatched background removal precision',
      'Generate incredible text styles and AI generative fill inside templates',
      'Excellent vector assets and high-quality typographic controls',
      'Integrates directly with Adobe Creative Cloud assets'
    ],
    cons: [
      'Interface can sometimes feel slightly heavier to load compared to Canva',
      'Requires an Adobe account login'
    ],
    tutorial: 'Upload an image of a leaf or school mascot, and click "Remove Background". Use the Generative Fill tool to add "dew drops on the leaf" just by typing it. Add text with metallic 3D text effects designed by Adobe Firefly AI.',
    videoPlaceholder: 'Generating elite educational resources using Adobe Express Firefly tools.',
    readyPrompts: [
      'Generate a design for an Educational Poster explaining the "Structure of an Atom". I need a dark modern background with neon glowing labels pointing to Protons, Neutrons, and Electrons. Keep the aesthetic very futuristic and scientific.',
      'Create a clean and minimalist graphic notice template for a "School Holiday Notice - Dashain Festival" with elegant borders and placeholders for holiday duration and school reopen date.'
    ],
    launchUrl: 'https://adobe.com/express'
  },

  // --- IMAGE GENERATION ---
  {
    id: 'ideogram',
    name: 'Ideogram AI',
    logo: 'Camera',
    category: 'image-generation',
    description: 'A cutting-edge generative image AI that is globally praised for its unmatched ability to render clean, readable text inside generated images. Perfect for educational posters, charts, and diagrams.',
    bestFor: 'Creating posters, flashcards, book covers, and visual assets with actual written text and titles.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'The absolute king of generating readable text inside images',
      'Beautiful artistic styles, from vector cartoon to 3D render',
      'Great for designing school logo ideas and flashcard bases',
      'Fast image rendering speeds'
    ],
    cons: [
      'Free tier has a daily generation limit',
      'All free generation designs are visible to the public'
    ],
    tutorial: 'Go to Ideogram, type a detailed prompt and specify the exact text you want to see. For example, type: "A vector educational flashcard showing a dog, with the word DOG printed clearly below it in clean, bold, black, child-friendly typography, white background."',
    videoPlaceholder: 'How to use Ideogram AI to print perfect text on classroom visuals.',
    readyPrompts: [
      'A typography poster that says "SAFAL AI WORKSPACE" in futuristic, neon blue and orange 3D lettering. The background should be a modern digital office with books, screens, and subtle Nepalese cultural elements. Highly detailed, cinematic lighting.',
      'A child-friendly educational poster that says "WATER IS LIFE" in big, playful, friendly blue letters. The design should show cartoon water drops hugging plants, smiling sun, and clear clean rivers. Isolated on a simple soft background, 3D claymation style.'
    ],
    launchUrl: 'https://ideogram.ai'
  },
  {
    id: 'leonardo-ai',
    name: 'Leonardo AI',
    logo: 'Brush',
    category: 'image-generation',
    description: 'An advanced, highly customizable image generation suite. Leonardo offers an array of fine-tuned models for game assets, vintage illustrations, anime, and photorealism, giving teachers infinite artistic choices.',
    bestFor: 'Creating highly artistic storybook illustrations, historical scene reconstructions, and custom avatars for students.',
    pricing: 'Freemium',
    difficulty: 'Advanced',
    pros: [
      'Generous free tier with daily resetting credits',
      'Incredibly detailed control parameters (seed, negative prompts, aspect ratios)',
      'Built-in real-time canvas editor for painting and modifying parts of the image',
      'Access to dozens of community-trained special models'
    ],
    cons: [
      'Interface has a steep learning curve with many sliders and advanced settings',
      'Sometimes generates overly complex images when a simple icon is needed'
    ],
    tutorial: 'Select the "3D Animation" or "Albedo" model. Describe a scene for a storybook (e.g., "A little boy and an elephant walking together through a mystical Nepalese jungle, warm sunshine filtering through green leaves, watercolor painting style"). Export the image for your classroom book.',
    videoPlaceholder: 'Creating gorgeous storybook illustrations for primary schoolers with Leonardo AI.',
    readyPrompts: [
      'A beautiful historical watercolor reconstruction of the ancient Durbar Square in Kathmandu, filled with people wearing traditional clothing, warm golden hour sunlight, soft vintage paper texture, highly artistic and historically inspiring.',
      'A cute 3D vector style isometric icon of a "Smart School Library" with mini wooden bookshelves, a computer showing a friendly glowing light, comfortable reading beanbags, clean white background, digital art style.'
    ],
    launchUrl: 'https://leonardo.ai'
  },

  // --- VIDEO ---
  {
    id: 'kling-ai',
    name: 'Kling AI',
    logo: 'Video',
    category: 'video-generation',
    description: 'An industry-leading AI video generator capable of producing cinematic, highly stable 1080p clips from a simple text prompt or static image. It boasts excellent physical simulation accuracy.',
    bestFor: 'Creating cinematic historical event animations, science experiment visualizations, and moving story scenes.',
    pricing: 'Freemium',
    difficulty: 'Intermediate',
    pros: [
      'Outstanding physics accuracy (water flowing, gravity, objects colliding)',
      'Highly stable movements with very minimal frame distortion',
      'Allows uploading an image and animating it with text instructions',
      'Produces high-definition 5 to 10-second video clips'
    ],
    cons: [
      'Video rendering can take several minutes due to high server loads',
      'Paid subscription required for high-priority rendering and removing watermarks'
    ],
    tutorial: 'Go to Kling, select "Text-to-Video", and type your concept. For example: "Cinematic, slow-motion footage of a volcano erupting with glowing red lava spilling out into a dark valley, dramatic smoke clouds rising, National Geographic style." Use this video in your geography slides.',
    videoPlaceholder: 'Creating stunning, accurate science and history simulations using Kling AI.',
    readyPrompts: [
      'Slow-motion cinematic shot of a dinosaur walking through a lush prehistoric forest, giant trees, realistic scales and movement, sunlight rays filtering down, hyper-realistic, 4k resolution.',
      'An animated chemical reaction: showing liquid inside a laboratory flask bubbling, changing color from blue to bright pink, emitting light steam, closeup shot, professional education science video.'
    ],
    launchUrl: 'https://klingai.com'
  },
  {
    id: 'heygen',
    name: 'HeyGen',
    logo: 'UserSquare',
    category: 'video-generation',
    description: 'The world’s premier AI avatar video generator. HeyGen allows you to choose an ultra-realistic digital human avatar, type a script, and generate a video of them speaking in over 40 languages with flawless lip-syncing.',
    bestFor: 'Creating digital speaking announcers, reading video notices, and delivering multilingual instructional summaries.',
    pricing: 'Freemium',
    difficulty: 'Intermediate',
    pros: [
      'Incredibly realistic digital humans that look and sound completely real',
      'Flawless lip-syncing and head movements',
      'Instantly translate a video of yourself speaking into English, Nepali, and other languages',
      'Custom slide and templates integration'
    ],
    cons: [
      'Free tier only provides 1 or 2 free video credits',
      'Creating a custom avatar of yourself is a paid premium feature'
    ],
    tutorial: 'Select a friendly teacher avatar (like "Professor Joshua"). Paste your weekly school newsletter notice. Choose the language and accent (e.g., British English, slow tempo). Hit submit to download a high-quality video of the professor reading the notice to parents.',
    videoPlaceholder: 'How to build engaging AI-Avatar weekly newsletters for parents.',
    readyPrompts: [
      'Act as a professional educational announcer. Read this script: "Welcome parents and students to the annual SAFAL AI Science Exhibition. This week, our students will showcase innovative projects in green energy, robotics, and biology. We invite you all to join us this Friday at the main hall!" Keep the tone warm, clear, and highly encouraging.',
      'A friendly digital avatar explaining the basic rules of safety inside a Chemistry lab. The presentation should be slow, clear, and highlight protective goggles, handwashing, and alert teachers.'
    ],
    launchUrl: 'https://heygen.com'
  },

  // --- AUDIO ---
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    logo: 'Mic',
    category: 'audio',
    description: 'The absolute gold standard in AI voice generation. ElevenLabs converts any text into highly natural, emotionally expressive human speech, perfect for audiobooks, language listening tests, and student storytelling.',
    bestFor: 'Creating pristine, ultra-realistic voiceovers for English reading exams, digital storytelling, and children’s audiobook materials.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'Unbelievably lifelike voices with natural breathing, pauses, and emotional range',
      'Huge community library of voice profiles (elderly, child, whisper, deep, energetic)',
      'Supports high-fidelity translation and accent-matching in 30+ languages',
      'Extremely quick rendering speeds'
    ],
    cons: [
      'Free tier has a character count limit per month',
      'Voice cloning of yourself requires a premium subscription'
    ],
    tutorial: 'Go to Voice Lab, choose an appropriate voice profile (e.g., "Rachel - warm educational voice"). Enter a short dialogue passage representing a listening comprehension test for your Class 8 students. Download the high-quality MP3 and play it in the classroom.',
    videoPlaceholder: 'Crafting high-quality language listening exams with ElevenLabs.',
    readyPrompts: [
      'Read this narrative story with the voice of an old, wise grandfather telling a tale by a fire: "Many years ago, high in the Himalayas, there lived a shepherd who knew the secret language of the wind. Everyday, the wind would tell him stories of distant lands and ancient castles..." Voice characteristics: slow pace, deep tone, emotional pauses.',
      'Create a clear, perfectly enunciated British-accented reading of a 300-word vocabulary test passage about "Biodiversity" to test Class 10 listening comprehension.'
    ],
    launchUrl: 'https://elevenlabs.io'
  },
  {
    id: 'speechify',
    name: 'Speechify',
    logo: 'Volume2',
    category: 'audio',
    description: 'An exceptionally powerful Text-to-Speech (TTS) app designed for students and teachers with reading challenges like dyslexia, or those who prefer auditory learning. It reads any uploaded PDF or webpage aloud with celebrity voice profiles.',
    bestFor: 'Helping students with dyslexia read, turning textbooks into audiobooks, and on-the-go lesson preparation.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'Excellent accessibility tool for neurodivergent or visually-impaired students',
      'Reads text from uploaded camera photos of paper books instantly using OCR',
      'Features high-profile celebrity voices (Snoop Dogg, Gwyneth Paltrow)',
      'Highly responsive Chrome extension reads any webpage'
    ],
    cons: [
      'Premium lifelike voices require monthly subscription plans',
      'Interface frequently pushes for paid upgrades'
    ],
    tutorial: 'Upload a PDF of a textbook chapter. Highlight key passages and select a reading speed (e.g., 1.5x speed). Have students follow along with the highlighting text on screen as the AI reads the chapter aloud to improve focus.',
    videoPlaceholder: 'How Speechify can help students with learning difficulties thrive in reading.',
    readyPrompts: [
      'Please read this dense historical article about the unification of Nepal slowly, clearly, and pause for 2 seconds after every major historical date to allow students with ADHD to write notes in their notebook.',
      'Listen to this English reading comprehension passage and read it at a beginner-friendly slow pace (150 words per minute) with American pronunciation.'
    ],
    launchUrl: 'https://speechify.com'
  },

  // --- RESEARCH ---
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    logo: 'Compass',
    category: 'research',
    description: 'A conversational search engine that scans the live web in real-time to answer complex queries. Perplexity doesn’t just give links—it writes structured essays with absolute inline citations, pointing directly to the credible source websites.',
    bestFor: 'Instant fact-checking, gathering up-to-date research papers, and preparing curriculum background notes with precise citations.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'Zero fake information because every sentence is cited directly to a live website source',
      'Includes links to original PDFs, academic research, and news portals',
      'Provides helpful follow-up queries to dig deeper into the topic',
      'Pro mode allows switching between GPT-4o, Claude 3.5 Sonnet, and Gemini models'
    ],
    cons: [
      'Does not do creative offline work well, as it is heavily geared towards search',
      'Pro search queries have hourly limits on the free tier'
    ],
    tutorial: 'Go to Perplexity, type: "What are the latest scientific discoveries regarding coral reef restoration as of 2026?". It will scan multiple journals, compile an answer, and print links to the exact scientific publications for your slides.',
    videoPlaceholder: 'Bypassing basic Google searches with Perplexity AI in curriculum research.',
    readyPrompts: [
      'Explain the current scientific consensus on the impact of microplastics on human lung tissue, referencing scientific papers published in the last 3 years. Provide a summary with bulleted points and include direct links to the journals.',
      'Research the direct socio-economic impacts of the "Melamchi Water Supply Project" on Kathmandu residents. Provide 5 positive developments, 3 challenges, and cite official government reports and news.'
    ],
    launchUrl: 'https://perplexity.ai'
  },
  {
    id: 'consensus',
    name: 'Consensus AI',
    logo: 'SearchCode',
    category: 'research',
    description: 'A search engine dedicated to finding answers in peer-reviewed scientific research papers. Consensus uses AI to instantly synthesize findings from millions of journal articles to tell you what the scientific consensus actually is.',
    bestFor: 'Unearthing peer-reviewed science facts, health claims, and educational theories based on absolute scientific evidence.',
    pricing: 'Freemium',
    difficulty: 'Intermediate',
    pros: [
      'Scans over 200 million scientific papers',
      'Built-in "Consensus Meter" displays what percentage of studies agree with your question',
      'Provides pre-formatted APA/MLA academic citations',
      'Excellent layout with zero commercial news ad clutter'
    ],
    cons: [
      'Can be overly technical for primary school teachers',
      'Only indexes scientific journals, not general current affairs or local news'
    ],
    tutorial: 'Ask a direct scientific question: "Does mindfulness meditation improve student test scores?". Consensus will review the studies, provide a synthesis paragraph saying (e.g., "75% of studies report positive cognitive benefits"), and list the exact papers.',
    videoPlaceholder: 'Finding scientific truth in seconds for Science and Psychology teachers.',
    readyPrompts: [
      'Analyze the peer-reviewed evidence regarding "Active Learning vs. Passive Lectures in secondary school STEM education". What does the literature say about retention rates and critical thinking? Write a summary for my school committee presentation.',
      'Is there scientific consensus on the positive impact of bilingual education on brain plasticity and executive functions in children aged 5-10?'
    ],
    launchUrl: 'https://consensus.app'
  },

  // --- DOCUMENTS ---
  {
    id: 'i2pdf',
    name: 'i2PDF OCR & PDF',
    logo: 'FileText',
    category: 'documents',
    description: 'An absolute lifesaver utility that offers free, secure online document processing. It features highly accurate Optical Character Recognition (OCR) to convert scanned physical paper books and images into searchable, editable PDF/Word text.',
    bestFor: 'Converting physical paper textbooks, printed worksheets, and hand-written board notes into editable text.',
    pricing: 'Free',
    difficulty: 'Beginner',
    pros: [
      '100% free with no hidden charges or premium upgrade walls',
      'Remarkable accuracy in extracting text from photographed book pages',
      'Provides PDF compression, merging, splitting, and translation on the same page',
      'Safe and private—files are automatically deleted from servers'
    ],
    cons: [
      'Requires clean, high-quality, non-blurry photos to extract text perfectly',
      ' Nepali text OCR can sometimes require minor manual corrections'
    ],
    tutorial: 'Take a clear photo of a page in your science textbook. Upload it to i2PDF OCR. Hit "Extract Text". Within 10 seconds, the website will output the pure text. Copy it directly into your SAFAL AI lesson planner.',
    videoPlaceholder: 'How to digitize old physical worksheets and textbook chapters instantly.',
    readyPrompts: [
      'Extract the printed text from this image page, maintaining paragraph structures and separating headings cleanly.',
      'Combine these 3 separate PDF worksheet files into a single, cohesive terminal assessment paper, and compress it to under 2MB for easy sharing via Viber groups.'
    ],
    launchUrl: 'https://www.i2pdf.com'
  },
  {
    id: 'chatpdf',
    name: 'ChatPDF',
    logo: 'FileUp',
    category: 'documents',
    description: 'A highly rated application that allows teachers and students to "talk" to any PDF document. Upload a curriculum guide, research paper, or textbook, and ask questions to receive instant, targeted answers with page references.',
    bestFor: 'Asking questions, extracting information, and summarizing massive curriculum and teacher guides.',
    pricing: 'Freemium',
    difficulty: 'Beginner',
    pros: [
      'Very clean, conversational layout',
      'Pinpoints exact page numbers for every answer it gives',
      'Provides 3 suggested questions immediately after uploading',
      'Supports uploads in multiple languages'
    ],
    cons: [
      'Free tier has limits on PDF page counts (max 120 pages) and daily file uploads',
      'Cannot edit the PDF directly'
    ],
    tutorial: 'Upload your 80-page "Nepal National Curriculum Framework" PDF. Once processed, type: "What are the mandated teaching hours and evaluation criteria for Class 9 and 10 Science?". ChatPDF will read the tables and answer with precise page citations.',
    videoPlaceholder: 'Talking directly to massive teacher manuals and curriculum guidelines.',
    readyPrompts: [
      'What are the core learning competencies listed in this textbook chapter? Please summarize them into a bulleted list of 5 actionable objectives starting with active verbs.',
      'According to this guide, what are the recommended steps to conduct the practical chemistry laboratory exam for students?'
    ],
    launchUrl: 'https://www.chatpdf.com'
  }
];

export const WORKFLOWS_DATA = [
  {
    id: 'lesson-plan-wf',
    title: 'High-Performance Lesson Planning Workflow',
    description: 'The exact step-by-step sequence utilized by tech-forward educators to build world-class class curriculum materials.',
    steps: [
      {
        stepNum: 1,
        toolId: 'gemini',
        toolName: 'Google Gemini',
        action: 'Draft Curriculum and 5E Lesson Plan',
        desc: 'Paste the chapter outline and ask Gemini to generate the complete 45-minute active learning lesson plan containing objectives and teacher talking points.'
      },
      {
        stepNum: 2,
        toolId: 'gamma',
        toolName: 'Gamma App',
        action: 'Generate Presentation Slides',
        desc: 'Copy the lesson outline generated by Gemini and paste it into Gamma. Choose a clean school theme to construct a beautiful, illustrated visual slide deck.'
      },
      {
        stepNum: 3,
        toolId: 'canva',
        toolName: 'Canva Design',
        action: 'Design Handouts and Certificates',
        desc: 'Use Canva Magic Design to quickly customize matching class handouts, graphic posters, or achievement badges to keep students visually engaged.'
      },
      {
        stepNum: 4,
        toolId: 'quizizz',
        toolName: 'Quizizz AI',
        action: 'Create Formative Review Game',
        desc: 'Generate a 10-question multiplayer quiz based directly on your Gemini lesson plan to assess student concept retention at the end of the class.'
      }
    ]
  },
  {
    id: 'research-paper-wf',
    title: 'Academic Literature Research Workflow',
    description: 'A scientifically sound strategy to gather credible research facts and build authoritative reading guides for students.',
    steps: [
      {
        stepNum: 1,
        toolId: 'perplexity',
        toolName: 'Perplexity AI',
        action: 'Perform Live Search & Fact-Checking',
        desc: 'Query Perplexity with your scientific question to get a cited summary of current global debates, real-world developments, and source links.'
      },
      {
        stepNum: 2,
        toolId: 'consensus',
        toolName: 'Consensus AI',
        action: 'Verify Peer-Reviewed Consensus',
        desc: 'Input key claims into Consensus to check the statistical consensus among scientific journals, verifying facts with peer-reviewed literature.'
      },
      {
        stepNum: 3,
        toolId: 'notebooklm',
        toolName: 'NotebookLM',
        action: 'Generate Audio Discussion & FAQs',
        desc: 'Upload the acquired research papers and PDF chapters into NotebookLM. Generate an audio discussion podcast and FAQ sheet for students.'
      }
    ]
  }
];

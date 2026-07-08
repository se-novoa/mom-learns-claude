/* ══════════════════════════════════════════════════════════
   Mom-Learns-Claude — app.js
   All logic, navigation, rendering, and lesson content.
══════════════════════════════════════════════════════════ */

// ── MODULES DATA ─────────────────────────────────────────

const MODULES = [

  /* ── 1. STARTING OUT ── */
  {
    id: 'starting-out',
    icon: '🚀',
    name: 'Starting Out',
    tag: 'Begin here',
    desc: 'Learn how to open Claude, start your first conversation, and get comfortable asking for help.',
    lessons: [
      {
        id: 'starting-out-1',
        title: 'Your First Conversation',
        learn: 'How to open Claude and say your very first thing to it.',
        howItWorks: 'Claude is a free AI assistant made by Anthropic. You can use it by going to claude.ai in any web browser — on your computer, tablet, or phone.\n\nOnce you are there, you will see a text box at the bottom of the screen. That is where you type. You can write to Claude in any language — Georgian, Russian, or English — and it will answer in the same language.\n\nThere are no right or wrong things to say. Claude is patient, never judges you, and is always happy to help. Just type whatever you need, as if you are texting a helpful friend.',
        tryThis: 'Hello Claude! My name is Manana. Can you tell me a little about yourself — what are you, and what kinds of things can you help me with?',
        whatToExpect: 'Claude will introduce itself, explain that it is an AI assistant, and give you a list of things it can help with — writing, research, answering questions, and more. It is a friendly and warm response.',
        tip: 'You can write to Claude in Georgian (ქართული) or Russian (русский) at any time — just start typing in your language and Claude will respond in the same language.'
      },
      {
        id: 'starting-out-2',
        title: 'How to Ask Good Questions',
        learn: 'Why being specific gets you much better answers from Claude.',
        howItWorks: 'Claude gives better answers when you give it more detail. A vague question gets a general answer. A specific question gets exactly what you need.\n\nThink about it like asking a friend for help. If you say "I need something for a birthday," your friend won\'t know what to suggest. But if you say "I need a birthday card message for my daughter who loves flowers and is turning 40," they can give you something perfect.\n\nThe same works with Claude. The more you describe your situation — who it is for, what tone you want, what details matter — the better the result.',
        tryThis: 'I need to write a birthday message for my granddaughter Nino who is turning 7. She loves animals and unicorns. Can you write three different options — one short and sweet, one a little longer and warm, and one funny and playful?',
        whatToExpect: 'Claude will give you three clearly labeled birthday messages that match exactly what you described. You can pick the one you like best or ask Claude to combine elements from different ones.',
        tip: 'If you do not like what Claude writes, just say "Can you try again but make it more [warm/funny/formal/short]?" — you can always ask for a different version.'
      },
      {
        id: 'starting-out-3',
        title: 'Going Back and Forth with Claude',
        learn: 'How to continue a conversation, ask follow-up questions, and refine Claude\'s answers.',
        howItWorks: 'A conversation with Claude is not one message and done. It is a real back-and-forth, like texting. Everything Claude has said in your conversation stays in its memory during that session — so you can refer back to it.\n\nYou can ask Claude to change something it wrote, make it shorter or longer, add something new, or try a completely different approach. You can also ask follow-up questions about anything it explained.\n\nThe most useful phrases to know: "Can you make this shorter?", "Can you change the tone to be more formal?", "I like option 2 — can you expand on that?", "That is not quite right — can you try again?"',
        tryThis: 'Can you write a short poem about autumn for me? After you write it, I will ask you to change something about it.',
        whatToExpect: 'Claude will write a poem. Then practice asking for a change — for example: "Can you make it rhyme?" or "Can you make it longer and more detailed?" Claude will revise it right away.',
        tip: 'If you ever want to start fresh on a completely new topic, click "New Chat" (usually a button or pencil icon at the top of the page) to begin a clean conversation.'
      },
      {
        id: 'starting-out-4',
        title: 'Talking to Claude in Any Language',
        learn: 'How to use Claude in Georgian, Russian, English, or any language you prefer.',
        howItWorks: 'Claude understands and speaks over 50 languages fluently. You do not need to write in English. You can write your entire conversation in Georgian, Russian, or any other language, and Claude will answer in the same language.\n\nYou can also mix languages. For example, you can write in Georgian and ask Claude to give you the answer in English — or the other way around. This is very useful for translation.\n\nYou can even change languages in the middle of a conversation. Claude will always follow your lead.',
        tryThis: 'გამარჯობა კლოდ! შეგიძლია ქართულად ისაუბრო? მითხარი, რა შეგიძლია ჩემი დახმარება.',
        whatToExpect: 'Claude will respond fully in Georgian, explain what it can help you with, and be happy to continue the conversation in Georgian for as long as you like.',
        tip: 'If you want Claude to respond in a different language than you typed in, just add that instruction: "Please answer me in English" or "გთხოვ, მომიგე ქართულად".'
      },
      {
        id: 'starting-out-5',
        title: 'Getting More from Claude',
        learn: 'Simple phrases that unlock better, more useful answers from Claude.',
        howItWorks: 'A few small words can completely change the quality of Claude\'s answers. These are the most useful instructions to add to any request:\n\n"Give me 3 options" — when you are not sure what you want, options let you choose.\n\n"Explain it simply, as if I am not an expert" — great for understanding complicated topics.\n\n"Make it shorter" or "Go into more detail" — control how long the answer is.\n\n"Use a warm/formal/casual/professional tone" — control the style of the writing.',
        tryThis: 'I want to understand what Artificial Intelligence (AI) is. Can you explain it to me in very simple language, as if you are talking to someone who knows nothing about technology? Use a short example from everyday life to illustrate it.',
        whatToExpect: 'Claude will give you a clear, jargon-free explanation with a relatable everyday example — like comparing AI to a recipe book that learns your tastes. No technical language.',
        tip: 'Adding the phrase "give me a practical example" to almost any question will make Claude\'s answer easier to understand and remember.'
      }
    ]
  },

  /* ── 2. WRITING & EMAILS ── */
  {
    id: 'writing-emails',
    icon: '✍️',
    name: 'Writing & Emails',
    tag: 'Writing',
    desc: 'Let Claude write your emails, letters, social media posts, and more — in the exact tone and style you need.',
    lessons: [
      {
        id: 'writing-emails-1',
        title: 'Writing an Email',
        learn: 'How to ask Claude to write any email for you from scratch.',
        howItWorks: 'Writing the right email can be stressful — finding the right words, the right tone, being polite but clear. Claude can write any email for you in seconds.\n\nAll you need to do is describe: who you are writing to, what the email is about, what you want to happen as a result, and what tone (polite, formal, casual, firm).\n\nClaude will write a complete email with a subject line. You can then copy it, adjust any personal details, and send it.',
        tryThis: 'Please write an email to my landlord asking him to fix the heating in my apartment. The heating has been broken for 2 weeks and it is very cold. I have called him twice but he has not responded. The tone should be polite but firm. My name is Manana.',
        whatToExpect: 'Claude will write a complete, professional email with a subject line. It will be polite but clearly state the problem, mention that you have already called twice, and ask for a specific response. You just copy and paste it.',
        tip: 'After Claude writes the email, you can say "Make it shorter" or "Make the tone a bit softer" or "Add that I want a response by Friday" and it will update the email for you.'
      },
      {
        id: 'writing-emails-2',
        title: 'Writing a Formal Letter',
        learn: 'How to get Claude to write official, formal letters for any purpose.',
        howItWorks: 'Sometimes you need a properly formatted formal letter — to a bank, a government office, a doctor, a school, or a company. These letters need a specific structure and formal language, which can be hard to get right.\n\nClaude knows exactly how formal letters should look and sound. You just tell it who you are writing to, what you are asking for or explaining, and your name. Claude handles all the structure — date, address, opening, body, and closing.',
        tryThis: 'Please write a formal letter to my bank, asking them to send me a bank statement for the last 3 months. I need it for a visa application. My name is Manana Beridze. The bank is called TBC Bank.',
        whatToExpect: 'Claude will write a properly formatted formal letter with all the right sections. It will have a subject line, a professional opening, a clear request, and a formal closing. You can print it or copy the text.',
        tip: 'Tell Claude if you need the letter in a specific language — for example, "Please write this letter in English" or "Please write it in both Georgian and English."'
      },
      {
        id: 'writing-emails-3',
        title: 'Improving Your Own Writing',
        learn: 'How to paste something you wrote and ask Claude to fix and improve it.',
        howItWorks: 'If you have already written something — an email, a message, a post, a note — but you are not happy with how it sounds, Claude can improve it for you.\n\nJust paste your text into the chat and tell Claude what you want: fix the grammar, make it sound more professional, make it warmer, make it shorter, or all of the above.\n\nClaude will keep your meaning and your ideas, but improve the language and style.',
        tryThis: 'Please improve this text I wrote. Fix any mistakes, make it sound more professional, but keep my meaning the same:\n\n"Dear doctor, I want appointment for next week if possible i have pain in my back for 3 weeks already and i think i need checkup please let me know when you are free thank you Manana"',
        whatToExpect: 'Claude will rewrite your message with correct grammar, proper punctuation, a professional tone, and clear structure — while keeping everything you wanted to say.',
        tip: 'You can ask Claude to show you the changes it made so you can learn from them: "Can you also explain what you changed and why?"'
      },
      {
        id: 'writing-emails-4',
        title: 'Social Media Posts and Captions',
        learn: 'How to ask Claude to write Instagram captions, Facebook posts, and WhatsApp messages.',
        howItWorks: 'Whether you want to share a photo, announce something, wish someone well, or post something inspiring, Claude can write it for you.\n\nJust describe the photo or situation, the mood you want (happy, poetic, funny, heartfelt), and where you will post it. Claude can also suggest relevant hashtags if you want them.',
        tryThis: 'I want to post a photo of my garden in full bloom on Instagram. The photo shows colorful roses and a small wooden bench. Can you write 3 caption options — one short and elegant, one warm and personal, and one poetic? Please also suggest 5 relevant hashtags.',
        whatToExpect: 'Claude will give you three distinct caption styles to choose from, each with a different feel — so you can pick the one that matches your mood. Plus a list of relevant hashtags ready to copy.',
        tip: 'You can ask Claude to write captions in any language — Georgian, Russian, English, or even multiple languages for the same post.'
      },
      {
        id: 'writing-emails-5',
        title: 'Summarizing Long Texts',
        learn: 'How to paste any long article, document, or message and get the key points in seconds.',
        howItWorks: 'Long articles, news pieces, documents, or messages can be time-consuming to read. Claude can read them for you and give you a clear summary of the most important points.\n\nYou simply paste the text into the chat and ask Claude to summarize it. You can ask for a short 3-sentence summary, or a bulleted list of key points, or a full summary with all the main details.',
        tryThis: 'Please read this article and give me the 5 most important points in simple, clear language. I want each point as a short sentence:\n\n[Paste any long article or text here]',
        whatToExpect: 'Claude will read the full text and give you the 5 key takeaways in plain, easy-to-understand language. No need to read the whole article yourself.',
        tip: 'You can also ask Claude follow-up questions about the text: "What does the author think about X?" or "Did the article mention anything about Y?"'
      },
      {
        id: 'writing-emails-6',
        title: 'Translating Between Languages',
        learn: 'How to translate any text instantly using Claude — in any direction, any language.',
        howItWorks: 'Claude is an excellent translator. It can translate between Georgian, Russian, English, and dozens of other languages — quickly and naturally, not word-for-word like old translation tools.\n\nYou can translate emails, messages, documents, signs, recipes, or any text. You can also ask Claude to translate something and then explain any words or phrases that might be confusing.',
        tryThis: 'Please translate this into English:\n\n"გამარჯობა, მინდა ვიკითხო, გაქვთ თუ არა ნომერი ხელმისაწვდომი 15 აგვისტოდან 20 აგვისტომდე? ორი ადამიანისთვის. გთხოვთ, შემატყობინოთ ფასი."',
        whatToExpect: 'Claude will give you a clean, natural-sounding English translation. The result will sound like something a real person wrote, not a machine translation.',
        tip: 'You can also reverse-translate: write something in English and ask Claude to put it in Georgian or Russian, so you can send it to someone who speaks that language.'
      }
    ]
  },

  /* ── 3. DOCUMENTS & REPORTS ── */
  {
    id: 'documents-reports',
    icon: '📋',
    name: 'Documents & Reports',
    tag: 'Documents',
    desc: 'Create beautifully formatted documents, tables, and reports — and get help reading documents you already have.',
    lessons: [
      {
        id: 'documents-reports-1',
        title: 'Creating a Formatted Document',
        learn: 'How to ask Claude to create a structured, organized document on any topic.',
        howItWorks: 'Claude can create proper documents — with headings, sections, bullet points, and clear structure. You just describe what you need: the title, the topic, and how you want it organized.\n\nThis is perfect for creating a simple plan, a how-to guide, a meeting agenda, a list of rules, a recipe collection, or any other document you need.\n\nThe document appears as a nicely formatted "Artifact" — a separate panel that you can copy, save, or print.',
        tryThis: 'Please create a nicely formatted document with the title "My Weekly Meal Plan". It should have a section for each day of the week (Monday through Sunday). For each day, suggest a simple and healthy breakfast, lunch, and dinner. Make it look clean and easy to read.',
        whatToExpect: 'Claude will create a structured document that appears as a formatted Artifact on the right side of your screen. It will have clear headings for each day and organized meal suggestions that are easy to read at a glance.',
        tip: 'Once the document appears, you can ask Claude to change anything: "Replace Sunday\'s lunch with something vegetarian" or "Add a column for healthy snacks."'
      },
      {
        id: 'documents-reports-2',
        title: 'Making Tables and Comparisons',
        learn: 'How to ask Claude to organize information into a clear, easy-to-read table.',
        howItWorks: 'When you need to compare things side by side — products, options, prices, features — a table is the clearest way to see the differences. Claude can create professional comparison tables for anything.\n\nYou just tell Claude what you want to compare and what categories matter to you. Claude will build the whole table and even fill it in with research if needed.',
        tryThis: 'Please make a comparison table of these 3 smartphones: iPhone 15, Samsung Galaxy S24, and Google Pixel 8. Compare them on these 5 things: price (approximate), camera quality, battery life, ease of use for older adults, and best feature. Make the table clear and easy to read.',
        whatToExpect: 'Claude will create a neat comparison table with all three phones across the top and the five categories down the left side. You can see at a glance which phone does best in each category.',
        tip: 'You can use tables to compare anything: vacation destinations, recipes, health insurance options, restaurants, or products you want to buy.'
      },
      {
        id: 'documents-reports-3',
        title: 'Uploading a Document for Claude to Read',
        learn: 'How to give Claude a file — like a PDF or Word document — and ask questions about it.',
        howItWorks: 'Claude can read files you upload — PDFs, Word documents, text files, and more. This is incredibly useful when you have a long contract, a letter, a report, or any document you want help understanding.\n\nTo upload a file, look for a paperclip icon (📎) or an attachment button near the text box at the bottom of the claude.ai page. Click it, select your file, and then type your question.\n\nClaude will read the entire document and answer your questions about it.',
        tryThis: 'Upload any document you have (a letter, a bill, a contract, or even a recipe PDF). Then ask:\n\n"I have uploaded a document. Can you read it and give me a short summary of what it is about and what the most important information is?"',
        whatToExpect: 'Claude will read the document and give you a clear summary. It will highlight the most important points so you know exactly what the document is about without having to read every line yourself.',
        tip: 'You can upload multiple files in one conversation and ask Claude to compare them or find differences between them.'
      },
      {
        id: 'documents-reports-4',
        title: 'Asking Questions About a Document',
        learn: 'How to find specific information in a long document by simply asking Claude about it.',
        howItWorks: 'After you upload a document (like a contract, a letter from the bank, an insurance policy, or a government form), you can ask Claude specific questions about it — as if you are asking a very well-read expert.\n\nInstead of searching through 20 pages of fine print, you just ask: "What does it say about...?" or "What are my rights according to this?" or "Is there a deadline mentioned?" Claude will find the answer instantly.',
        tryThis: 'Upload a contract, a bank letter, or any official document. Then ask:\n\n"I have uploaded this document. Can you tell me: What are the main obligations or requirements it describes? And is there anything I should pay special attention to or be careful about?"',
        whatToExpect: 'Claude will identify the key obligations, requirements, and any important warnings in the document. It will explain them in plain, simple language so you understand exactly what the document is saying.',
        tip: 'Ask Claude to flag any deadlines, fees, or penalty clauses: "Does this document mention any deadlines, fees, or consequences if something is not done on time?"'
      },
      {
        id: 'documents-reports-5',
        title: 'Creating Lists and Outlines',
        learn: 'How to ask Claude to create organized checklists, shopping lists, to-do lists, and outlines.',
        howItWorks: 'Lists and checklists are one of the most useful things Claude can create. Whether you are planning an event, organizing a project, preparing a trip, or just making a shopping list — Claude can create a thorough, well-organized list faster than you can think of everything yourself.\n\nJust describe what you are planning and Claude will think of things you might have forgotten.',
        tryThis: 'I am planning a birthday dinner party at home for 15 guests next Saturday. Can you create a detailed checklist for everything I need to do and prepare? Please organize it into sections: things to do this week, things to buy, day-before preparation, and day-of tasks.',
        whatToExpect: 'Claude will create a comprehensive, organized checklist broken into logical sections. It will think of details you might not have considered — like checking if anyone has dietary restrictions, preparing a playlist, or having enough chairs.',
        tip: 'You can ask Claude to turn any checklist into a timeline: "Can you turn this into a schedule, with approximate times for each task on the day of the party?"'
      },
      {
        id: 'documents-reports-6',
        title: 'Understanding Artifacts',
        learn: 'What the special formatted panel is that appears when Claude creates a document, and how to use it.',
        howItWorks: 'When Claude creates a document, a table, a formatted list, or certain other outputs, it may appear in a special side panel called an "Artifact." This is a separate, clean display of just the document — without all the conversation around it.\n\nThe Artifact panel usually has options to copy the content, and you can also select all the text manually to copy it into Word, Google Docs, or any other program.\n\nArtifacts make it easy to get a clean, formatted result that you can use immediately.',
        tryThis: 'Please create a one-page professional bio for me. My name is Manana. I am a retired teacher with 30 years of experience. I love gardening, cooking Georgian food, and spending time with my grandchildren. Write it in a warm, professional tone as if it will appear on a community website.',
        whatToExpect: 'Claude will create a polished personal bio in the Artifact panel. You will see a clean, formatted version of just the bio — easy to copy and paste into any document or website.',
        tip: 'To copy the Artifact content, look for a "Copy" button in the Artifact panel, or click inside the panel, press Ctrl+A to select all, and then Ctrl+C to copy.'
      }
    ]
  },

  /* ── 4. PRESENTATIONS & SLIDES ── */
  {
    id: 'presentations',
    icon: '🎯',
    name: 'Presentations & Slides',
    tag: 'Slides',
    desc: 'Plan and write the content for any presentation — slide by slide — then bring it to life in PowerPoint or Google Slides.',
    lessons: [
      {
        id: 'presentations-1',
        title: 'Planning Your Presentation',
        learn: 'How to describe your presentation topic and get Claude to suggest a clear structure.',
        howItWorks: 'The hardest part of a presentation is often knowing how to structure it — what to say first, what to say in the middle, how to end. Claude can help you figure all of this out.\n\nStart by describing your presentation: what it is about, who the audience is, how long it should be, and what you want the audience to take away. Claude will suggest a clear structure with sections and a logical flow.',
        tryThis: 'I need to give a 15-minute presentation to my book club about the book "The Alchemist" by Paulo Coelho. There will be about 12 people. I want them to feel inspired by the book\'s message. Can you suggest a clear structure for my presentation with 5 or 6 sections? Just give me the structure for now — not the content yet.',
        whatToExpect: 'Claude will suggest a logical presentation structure — for example: Introduction, Author Background, Story Summary, Key Themes, Personal Reflection, and Closing Message. Each section will have a clear purpose.',
        tip: 'Once you have the structure, you can ask Claude to adjust it: "Can you add a section about reader reactions?" or "Can you combine the last two sections into one?"'
      },
      {
        id: 'presentations-2',
        title: 'Creating a Slide-by-Slide Outline',
        learn: 'How to get Claude to plan every single slide — what goes on each one.',
        howItWorks: 'Once you have the overall structure of your presentation, the next step is planning what goes on each slide. Claude can create a slide-by-slide outline that tells you the title of each slide and the main points to include.\n\nThis outline becomes your blueprint. You will know exactly what to put on each slide before you even open PowerPoint or Google Slides.',
        tryThis: 'Based on the structure we discussed, please create a slide-by-slide outline for my presentation about "The Alchemist." I want 8 slides total. For each slide, give me: the slide title and 3 bullet points of what I will say on that slide. Keep the bullet points short — just key ideas.',
        whatToExpect: 'Claude will create a numbered outline with all 8 slides. Each slide has a title and 3 concise bullet points. This gives you the complete skeleton of your presentation — ready to build from.',
        tip: 'If you do not have a structure yet from the previous lesson, just describe your topic and say "please give me an 8-slide outline" — Claude will figure out the structure on its own.'
      },
      {
        id: 'presentations-3',
        title: 'Writing the Content for Each Slide',
        learn: 'How to ask Claude to write the full, detailed text for any slide in your presentation.',
        howItWorks: 'Once you have your outline, you can ask Claude to write the full content for any slide you want — turning a brief bullet point into a complete, well-written paragraph or explanation.\n\nYou can do this one slide at a time. Just say "write the full content for slide 3" and Claude will expand it into something you can actually read or speak from.',
        tryThis: 'Can you write the full content for Slide 4 of my presentation about "The Alchemist"? The slide is about the book\'s main theme: following your Personal Legend. Please write it in clear, engaging language — about 150 words — that I could either read from the slide or speak in my own words.',
        whatToExpect: 'Claude will write polished, engaging content for that slide. It will be the right length, use clear language, and cover the topic in a way that is interesting for an audience to hear.',
        tip: 'You can ask Claude to write the content in different ways: "Write it more simply" or "Make it more passionate and inspiring" or "Add a short quote from the book."'
      },
      {
        id: 'presentations-4',
        title: 'Writing Speaker Notes',
        learn: 'How to get Claude to write what you will say out loud for each slide — natural and conversational.',
        howItWorks: 'Speaker notes are what you say when presenting a slide — they are different from what is written on the slide itself. They are conversational, natural, and guide you through what to explain to your audience.\n\nClaude can write speaker notes for any slide. These notes can be as long or short as you need — enough to speak for 1 minute, or 3 minutes, or however long that slide should take.',
        tryThis: 'Please write speaker notes for Slide 4 of my presentation about "The Alchemist." The slide is about following your Personal Legend. I want the notes to be natural and conversational — something I could actually say out loud. It should take about 2 minutes to speak. Include a smooth transition to the next slide at the end.',
        whatToExpect: 'Claude will write natural-sounding notes that you can read or use as a guide. They will feel like something a real person would say — not stiff or robotic. The ending will smoothly lead into the next slide.',
        tip: 'After Claude writes the notes, read them out loud. If anything sounds unnatural for you, just say "Make this part sound more like how I would speak" and Claude will adjust.'
      },
      {
        id: 'presentations-5',
        title: 'Using Claude with Google Slides or PowerPoint',
        learn: 'How to take what Claude wrote and put it into your presentation software.',
        howItWorks: 'Claude writes the content — your presentation software (Google Slides or PowerPoint) is where you build the visual slides. Here is how to bring them together:\n\n1. Ask Claude to write the text for each slide in a simple format.\n2. Copy the text from Claude.\n3. Open Google Slides or PowerPoint, create a slide, and paste the text.\n4. Then adjust the font, colors, and design to your taste.\n\nClaude can even format the text exactly as you need it for a specific layout.',
        tryThis: 'I am building my presentation in Google Slides. For Slide 1 (the title slide), please give me the text formatted like this:\nTitle: [main title here]\nSubtitle: [short subtitle or your name here]\n\nFor Slide 2, please give me:\nTitle: [slide title]\nBullet 1: [first point]\nBullet 2: [second point]\nBullet 3: [third point]',
        whatToExpect: 'Claude will format the text exactly as you requested — labeled and ready to copy into each slide. You will just need to paste it into the right text box in your presentation software.',
        tip: 'You can also ask Claude to suggest a color theme or font combination: "What colors and fonts would look professional and welcoming for a book club presentation?"'
      }
    ]
  },

  /* ── 5. RESEARCH & INFORMATION ── */
  {
    id: 'research-info',
    icon: '🔍',
    name: 'Research & Information',
    tag: 'Research',
    desc: 'Ask Claude to look things up, explain topics, compare options, and find accurate, up-to-date information for you.',
    lessons: [
      {
        id: 'research-info-1',
        title: 'Asking Claude to Research a Topic',
        learn: 'How to ask Claude to explain or research any topic you want to understand better.',
        howItWorks: 'Claude is like having access to an incredibly well-read and patient expert on almost any topic. You can ask it to explain something complex in simple terms, give you background on a topic, or tell you everything important you should know about something.\n\nUnlike a search engine that gives you a list of links, Claude reads everything and gives you a clear, organized explanation — tailored to exactly what you want to know.',
        tryThis: 'Tell me everything I should know about visiting Tbilisi, Georgia for the first time. I want to know: the best time to visit, the top 5 must-see places, local Georgian food I must try, and 3 practical tips for tourists. Please organize it clearly with headings.',
        whatToExpect: 'Claude will give you a well-organized, informative guide with clear sections. It will be like reading a personal travel guide written just for you — not a generic article with things you do not need.',
        tip: 'You can ask Claude about any topic this way: health questions, history, cooking techniques, how things work, current events, local customs — anything you are curious about.'
      },
      {
        id: 'research-info-2',
        title: 'Getting Up-to-Date Information',
        learn: 'How to ask Claude to search the web for current, timely information.',
        howItWorks: 'Claude has built-in knowledge up to a certain date, but it can also search the web to find current information — news, prices, schedules, requirements, and anything that changes over time.\n\nWhen you need current information (like today\'s exchange rates, recent news, or current visa rules), ask Claude to "search the web" or "look this up online." It will find the latest information and summarize it for you.',
        tryThis: 'Please search the web and tell me: what are the current visa requirements for Georgian citizens who want to visit France? I want to know: do I need a visa, what documents are required, how long the process takes, and approximately how much it costs.',
        whatToExpect: 'Claude will search for the most current information and give you a clear summary of the visa requirements. It will organize the information logically so you know exactly what you need to prepare.',
        tip: 'Always ask Claude to search the web for anything that changes frequently — prices, schedules, rules, news, weather forecasts, event dates, and opening hours.'
      },
      {
        id: 'research-info-3',
        title: 'Checking if Something Is True',
        learn: 'How to use Claude to fact-check claims and understand what the evidence really says.',
        howItWorks: 'There is a lot of misinformation on social media and even in news articles. Claude can help you fact-check claims — whether it is health advice, news stories, or things people say.\n\nYou can ask Claude to tell you what the evidence actually says about something. It will give you a balanced, honest answer and tell you when something is uncertain or contested.',
        tryThis: 'I have heard that drinking a glass of warm water with lemon every morning is very good for your health and helps you lose weight. Is this true? What does the scientific evidence actually say about this? Please be honest — I want to know both what is true and what might be exaggerated.',
        whatToExpect: 'Claude will give you an honest, balanced answer. It will tell you what the science actually supports, what is likely exaggerated, and what is simply not true — without being dismissive of any real benefits.',
        tip: 'You can fact-check anything: health claims, political statements, historical facts, things you read in messages people forward to you. Just describe the claim and ask "Is this true?"'
      },
      {
        id: 'research-info-4',
        title: 'Comparing Options',
        learn: 'How to ask Claude to compare products, services, or choices so you can make the best decision.',
        howItWorks: 'Making decisions is much easier when you can see your options clearly side by side. Claude can compare anything for you — phones, health insurance plans, travel destinations, recipes, doctors, apps, or any other choices you are weighing.\n\nTell Claude what you are choosing between and what matters most to you, and it will give you a clear comparison — sometimes as a table, sometimes as a written analysis.',
        tryThis: 'I need to choose a cloud photo storage service for my photos and I am considering Google Photos and iCloud. Can you compare them for me on these points: how much free storage each gives, the cost to upgrade, which works better with an iPhone, how easy they are to use, and which you would recommend for someone who is not very technical? Please give me your honest recommendation at the end.',
        whatToExpect: 'Claude will compare both services point by point and give you a clear recommendation. It will consider your specific situation (not technical, iPhone user) and tell you which one is the better choice for you.',
        tip: 'Ask Claude to recommend one option at the end: "Which would you choose if you were me, and why?" This helps you make a faster decision.'
      },
      {
        id: 'research-info-5',
        title: 'Summarizing an Article or Website',
        learn: 'How to paste any long article or text and get the key points quickly.',
        howItWorks: 'Long articles, news pieces, research summaries, and long emails can take a lot of time to read. Claude can read them for you and extract exactly what matters.\n\nYou can paste the text directly into Claude, or describe a topic and ask it to find and summarize key information. You can ask for any format: a short paragraph, 5 bullet points, or a detailed breakdown.',
        tryThis: 'I am going to paste a long article below. Please read it and give me:\n1. A one-sentence summary of what it is about\n2. The 5 most important points\n3. One thing I should do or know based on this article\n\n[Paste any long article or text here]',
        whatToExpect: 'Claude will read the full article and give you a structured summary in exactly the format you asked for. You will understand the key points in under a minute, without reading the whole article.',
        tip: 'After getting the summary, you can ask follow-up questions: "Does the article mention anything about [specific topic]?" or "What is the author\'s main argument?"'
      }
    ]
  },

  /* ── 6. DESIGN & VISUALS ── */
  {
    id: 'images-design',
    icon: '🎨',
    name: 'Design & Visuals',
    tag: 'Design',
    desc: 'Create stunning graphics, posters, and social media content using Claude and Canva — no design experience needed.',
    lessons: [
      {
        id: 'images-design-1',
        title: 'Getting Your Design Ideas from Claude',
        learn: 'How to describe a design project and get a complete creative direction — colors, style, and layout.',
        howItWorks: 'Before you open Canva or any design tool, start with Claude. Describe what you want to create — a poster, a social media graphic, a flyer, an invitation — and Claude will give you a full creative brief: colors to use, fonts that work, the overall mood, and specific layout ideas.\n\nThis saves you from staring at a blank screen. You go into Canva already knowing exactly what you want to build.',
        tryThis: 'I want to create a social media post to announce that I am offering homemade Georgian food catering for small events. The style should feel warm, elegant, and a little traditional. Can you give me:\n1. A color palette (3 colors with their names or codes)\n2. The mood and style I should aim for\n3. What the image should show\n4. The headline text and a short supporting sentence\n5. What to search for in Canva to find a good template',
        whatToExpect: 'Claude will give you a complete, ready-to-use creative brief. You will have specific colors, a clear visual direction, all the text content, and a Canva search term — so you can open Canva and build the design immediately.',
        tip: 'Save Claude\'s color codes (like #8B4513 or "terracotta") — you can paste them directly into Canva\'s color picker for an exact match.'
      },
      {
        id: 'images-design-2',
        title: 'Step-by-Step: Claude + Canva Workflow',
        learn: 'The exact workflow for using Claude and Canva together to create any graphic from scratch.',
        howItWorks: 'Here is the workflow that works best:\n\nStep 1 — Ask Claude for the creative direction and all the text content.\nStep 2 — Go to canva.com and search for a template using the search term Claude suggested.\nStep 3 — Pick a template you like and click "Use this template."\nStep 4 — Replace the template text with Claude\'s text.\nStep 5 — Change the colors to match Claude\'s palette.\nStep 6 — Download your finished design.\n\nThat\'s it. Claude is your creative director; Canva is your design tool.',
        tryThis: 'I want to create a simple "Thank You" card in Canva for a gift I received. The style should be elegant and minimalist — black and gold colors. Please:\n1. Write the full text for the card (headline + a warm 2-sentence message)\n2. Tell me exactly what to search in Canva\n3. Describe what the finished card should look like so I can choose the right template',
        whatToExpect: 'Claude will give you all the text, a precise Canva search term, and a description of what to look for in a template. You can complete the entire design in Canva in under 10 minutes.',
        tip: 'In Canva, click any text in a template to edit it. Click any colored shape to change its color. You do not need to know anything technical — everything is click-to-edit.'
      },
      {
        id: 'images-design-3',
        title: 'Designing Posters and Invitations',
        learn: 'How to create beautiful event posters, party invitations, and announcements.',
        howItWorks: 'Posters and invitations need to communicate clearly and look attractive. Claude helps you with both — it writes all the text and tells you exactly how to lay it out.\n\nFor any event — a birthday, a gathering, a class reunion, a community announcement — you give Claude the details and it gives you everything you need to build it in Canva.',
        tryThis: 'I am organizing a small Georgian cooking class for 8 people at my home on September 14th at 5pm. The price is 25 euros per person. I want to make a simple, beautiful invitation to share on WhatsApp.\n\nPlease write all the text for the invitation: a catchy headline, the details (what, when, where, price), a warm 2-sentence description, and how to register. Also tell me what Canva template to search for.',
        whatToExpect: 'Claude will write a complete, ready-to-use invitation text with all the details organized clearly. It will also suggest a specific Canva search term so you can find a beautiful food or cooking-themed template.',
        tip: 'For WhatsApp sharing, in Canva choose "Download" and select PNG or JPG format — these share perfectly on WhatsApp, Instagram, and Facebook.'
      },
      {
        id: 'images-design-4',
        title: 'Creating Your Personal Brand Look',
        learn: 'How to ask Claude to design a consistent visual identity — colors, fonts, and style — for your personal or professional brand.',
        howItWorks: 'If you sell things, offer services, have a social media page, or represent yourself professionally, having a consistent "look" makes a big difference. This means using the same colors, fonts, and style across everything you create.\n\nClaude can design this visual identity for you — your "brand kit" — based on a description of who you are and what you want to communicate. You then use these choices in every Canva design you make.',
        tryThis: 'I want to create a simple personal brand look for my social media pages where I share Georgian recipes and lifestyle content. I want to feel warm, authentic, and a little luxurious — not too modern, not too old-fashioned.\n\nPlease design a brand kit for me with:\n1. A primary color, secondary color, and accent color (with names and hex codes)\n2. The best font style to use (describe it — you do not need to name exact fonts)\n3. The overall visual mood and style\n4. One sentence I can use as my tagline or bio description',
        whatToExpect: 'Claude will create a complete, coherent brand identity for you. You will have specific colors to use every time, a font style direction, and a clear sense of the visual mood — so all your future designs look like they belong together.',
        tip: 'In Canva, you can save your brand colors in "Brand Kit" (available in the free version). This way, your colors are always one click away when you are designing.'
      },
      {
        id: 'images-design-5',
        title: 'Reviewing and Improving a Design with Claude',
        learn: 'How to share a photo of an existing design and get specific, actionable feedback from Claude.',
        howItWorks: 'If you have already created something in Canva — or if you found a design you like and want to understand why it works — you can share a screenshot or photo with Claude and ask for feedback.\n\nClaude will look at the design and tell you what works, what could be improved, and exactly what to change to make it look more professional or more aligned with your goals.',
        tryThis: 'Take a screenshot of any design you have made or found — a poster, a social media post, a flyer, or even a greeting card. Upload it to Claude and ask:\n\n"Please look at this design and give me honest feedback. What works well? What are 3 specific things I could change to make it look more professional and polished? Please be specific about what to change and how."',
        whatToExpect: 'Claude will give you balanced, specific feedback — noting what is already good and giving 3 concrete improvement suggestions. For example: "The font is hard to read — try making the headline larger" or "The two colors clash — replace the blue with this warmer tone."',
        tip: 'You can also upload a design you love from someone else and ask Claude: "Why does this design look so good? What design principles does it use that I can apply to my own work?"'
      },
      {
        id: 'images-design-6',
        title: 'Reading Text and Analyzing Images',
        learn: 'How to upload any photo and have Claude describe it, read text in it, or answer questions about it.',
        howItWorks: 'Claude can do more than help with design — it can also read and analyze any photo you share. This is useful when you have a photo of a sign, a document, a receipt, a product label, or anything with text you want typed out.\n\nJust upload the image and ask your question. Claude will describe what it sees, read any text, and answer whatever you want to know about the image.',
        tryThis: 'Upload a photo that has text in it — a sign, a receipt, a document, a medicine label, or a screenshot. Then ask:\n\n"Please read all the text in this image and type it out for me exactly as it appears. Then give me a one-sentence description of what this image is showing."',
        whatToExpect: 'Claude will type out all the text from the image clearly, then describe what the image shows. This is especially useful for receipts, labels in foreign languages, handwritten notes, and documents you want to copy digitally.',
        tip: 'Upload a photo of a recipe card, a handwritten family recipe, or a page from a cookbook — Claude will type it out so you can save it, translate it, or share it easily.'
      }
    ]
  },

  /* ── 7. COLLABORATION & COWORK ── */
  {
    id: 'cowork-collab',
    icon: '🤝',
    name: 'Collaboration & Cowork',
    tag: 'Teamwork',
    desc: 'Use Claude to work better with others — drafting team communications, running meetings, sharing work, and building tools your team can reuse.',
    lessons: [
      {
        id: 'cowork-collab-1',
        title: 'What Does "Coworking with Claude" Mean?',
        learn: 'How to think of Claude as a working partner that helps you collaborate more effectively with other people.',
        howItWorks: 'Coworking with Claude means using it not just for your own tasks, but to improve how you work with others. Claude can help you communicate more clearly with your team, prepare for meetings, write things on behalf of a group, review other people\'s work, and create materials that your whole team can use.\n\nThink of Claude as a very capable assistant who is always available, never tired, and always ready to help you prepare, organize, and communicate — whether you work in an office, run a small business, manage a household, or collaborate on any shared project.',
        tryThis: 'Think of a situation where you need to communicate something to a group of people — your family, a committee, a club, a team at work, or any group you are part of. Then ask Claude:\n\n"I need to send a message to a group of [describe the group]. The message is about [describe the topic]. I want the tone to be [warm/professional/clear/casual]. Can you write a short, clear message that I can send to everyone?"',
        whatToExpect: 'Claude will write a clear, well-structured group message tailored to your audience and tone. It will include a greeting, the key information, and a friendly closing — ready to copy and send.',
        tip: 'Claude can adapt the same message for different channels: "Now rewrite this same message as a shorter WhatsApp message" or "Now make it more formal for email."'
      },
      {
        id: 'cowork-collab-2',
        title: 'Using Claude Projects for Ongoing Teamwork',
        learn: 'What Claude Projects are, why they are useful for ongoing collaboration, and how to set one up.',
        howItWorks: 'A "Project" in Claude is a dedicated space that remembers important context across all your conversations. Instead of explaining the same background every time you start a new chat, a Project holds all the key information permanently — so Claude always knows who you are, what your team does, and what your goals are.\n\nThis is ideal for ongoing work: managing a small business, coordinating a community group, running a club, or collaborating on a long project. Once you set up the Project, every conversation inside it starts with full context — no repeating yourself.\n\nTo create a Project, look for "Projects" in the left sidebar of claude.ai and click "New Project."',
        tryThis: 'Create a new Project in claude.ai for something you are working on (a business, a club, a family project). Once inside the Project, start a conversation with this setup message:\n\n"I am setting up this project so you always remember important context. Here is what you need to know: [describe who you are, what the project is about, who the team or group is, and what our main goals are]. Please confirm you understand and summarize this back to me."',
        whatToExpect: 'Claude will read everything you shared and summarize it back to confirm it understood. From that point on, every conversation in this Project will start with Claude already knowing all this context — you never have to repeat it.',
        tip: 'You can add documents, guidelines, or team rules to a Project\'s "Knowledge" section. Claude will refer to these automatically in every conversation within the Project.'
      },
      {
        id: 'cowork-collab-3',
        title: 'Running Better Meetings',
        learn: 'How to use Claude to prepare meeting agendas, write follow-up summaries, and capture action items.',
        howItWorks: 'Claude can help you before, during, and after a meeting.\n\nBefore: Ask Claude to draft a clear agenda based on the topics you need to cover.\n\nAfter: Give Claude your rough notes from the meeting and ask it to write a clean summary with decisions made and action items listed.\n\nThis saves time, makes meetings more focused, and ensures nothing is forgotten.',
        tryThis: 'I have a team meeting coming up. The topics we need to cover are: 1) review of last month\'s sales, 2) discussion of a new product idea, 3) planning for the upcoming holiday promotion, and 4) any other business. The meeting is 1 hour long and there will be 5 people.\n\nCan you write a clear, professional meeting agenda? Include time estimates for each item and a short description of what we need to accomplish in each section.',
        whatToExpect: 'Claude will create a structured agenda with time blocks, clear topic descriptions, and a logical order. You can share this with your team before the meeting so everyone comes prepared.',
        tip: 'After the meeting, type a few rough notes about what was decided and ask Claude: "Can you turn these notes into a clean meeting summary with a list of action items and who is responsible for each one?"'
      },
      {
        id: 'cowork-collab-4',
        title: 'Writing Team Updates and Newsletters',
        learn: 'How to ask Claude to write regular team updates, progress reports, or internal newsletters.',
        howItWorks: 'Keeping a team, a community, or a family group informed takes regular communication. Claude can write these updates for you — whether it is a weekly team update, a progress report, a club newsletter, or a family group announcement.\n\nYou provide the key facts and Claude turns them into well-written, professional communication that is ready to share.',
        tryThis: 'I need to write a brief weekly update for my small team. Here are the key points from this week:\n- We completed the redesign of the website homepage\n- We had a meeting with a potential new client on Tuesday\n- One team member is on vacation next week\n- Next week\'s priority is finishing the product catalog\n\nCan you write a friendly, professional weekly update email based on these points? It should take about 1 minute to read. Address it to "Team" and sign it from "Manana."',
        whatToExpect: 'Claude will write a polished, well-structured team update email with a natural flow — not just a bullet list, but proper sentences and a warm tone that keeps the team informed and motivated.',
        tip: 'You can ask Claude to write the same update in different formats: "Also give me a shorter version I can post in our WhatsApp group — maximum 5 lines."'
      },
      {
        id: 'cowork-collab-5',
        title: 'Reviewing and Improving a Colleague\'s Work',
        learn: 'How to paste someone else\'s document or message and ask Claude to review, improve, or provide feedback on it.',
        howItWorks: 'When a colleague, family member, or team member shares something they have written — a proposal, a letter, a report, a message — you can ask Claude to help you review it.\n\nClaude can provide constructive feedback, improve the writing style, check for errors, or suggest how to make it clearer and more effective. This is a respectful way to help others improve their work without spending hours writing detailed comments yourself.',
        tryThis: 'A colleague has written this short proposal and asked for my feedback. Can you review it and:\n1. Identify the 2-3 strongest points\n2. Point out 2-3 things that could be clearer or stronger\n3. Suggest one specific improvement to the opening paragraph\n\n[Paste the document, email, or text you want reviewed here]',
        whatToExpect: 'Claude will give you balanced, specific feedback — acknowledging the strengths before addressing the areas for improvement. The feedback will be constructive and professional, easy to share with your colleague.',
        tip: 'You can ask Claude to rewrite the improved version: "Now rewrite the opening paragraph using the suggestion you gave." This gives you a concrete example to share alongside the feedback.'
      },
      {
        id: 'cowork-collab-6',
        title: 'Creating Templates Your Team Can Reuse',
        learn: 'How to ask Claude to build reusable templates — for emails, reports, forms, or any repeating document.',
        howItWorks: 'If you or your team write the same type of document repeatedly — a client proposal, a weekly report, a follow-up email, a feedback form — a template saves enormous time. Instead of starting from scratch each time, you fill in the blanks.\n\nClaude can create professional, well-structured templates for any type of document. It will add clear placeholders like [Client Name] or [Date] so anyone on your team can fill it in quickly.',
        tryThis: 'Please create a reusable email template for following up with a potential client after an initial meeting. The template should:\n- Thank them for their time\n- Briefly remind them of what was discussed\n- Clearly state the next step we are proposing\n- Give them an easy way to respond\n\nUse [placeholders] for all the parts that will change each time (name, date, specific topics discussed, etc.).',
        whatToExpect: 'Claude will create a professional email template with clearly marked [placeholders] for all the variable information. You or your team can fill it in in under 2 minutes for each new client — saving hours of writing time.',
        tip: 'Ask Claude to create a whole set of templates at once: "Can you create 3 versions of this template — one formal, one warm and friendly, and one very brief?" Then use the right one depending on the client.'
      }
    ]
  }

];


// ── STATE ────────────────────────────────────────────────

let currentModuleId = null;
let currentLessonId = null;


// ── STORAGE ──────────────────────────────────────────────

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem('manana_progress') || '{}');
  } catch (e) {
    return {};
  }
}

function saveProgress(p) {
  localStorage.setItem('manana_progress', JSON.stringify(p));
}

function markLessonComplete(moduleId, lessonId) {
  const p = loadProgress();
  if (!p[moduleId]) p[moduleId] = {};
  p[moduleId][lessonId] = true;
  saveProgress(p);
}

function markLessonIncomplete(moduleId, lessonId) {
  const p = loadProgress();
  if (!p[moduleId]) p[moduleId] = {};
  p[moduleId][lessonId] = false;
  saveProgress(p);
}

function isLessonComplete(moduleId, lessonId) {
  const p = loadProgress();
  return ((p[moduleId] || {})[lessonId]) === true;
}

function getModuleProgress(moduleId) {
  const mod = MODULES.find(function(m) { return m.id === moduleId; });
  const p = loadProgress();
  const mp = p[moduleId] || {};
  const total = mod.lessons.length;
  const done = mod.lessons.filter(function(l) { return mp[l.id] === true; }).length;
  return { done: done, total: total };
}


// ── NAVIGATION ───────────────────────────────────────────

function showView(viewId) {
  var views = document.querySelectorAll('.view');
  for (var i = 0; i < views.length; i++) {
    views[i].classList.add('hidden');
  }
  document.getElementById(viewId).classList.remove('hidden');
  window.scrollTo(0, 0);
}

function openModule(moduleId) {
  currentModuleId = moduleId;
  renderModuleView(moduleId);
  showView('view-module');
}

function openLesson(moduleId, lessonId) {
  currentModuleId = moduleId;
  currentLessonId = lessonId;
  renderLessonView(moduleId, lessonId);
  showView('view-lesson');
}

function goHome() {
  renderHomeCards();
  showView('view-home');
}

function goToModule() {
  renderModuleView(currentModuleId);
  showView('view-module');
}

function goToPrevLesson() {
  var mod = MODULES.find(function(m) { return m.id === currentModuleId; });
  var idx = mod.lessons.findIndex(function(l) { return l.id === currentLessonId; });
  if (idx > 0) {
    openLesson(currentModuleId, mod.lessons[idx - 1].id);
  } else {
    goToModule();
  }
}

function goToNextLesson() {
  var mod = MODULES.find(function(m) { return m.id === currentModuleId; });
  var idx = mod.lessons.findIndex(function(l) { return l.id === currentLessonId; });
  if (idx < mod.lessons.length - 1) {
    openLesson(currentModuleId, mod.lessons[idx + 1].id);
  } else {
    goToModule();
  }
}


// ── UTILITIES ────────────────────────────────────────────

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function paragraphs(text) {
  return text.split('\n\n').map(function(p) {
    return '<p>' + escapeHtml(p) + '</p>';
  }).join('');
}


// ── RENDERERS ────────────────────────────────────────────

function renderHomeCards() {
  var p = loadProgress();
  var grid = document.getElementById('tools-grid');
  grid.innerHTML = MODULES.map(function(mod) {
    var prog = getModuleProgress(mod.id);
    var allDone = prog.done === prog.total;
    return '<div class="tool-card" onclick="openModule(\'' + mod.id + '\')">' +
      '<div class="tool-icon">' + mod.icon + '</div>' +
      '<div class="tool-info">' +
        '<div class="tool-name">' + escapeHtml(mod.name) + '</div>' +
        '<div class="tool-desc">' + escapeHtml(mod.desc) + '</div>' +
        '<div class="tool-tag">' + escapeHtml(mod.tag) + '</div>' +
      '</div>' +
      '<div class="tool-progress' + (allDone ? ' complete' : '') + '">' +
        prog.done + ' / ' + prog.total + '<br>done' +
      '</div>' +
    '</div>';
  }).join('');
}

function renderProgressBar(moduleId, activeLessonId) {
  var mod = MODULES.find(function(m) { return m.id === moduleId; });
  var p = loadProgress();
  var mp = p[moduleId] || {};

  var html = '<div class="progress-bar-wrap"><div class="progress-bar">';
  mod.lessons.forEach(function(lesson, i) {
    var done = mp[lesson.id] === true;
    var isCurrent = lesson.id === activeLessonId;
    var stepClass = 'progress-step' + (done ? ' done' : '') + (isCurrent ? ' current' : '');
    var shortTitle = lesson.title.length > 12 ? lesson.title.substring(0, 12) + '…' : lesson.title;

    html += '<div class="' + stepClass + '" onclick="openLesson(\'' + moduleId + '\', \'' + lesson.id + '\')" title="' + escapeHtml(lesson.title) + '">';
    html += '<div class="step-dot">' + (done ? '✓' : (i + 1)) + '</div>';
    html += '<span class="step-label">' + escapeHtml(shortTitle) + '</span>';
    html += '</div>';

    if (i < mod.lessons.length - 1) {
      html += '<div class="step-connector' + (done ? ' done' : '') + '"></div>';
    }
  });
  html += '</div></div>';
  return html;
}

function renderModuleView(moduleId) {
  var mod = MODULES.find(function(m) { return m.id === moduleId; });
  var prog = getModuleProgress(moduleId);
  var p = loadProgress();
  var mp = p[moduleId] || {};

  // Update back button
  document.getElementById('module-back-btn').textContent = '← All Topics';

  // Progress bar
  document.getElementById('module-progress-bar').innerHTML = renderProgressBar(moduleId, null);

  // Module content
  var lessonListHtml = mod.lessons.map(function(lesson, i) {
    var done = mp[lesson.id] === true;
    return '<div class="lesson-item" onclick="openLesson(\'' + moduleId + '\', \'' + lesson.id + '\')">' +
      '<div class="lesson-item-check' + (done ? ' done' : '') + '">' + (done ? '✓' : '') + '</div>' +
      '<div class="lesson-item-info">' +
        '<div class="lesson-item-number">Lesson ' + (i + 1) + '</div>' +
        '<div class="lesson-item-title">' + escapeHtml(lesson.title) + '</div>' +
        '<div class="lesson-item-learn">' + escapeHtml(lesson.learn) + '</div>' +
      '</div>' +
      '<div class="lesson-item-arrow">›</div>' +
    '</div>';
  }).join('');

  document.getElementById('module-content').innerHTML =
    '<div class="module-header">' +
      '<div class="module-icon-large">' + mod.icon + '</div>' +
      '<h2>' + escapeHtml(mod.name) + '</h2>' +
      '<p class="module-desc">' + escapeHtml(mod.desc) + '</p>' +
      '<span class="module-progress-badge">' + prog.done + ' of ' + prog.total + ' lessons complete</span>' +
    '</div>' +
    '<div class="lesson-list">' + lessonListHtml + '</div>';
}

function renderLessonView(moduleId, lessonId) {
  var mod = MODULES.find(function(m) { return m.id === moduleId; });
  var lessonIdx = mod.lessons.findIndex(function(l) { return l.id === lessonId; });
  var lesson = mod.lessons[lessonIdx];
  var isComplete = isLessonComplete(moduleId, lessonId);
  var isLast = lessonIdx === mod.lessons.length - 1;
  var isFirst = lessonIdx === 0;

  // Update back button
  document.getElementById('lesson-back-btn').textContent = '← Back to ' + mod.name;

  // Progress bar
  document.getElementById('lesson-progress-bar').innerHTML = renderProgressBar(moduleId, lessonId);

  // Lesson body
  var prevBtn = isFirst
    ? '<button class="nav-btn" onclick="goToModule()">← Back to lessons</button>'
    : '<button class="nav-btn" onclick="goToPrevLesson()">← Previous</button>';

  var nextBtn = isLast
    ? '<button class="nav-btn primary" onclick="goToModule()">All done! →</button>'
    : '<button class="nav-btn primary" onclick="goToNextLesson()">Next lesson →</button>';

  document.getElementById('lesson-content').innerHTML =
    '<div class="lesson-eyebrow">Lesson ' + (lessonIdx + 1) + ' of ' + mod.lessons.length + ' · ' + escapeHtml(mod.name) + '</div>' +
    '<div class="lesson-title">' + escapeHtml(lesson.title) + '</div>' +

    '<div class="lesson-section">' +
      '<h3>What you\'ll learn</h3>' +
      '<p>' + escapeHtml(lesson.learn) + '</p>' +
    '</div>' +

    '<div class="lesson-section">' +
      '<h3>How it works</h3>' +
      paragraphs(lesson.howItWorks) +
    '</div>' +

    '<div class="lesson-section">' +
      '<h3>Try This</h3>' +
      '<p class="try-instruction">Copy this prompt and paste it into <strong>claude.ai</strong>:</p>' +
      '<div class="prompt-box">' +
        '<pre class="prompt-text" id="prompt-text">' + escapeHtml(lesson.tryThis) + '</pre>' +
        '<button class="copy-btn" onclick="copyPrompt()">Copy</button>' +
      '</div>' +
    '</div>' +

    '<div class="lesson-section">' +
      '<h3>What to expect</h3>' +
      paragraphs(lesson.whatToExpect) +
    '</div>' +

    '<div class="lesson-section tip-box">' +
      '<h3>💡 Tip</h3>' +
      '<p>' + escapeHtml(lesson.tip) + '</p>' +
    '</div>' +

    '<div class="lesson-complete-row">' +
      '<label class="complete-label">' +
        '<input type="checkbox" id="lesson-complete-check" ' + (isComplete ? 'checked' : '') + ' onchange="toggleComplete(this)">' +
        'I finished this lesson' +
      '</label>' +
    '</div>' +

    '<div class="lesson-nav">' + prevBtn + nextBtn + '</div>';
}


// ── COMPLETION & COPY ────────────────────────────────────

function toggleComplete(checkbox) {
  if (checkbox.checked) {
    markLessonComplete(currentModuleId, currentLessonId);
  } else {
    markLessonIncomplete(currentModuleId, currentLessonId);
  }
  document.getElementById('lesson-progress-bar').innerHTML =
    renderProgressBar(currentModuleId, currentLessonId);
}

function copyPrompt() {
  var text = document.getElementById('prompt-text').textContent;
  var btn = document.querySelector('.copy-btn');

  function onSuccess() {
    btn.textContent = 'Copied!';
    setTimeout(function() { btn.textContent = 'Copy'; }, 2000);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(function() {
      fallbackCopy(text, btn);
    });
  } else {
    fallbackCopy(text, btn);
  }
}

function fallbackCopy(text, btn) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    btn.textContent = 'Copied!';
    setTimeout(function() { btn.textContent = 'Copy'; }, 2000);
  } catch (e) {
    btn.textContent = 'Select & copy above';
  }
  document.body.removeChild(ta);
}


// ── THEME ────────────────────────────────────────────────

function toggleTheme() {
  var html = document.documentElement;
  var isDark = html.getAttribute('data-theme') === 'dark';
  var next = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('manana_theme', next);
  document.getElementById('toggle-icon').textContent = isDark ? '🌙' : '☀️';
  document.getElementById('toggle-label').textContent = isDark ? 'Dark mode' : 'Light mode';
}

function initTheme() {
  var saved = localStorage.getItem('manana_theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('toggle-icon').textContent = '☀️';
    document.getElementById('toggle-label').textContent = 'Light mode';
  }
}


// ── HERO NAME ANIMATION ──────────────────────────────────

var heroNames = ['Manana!', 'Mamá!', 'Mami!', 'Carmela!', 'Flaca!', 'Mamacita!', 'Menchi!'];
var heroNameIdx = 0;

function cycleHeroName() {
  var el = document.getElementById('hero-name');
  if (!el) return;

  // Fade out upward
  el.classList.add('name-out');

  setTimeout(function() {
    // Jump to next name, position below
    heroNameIdx = (heroNameIdx + 1) % heroNames.length;
    el.textContent = heroNames[heroNameIdx];
    el.classList.remove('name-out');
    el.classList.add('name-in');

    // Force reflow so the browser registers the name-in position before animating
    el.offsetHeight;

    // Remove name-in to trigger the CSS transition fade-in
    el.classList.remove('name-in');
  }, 350);
}


// ── INIT ─────────────────────────────────────────────────

function init() {
  initTheme();
  renderHomeCards();
  setInterval(cycleHeroName, 5000);
}

document.addEventListener('DOMContentLoaded', init);

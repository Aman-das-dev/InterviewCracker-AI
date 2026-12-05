/**
 * Database Seed Script
 * Populates the DB with initial company data and coding questions
 * Run: node src/utils/seed.js
 */

const mongoose = require('mongoose');
require('dotenv').config();
const Company = require('../models/Company');
const CodingQuestion = require('../models/CodingQuestion');

const companies = [
  {
    name: 'TCS',
    slug: 'tcs',
    description: 'Tata Consultancy Services - India\'s largest IT services company',
    category: 'Service',
    difficulty: 'Easy',
    avgPackage: '3.5 - 7 LPA',
    requiredSkills: ['Java', 'Python', 'SQL', 'Data Structures', 'Aptitude'],
    process: [
      { step: 1, title: 'Online Test (TCS NQT)', description: 'Aptitude + Reasoning + Verbal + Coding sections', duration: '3 hours' },
      { step: 2, title: 'Technical Interview', description: 'Core CS concepts, programming languages, projects', duration: '45-60 min' },
      { step: 3, title: 'HR Interview', description: 'Background, career goals, behavioral questions', duration: '20-30 min' },
    ],
    questions: [
      { question: 'What is the difference between Abstract class and Interface?', category: 'technical', difficulty: 'easy', answer: 'Abstract class can have method implementations and constructors; interface only declares methods (before Java 8). A class can implement multiple interfaces but extend only one abstract class.' },
      { question: 'Explain normalization in databases.', category: 'technical', difficulty: 'medium', answer: 'Normalization organizes a database to reduce redundancy. 1NF: atomic values. 2NF: no partial dependency. 3NF: no transitive dependency. BCNF: every determinant is a candidate key.' },
      { question: 'Why do you want to join TCS?', category: 'hr', difficulty: 'easy', answer: 'Focus on TCS global presence, learning opportunities, and career growth.' },
      { question: 'What is polymorphism? Explain with example.', category: 'technical', difficulty: 'easy', answer: 'Polymorphism allows objects of different classes to be treated as objects of a common superclass. Runtime: method overriding. Compile-time: method overloading.' },
      { question: 'Tell me about a situation where you resolved a conflict in a team.', category: 'behavioral', difficulty: 'easy', answer: 'Use STAR format: Situation, Task, Action, Result.' },
    ],
    tips: [
      'Focus heavily on aptitude and reasoning for NQT',
      'Practice previous TCS NQT papers from GeeksforGeeks',
      'Know your resume projects thoroughly',
      'Strong verbal and communication skills are essential',
      'Be confident about your technical stack',
    ],
  },
  {
    name: 'Infosys',
    slug: 'infosys',
    description: 'Infosys Limited - Global leader in next-generation digital services',
    category: 'Service',
    difficulty: 'Easy',
    avgPackage: '3.6 - 8 LPA',
    requiredSkills: ['Java', 'C++', 'Python', 'OOP', 'DBMS', 'OS'],
    process: [
      { step: 1, title: 'Online Assessment (InfyTQ)', description: 'Aptitude, logical reasoning, verbal ability, coding challenges', duration: '2.5 hours' },
      { step: 2, title: 'Technical Round', description: 'OOPS, DBMS, DS concepts, programming languages', duration: '45 min' },
      { step: 3, title: 'HR Round', description: 'Relocation, career goals, company knowledge', duration: '20 min' },
    ],
    questions: [
      { question: 'Explain the 4 pillars of OOP.', category: 'technical', difficulty: 'easy', answer: 'Encapsulation (data hiding), Inheritance (code reuse), Polymorphism (many forms), Abstraction (hiding implementation details).' },
      { question: 'What is a deadlock and how can it be prevented?', category: 'technical', difficulty: 'medium', answer: 'Deadlock occurs when processes wait on each other indefinitely. Prevention: eliminate one of four conditions (mutual exclusion, hold and wait, no preemption, circular wait).' },
      { question: 'Are you willing to relocate anywhere in India?', category: 'hr', difficulty: 'easy', answer: 'Express willingness to relocate as Infosys has offices across India.' },
      { question: 'Explain JOIN types in SQL.', category: 'technical', difficulty: 'medium', answer: 'INNER JOIN (matching rows), LEFT JOIN (all left + matching right), RIGHT JOIN (all right + matching left), FULL OUTER JOIN (all rows from both).' },
    ],
    tips: [
      'Complete InfyTQ certification for direct referral',
      'Practice coding on HackerRank platform',
      'Study OS and DBMS thoroughly',
      'Prepare behavioral answers using STAR method',
      'Know current tech trends in AI and Cloud',
    ],
  },
  {
    name: 'Wipro',
    slug: 'wipro',
    description: 'Wipro Limited - Leading global IT consulting and services company',
    category: 'Service',
    difficulty: 'Easy',
    avgPackage: '3.5 - 6.5 LPA',
    requiredSkills: ['Java', 'Python', 'SQL', 'Aptitude', 'Communication'],
    process: [
      { step: 1, title: 'AMCAT / Wipro Elite NTH Test', description: 'Aptitude, verbal, logical + written communication + coding', duration: '2.5 hours' },
      { step: 2, title: 'Technical Interview', description: 'Core concepts, project discussion, coding problems', duration: '40 min' },
      { step: 3, title: 'HR Interview', description: 'Company values, career aspirations, relocation', duration: '15-20 min' },
    ],
    questions: [
      { question: 'Difference between stack and heap memory?', category: 'technical', difficulty: 'easy', answer: 'Stack: stores local variables, function calls, LIFO, faster, limited size. Heap: dynamic memory allocation, managed by garbage collector, larger, slower.' },
      { question: 'Where do you see yourself in 5 years?', category: 'hr', difficulty: 'easy', answer: 'Express growth within the company, technical expertise and leadership aspirations.' },
    ],
    tips: [
      'Wipro Elite NTH is competitive — practice aptitude daily',
      'Good communication skills can differentiate you',
      'Learn at least one programming language well',
      'Prepare a solid introduction and project explanation',
    ],
  },
  {
    name: 'Amazon',
    slug: 'amazon',
    description: 'Amazon.com - World\'s largest e-commerce and cloud computing company',
    category: 'Product',
    difficulty: 'Hard',
    avgPackage: '25 - 50 LPA',
    requiredSkills: ['Data Structures', 'Algorithms', 'System Design', 'LLD', 'Leadership Principles'],
    process: [
      { step: 1, title: 'Online Assessment', description: 'Two coding problems (LeetCode medium/hard) + work simulation', duration: '2 hours' },
      { step: 2, title: 'Phone/Video Screen', description: 'One coding + behavioral questions (Leadership Principles)', duration: '1 hour' },
      { step: 3, title: 'Loop Interviews (4-5 rounds)', description: 'Coding, System Design, LLD, Behavioral (LP focus in every round)', duration: '4-6 hours' },
      { step: 4, title: 'Bar Raiser Round', description: 'Final culture and standards check by senior interviewer', duration: '1 hour' },
    ],
    questions: [
      { question: 'Tell me about a time you failed and what you learned.', category: 'behavioral', difficulty: 'medium', answer: 'Amazon Leadership Principle: Learn and Be Curious / Earn Trust. Be specific, own the failure, focus on learning.' },
      { question: 'Design a URL shortener like bit.ly', category: 'technical', difficulty: 'hard', answer: 'Key components: REST API, hash generation (MD5/base62), database (SQL for mappings), cache (Redis), load balancer, CDN. Discuss scaling, collision handling, expiry.' },
      { question: 'Implement LRU Cache.', category: 'technical', difficulty: 'hard', answer: 'Use HashMap + Doubly Linked List. O(1) get and put. HashMap for O(1) access, DLL for O(1) insertion/deletion at both ends.' },
      { question: 'Tell me about a time you disagreed with your manager.', category: 'behavioral', difficulty: 'medium', answer: 'LP: Have Backbone; Disagree and Commit. Show respectful disagreement with data, then commitment to team decision.' },
    ],
    tips: [
      'Master all 16 Amazon Leadership Principles — every round has LP questions',
      'Practice LeetCode: focus on Trees, Graphs, DP, Sliding Window',
      'System Design: practice HLD and LLD for common systems',
      'Use STAR format strictly for all behavioral answers',
      'Know Amazon\'s services: EC2, S3, Lambda, DynamoDB, SQS',
    ],
  },
  {
    name: 'Microsoft',
    slug: 'microsoft',
    description: 'Microsoft Corporation - Multinational technology corporation',
    category: 'Product',
    difficulty: 'Very Hard',
    avgPackage: '30 - 60 LPA',
    requiredSkills: ['DSA', 'System Design', 'OOP', 'Problem Solving', 'CS Fundamentals'],
    process: [
      { step: 1, title: 'Coding Assessment', description: 'Online coding round on HackerRank/CodeSignal', duration: '90 min' },
      { step: 2, title: 'Technical Rounds (3)', description: 'DSA problems (medium-hard), CS fundamentals, coding on whiteboard', duration: '3 hours' },
      { step: 3, title: 'System Design Round', description: 'Design scalable systems (for SDE2+)', duration: '1 hour' },
      { step: 4, title: 'As-Appropriate (AA) Round', description: 'Final round with senior leadership', duration: '1 hour' },
    ],
    questions: [
      { question: 'Find the lowest common ancestor of two nodes in a BST.', category: 'technical', difficulty: 'medium', answer: 'If both nodes are less than root, go left. If both greater, go right. Otherwise current node is LCA. O(h) time complexity.' },
      { question: 'Design Microsoft Teams from scratch.', category: 'technical', difficulty: 'hard', answer: 'Components: WebRTC for video, WebSocket for chat, Azure blob for file storage, microservices, Redis for presence, Azure CDN.' },
      { question: 'What is your biggest weakness?', category: 'hr', difficulty: 'easy', answer: 'Be genuine. Mention a real weakness and immediately follow with steps you\'re taking to improve it.' },
    ],
    tips: [
      'Practice 150+ LeetCode problems focusing on patterns',
      'Microsoft focuses heavily on coding ability — no tricks',
      'Communication during coding is crucial — think out loud',
      'Study OS, Networking, DBMS fundamentals deeply',
      'Prepare 5+ detailed project examples using STAR format',
    ],
  },
  {
    name: 'Google',
    slug: 'google',
    description: 'Google LLC - Multinational technology company specializing in internet services',
    category: 'Product',
    difficulty: 'Very Hard',
    avgPackage: '40 - 100+ LPA',
    requiredSkills: ['Advanced DSA', 'System Design', 'Problem Solving', 'CS Theory', 'Coding Excellence'],
    process: [
      { step: 1, title: 'Recruiter Screen', description: 'Initial call to assess background and interest', duration: '30 min' },
      { step: 2, title: 'Phone/Video Interviews (2)', description: 'Coding problems (medium-hard LeetCode), clean code expected', duration: '2 hours' },
      { step: 3, title: 'Onsite Loop (5-6 rounds)', description: 'Coding, System Design, Leadership & Communication, Googliness', duration: '5-6 hours' },
      { step: 4, title: 'Hiring Committee Review', description: 'Feedback from all interviewers reviewed by committee', duration: '2-4 weeks' },
    ],
    questions: [
      { question: 'Implement a search autocomplete system.', category: 'technical', difficulty: 'hard', answer: 'Use Trie for prefix matching, rank results by frequency/recency, cache popular queries with Redis, use async debounce on frontend.' },
      { question: 'Design Google Maps.', category: 'technical', difficulty: 'hard', answer: 'Map tiles (quad-tree partitioning), graph algorithms (Dijkstra/A*), GPS/location services, caching layers, real-time traffic updates via event streaming.' },
      { question: 'Describe a project you\'re most proud of.', category: 'behavioral', difficulty: 'medium', answer: 'Focus on impact, scale, and innovation. Quantify results. Show engineering excellence.' },
    ],
    tips: [
      'Solve 300+ LeetCode problems — especially hard problems',
      'Google values elegant, bug-free code — not just working code',
      'System Design: master CAP theorem, distributed systems, consistency models',
      'Think out loud — interviewers assess problem-solving approach',
      'Read "Cracking the Coding Interview" by Gayle McDowell',
      'Practice mock interviews on Pramp or interviewing.io',
    ],
  },
  {
    name: 'Accenture',
    slug: 'accenture',
    description: 'Accenture plc - Global professional services company',
    category: 'Service',
    difficulty: 'Easy',
    avgPackage: '4 - 8 LPA',
    requiredSkills: ['Communication', 'Problem Solving', 'Basic Programming', 'SQL', 'Cloud Basics'],
    process: [
      { step: 1, title: 'Cognitive & Technical Assessment', description: 'Abstract reasoning, common sense, attention to detail, coding', duration: '2 hours' },
      { step: 2, title: 'Communication Assessment', description: 'Spoken and written English evaluation', duration: '30 min' },
      { step: 3, title: 'Interview Round', description: 'Technical + HR questions combined', duration: '45 min' },
    ],
    questions: [
      { question: 'Explain cloud computing and its advantages.', category: 'technical', difficulty: 'easy', answer: 'On-demand delivery of IT resources over internet. Advantages: scalability, cost savings, flexibility, reliability, security.' },
      { question: 'What is Agile methodology?', category: 'technical', difficulty: 'easy', answer: 'Iterative software development approach. Key concepts: sprints, scrum, user stories, continuous delivery, collaboration.' },
    ],
    tips: [
      'Strong communication skills are paramount at Accenture',
      'Research Accenture\'s current projects and focus areas (AI, Cloud)',
      'Practice abstract reasoning and pattern recognition',
      'Show enthusiasm for consulting and client-facing work',
    ],
  },
  {
    name: 'Cognizant',
    slug: 'cognizant',
    description: 'Cognizant Technology Solutions - American multinational IT company',
    category: 'Service',
    difficulty: 'Easy',
    avgPackage: '3.5 - 7 LPA',
    requiredSkills: ['Java', 'SQL', 'DS Basics', 'Aptitude', 'Communication'],
    process: [
      { step: 1, title: 'Aptitude Test', description: 'Quantitative, verbal, logical reasoning + programming MCQs', duration: '2 hours' },
      { step: 2, title: 'Technical Interview', description: 'Core concepts, basic coding, project discussion', duration: '40 min' },
      { step: 3, title: 'HR Interview', description: 'Background check, joining preferences', duration: '20 min' },
    ],
    questions: [
      { question: 'What is the difference between TCP and UDP?', category: 'technical', difficulty: 'easy', answer: 'TCP: connection-oriented, reliable, ordered delivery. UDP: connectionless, faster, no guarantee of delivery. Use TCP for web/email, UDP for video/gaming.' },
    ],
    tips: [
      'GeeksforGeeks practice papers are very relevant for Cognizant',
      'Know your OOPS and DBMS fundamentals',
      'Aptitude is crucial — practice 30 min daily',
    ],
  },
  {
    name: 'Capgemini',
    slug: 'capgemini',
    description: 'Capgemini SE - French multinational IT services and consulting company',
    category: 'Service',
    difficulty: 'Easy',
    avgPackage: '4 - 8 LPA',
    requiredSkills: ['Python', 'Java', 'SQL', 'Aptitude', 'Pseudocode'],
    process: [
      { step: 1, title: 'Game-based Assessment', description: 'Gamified cognitive ability test (unique to Capgemini)', duration: '45 min' },
      { step: 2, title: 'Technical & Behavioral Assessment', description: 'Pseudo code, programming, behavioral situational questions', duration: '2 hours' },
      { step: 3, title: 'Technical Interview', description: 'Project, tech stack, basic coding', duration: '30 min' },
      { step: 4, title: 'HR Interview', description: 'Values, career aspirations, location preference', duration: '20 min' },
    ],
    questions: [
      { question: 'Explain the concept of microservices.', category: 'technical', difficulty: 'medium', answer: 'Architecture where application is built as small independent services, each running its own process and communicating via APIs. Advantages: scalability, independent deployment, tech diversity.' },
    ],
    tips: [
      'Practice Capgemini\'s unique game-based assessment on their website',
      'Pseudo-code questions are unique — practice writing algorithm logic',
      'Value alignment is important — research Capgemini\'s culture',
    ],
  },
];

const codingQuestions = [
  {
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    difficulty: 'Easy',
    category: 'Arrays',
    tags: ['HashMap', 'Array'],
    sampleInput: 'nums = [2,7,11,15], target = 9',
    sampleOutput: '[0,1]',
    explanation: 'nums[0] + nums[1] = 2 + 7 = 9, so we return [0, 1].',
    constraints: '2 <= nums.length <= 10^4, -10^9 <= nums[i] <= 10^9',
    companies: ['Amazon', 'Google', 'Microsoft', 'Facebook'],
    starterCode: {
      javascript: 'function twoSum(nums, target) {\n  // Your solution here\n}',
      python: 'def two_sum(nums, target):\n    # Your solution here\n    pass',
      java: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your solution here\n    }\n}',
    },
  },
  {
    title: 'Reverse a Linked List',
    description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
    difficulty: 'Easy',
    category: 'Other',
    tags: ['Linked List', 'Recursion', 'Iterative'],
    sampleInput: 'head = [1,2,3,4,5]',
    sampleOutput: '[5,4,3,2,1]',
    explanation: 'Reverse all the node pointers so the list goes from tail to head.',
    constraints: 'The number of nodes in the list is in the range [0, 5000].',
    companies: ['Amazon', 'Microsoft', 'TCS'],
    starterCode: {
      javascript: 'function reverseList(head) {\n  // Your solution here\n}',
      python: 'def reverse_list(head):\n    # Your solution here\n    pass',
      java: 'class Solution {\n    public ListNode reverseList(ListNode head) {\n        // Your solution here\n    }\n}',
    },
  },
  {
    title: 'Valid Parentheses',
    description: 'Given a string s containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.',
    difficulty: 'Easy',
    category: 'Strings',
    tags: ['Stack', 'String'],
    sampleInput: 's = "()[]{}"',
    sampleOutput: 'true',
    explanation: 'Use a stack to track opening brackets and match them with closing brackets.',
    constraints: '1 <= s.length <= 10^4',
    companies: ['Amazon', 'Google', 'Infosys'],
    starterCode: {
      javascript: 'function isValid(s) {\n  // Your solution here\n}',
      python: 'def is_valid(s):\n    # Your solution here\n    pass',
      java: 'class Solution {\n    public boolean isValid(String s) {\n        // Your solution here\n    }\n}',
    },
  },
  {
    title: 'Longest Substring Without Repeating Characters',
    description: 'Given a string s, find the length of the longest substring without repeating characters.',
    difficulty: 'Medium',
    category: 'Strings',
    tags: ['Sliding Window', 'HashMap', 'String'],
    sampleInput: 's = "abcabcbb"',
    sampleOutput: '3',
    explanation: 'The answer is "abc", with the length of 3. Use sliding window with a set.',
    constraints: '0 <= s.length <= 5 * 10^4',
    companies: ['Google', 'Amazon', 'Microsoft', 'TCS'],
    starterCode: {
      javascript: 'function lengthOfLongestSubstring(s) {\n  // Your solution here\n}',
      python: 'def length_of_longest_substring(s):\n    # Your solution here\n    pass',
      java: 'class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Your solution here\n    }\n}',
    },
  },
  {
    title: 'Binary Search',
    description: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, return its index. Otherwise, return -1.',
    difficulty: 'Easy',
    category: 'Searching',
    tags: ['Binary Search', 'Array'],
    sampleInput: 'nums = [-1,0,3,5,9,12], target = 9',
    sampleOutput: '4',
    explanation: '9 exists in nums and its index is 4.',
    constraints: '1 <= nums.length <= 10^4, nums is sorted in ascending order.',
    companies: ['All Companies'],
    starterCode: {
      javascript: 'function search(nums, target) {\n  // Your solution here\n}',
      python: 'def search(nums, target):\n    # Your solution here\n    pass',
      java: 'class Solution {\n    public int search(int[] nums, int target) {\n        // Your solution here\n    }\n}',
    },
  },
  {
    title: 'Maximum Subarray (Kadane\'s Algorithm)',
    description: 'Given an integer array nums, find the subarray which has the largest sum and return its sum.',
    difficulty: 'Medium',
    category: 'DP',
    tags: ['Dynamic Programming', 'Array', 'Divide and Conquer'],
    sampleInput: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
    sampleOutput: '6',
    explanation: 'The subarray [4,-1,2,1] has the largest sum = 6. Use Kadane\'s algorithm.',
    constraints: '1 <= nums.length <= 10^5',
    companies: ['Amazon', 'Microsoft', 'Cognizant'],
    starterCode: {
      javascript: 'function maxSubArray(nums) {\n  // Your solution here\n}',
      python: 'def max_sub_array(nums):\n    # Your solution here\n    pass',
      java: 'class Solution {\n    public int maxSubArray(int[] nums) {\n        // Your solution here\n    }\n}',
    },
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Company.deleteMany({});
    await CodingQuestion.deleteMany({});

    // Insert data
    await Company.insertMany(companies);
    await CodingQuestion.insertMany(codingQuestions);

    console.log(`✅ Seeded ${companies.length} companies`);
    console.log(`✅ Seeded ${codingQuestions.length} coding questions`);
    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seed();

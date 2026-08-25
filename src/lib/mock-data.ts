import { Course, PracticeSet, Tutorial } from '@/types/models';
export const courses:Course[]=[
{id:'c-basic',name:'Basic IELTS',slug:'basic',description:'Build the foundations you need to understand the IELTS test and study with confidence.',targetBand:4,tutorialCount:24,sessionsPerWeek:3,hoursPerSession:1,estimatedHours:24,isActive:true},
{id:'c-4',name:'IELTS Band 4+',slug:'band-4',description:'A structured pathway for students targeting Band 4 or above.',targetBand:4,tutorialCount:28,sessionsPerWeek:3,hoursPerSession:1.5,estimatedHours:42,isActive:true},
{id:'c-5',name:'IELTS Band 5+',slug:'band-5',description:'Develop practical strategies and core language skills for Band 5+.',targetBand:5,tutorialCount:32,sessionsPerWeek:3,hoursPerSession:1.5,estimatedHours:48,isActive:true},
{id:'c-6',name:'IELTS Band 6+',slug:'band-6',description:'A structured IELTS preparation course designed for students targeting Band 6 or above.',targetBand:6,tutorialCount:40,sessionsPerWeek:3,hoursPerSession:2,estimatedHours:80,isActive:true},
{id:'c-7',name:'IELTS Band 7+',slug:'band-7',description:'Advanced preparation focused on accuracy, strategy and high-band performance.',targetBand:7,tutorialCount:44,sessionsPerWeek:4,hoursPerSession:2,estimatedHours:88,isActive:true}
];
export const tutorials:Tutorial[]=[
{id:'t1',moduleId:'m1',title:'Introduction to IELTS',description:'Understand the test structure, timing and scoring.',content:'IELTS has four skills: Listening, Reading, Writing and Speaking. Start by understanding the task types and how your target band is assessed.',skill:'general',durationMinutes:20,sortOrder:1,isPublished:true},
{id:'t2',moduleId:'m1',title:'Understanding the IELTS Test',description:'Learn what happens in each part of the examination.',content:'Review the format of each paper and identify the question types you are most likely to encounter.',skill:'general',durationMinutes:25,sortOrder:2,isPublished:true},
{id:'t3',moduleId:'m1',title:'Reading Strategies',description:'Learn skimming, scanning and keyword strategies.',content:'Use the question first to identify what information matters, then scan the passage for signals and paraphrases.',skill:'reading',durationMinutes:30,sortOrder:3,isPublished:true},
{id:'t4',moduleId:'m1',title:'Listening Strategies',description:'Build a system for predicting and checking answers.',content:'Preview the questions, predict likely answer forms and listen for paraphrases rather than exact wording.',skill:'listening',durationMinutes:30,sortOrder:4,isPublished:true},
{id:'t5',moduleId:'m2',title:'Writing Task 1 Fundamentals',description:'Understand the structure of an effective Task 1 response.',content:'Identify the overview, select key features and organise comparisons clearly.',skill:'writing',durationMinutes:35,sortOrder:5,isPublished:true},
{id:'t6',moduleId:'m2',title:'Speaking Fundamentals',description:'Build confident answers for Part 1 and Part 2.',content:'Answer directly, extend your ideas with reasons or examples and focus on clear, natural delivery.',skill:'speaking',durationMinutes:30,sortOrder:6,isPublished:true}
];
export const practiceSets:PracticeSet[]=[
{id:'p1',title:'Listening: Everyday Conversations',description:'Short multiple-choice listening practice.',skill:'listening',difficulty:'Basic'},
{id:'p2',title:'Reading: Finding Information',description:'Practice locating specific information quickly.',skill:'reading',difficulty:'Basic'},
{id:'p3',title:'Writing Task 2: Opinion Essay',description:'Plan and structure an IELTS opinion essay.',skill:'writing',difficulty:'Intermediate'},
{id:'p4',title:'Speaking Part 2: Describe a Place',description:'Practise a two-minute long-turn response.',skill:'speaking',difficulty:'Intermediate'}
];

export type Skill = 'listening'|'reading'|'writing'|'speaking'|'general';
export type Course = {id:string;name:string;slug:string;description:string;targetBand:number;tutorialCount:number;sessionsPerWeek:number;hoursPerSession:number;estimatedHours:number;isActive:boolean};
export type Tutorial = {id:string;moduleId:string;title:string;description:string;content:string;skill:Skill;durationMinutes:number;sortOrder:number;isPublished:boolean};
export type PracticeSet = {id:string;title:string;description:string;skill:Exclude<Skill,'general'>;difficulty:'Basic'|'Intermediate'|'Advanced';courseId?:string};

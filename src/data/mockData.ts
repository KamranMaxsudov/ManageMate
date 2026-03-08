export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type TaskStatus = 'To Do' | 'In Progress' | 'Need Review' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignees: User[];
  dueDate: string;
  progress: number;
  tags: string[];
  subtasks: { total: number; completed: number };
  commentsCount: number;
  attachmentsCount: number;
  projectId: string;
};

export type Project = {
  id: string;
  name: string;
  color: string;
  progress: number;
};

export const USERS: User[] = [
  { id: 'u1', name: 'Devin', avatarUrl: 'https://i.pravatar.cc/150?u=u1' },
  { id: 'u2', name: 'Alison Hoper', avatarUrl: 'https://i.pravatar.cc/150?u=u2' },
  { id: 'u3', name: 'Karen Smith', avatarUrl: 'https://i.pravatar.cc/150?u=u3' },
  { id: 'u4', name: 'Steve Mcconell', avatarUrl: 'https://i.pravatar.cc/150?u=u4' },
  { id: 'u5', name: 'Sarah Green', avatarUrl: 'https://i.pravatar.cc/150?u=u5' },
];

export const PROJECTS: Project[] = [
  { id: 'p1', name: 'Piper Enterprise', color: 'bg-blue-500', progress: 13 },
  { id: 'p2', name: 'Web platform', color: 'bg-teal-400', progress: 45 },
  { id: 'p3', name: 'Mobile Loop', color: 'bg-indigo-500', progress: 80 },
  { id: 'p4', name: 'Wiro Mobile App', color: 'bg-purple-500', progress: 20 },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Wireframing',
    description: 'Create low-fidelity designs that outline the basic structure and layout of the product or service...',
    status: 'To Do',
    priority: 'Medium',
    assignees: [USERS[2], USERS[3], USERS[4]],
    dueDate: '2025-03-10',
    progress: 0,
    tags: ['UX stages'],
    subtasks: { total: 8, completed: 0 },
    commentsCount: 2,
    attachmentsCount: 0,
    projectId: 'p1',
  },
  {
    id: 't2',
    title: 'First design concept',
    description: 'Create a concept based on the research and insights gathered during the discovery phase of the project...',
    status: 'To Do',
    priority: 'High',
    assignees: [USERS[1], USERS[2]],
    dueDate: '2025-03-12',
    progress: 0,
    tags: ['Design'],
    subtasks: { total: 4, completed: 0 },
    commentsCount: 0,
    attachmentsCount: 0,
    projectId: 'p1',
  },
  {
    id: 't3',
    title: 'Design library',
    description: 'Create a collection of reusable design elements, such as buttons, forms, and navigation menus.',
    status: 'To Do',
    priority: 'Low',
    assignees: [USERS[0]],
    dueDate: '2025-03-15',
    progress: 0,
    tags: ['Design'],
    subtasks: { total: 0, completed: 0 },
    commentsCount: 0,
    attachmentsCount: 0,
    projectId: 'p1',
  },
  {
    id: 't4',
    title: 'Customer Journey Mapping',
    description: 'Identify the key touchpoints and pain points in the customer journey, and to develop strategies to improve the overall customer...',
    status: 'In Progress',
    priority: 'High',
    assignees: [USERS[0], USERS[1], USERS[2], USERS[3]],
    dueDate: '2025-03-08',
    progress: 30,
    tags: ['UX stages'],
    subtasks: { total: 10, completed: 3 },
    commentsCount: 11,
    attachmentsCount: 7,
    projectId: 'p1',
  },
  {
    id: 't5',
    title: 'Persona development',
    description: 'Create user personas based on the research data to represent different user groups and their characteristics, goals, and behaviors...',
    status: 'In Progress',
    priority: 'Medium',
    assignees: [USERS[2], USERS[4]],
    dueDate: '2025-03-09',
    progress: 50,
    tags: ['UX stage'],
    subtasks: { total: 2, completed: 1 },
    commentsCount: 6,
    attachmentsCount: 3,
    projectId: 'p1',
  },
  {
    id: 't6',
    title: 'Competitor research',
    description: 'Research competitors and identify weakness and strengths each of them. Comparing their product features, quality...',
    status: 'Need Review',
    priority: 'Medium',
    assignees: [USERS[1], USERS[3], USERS[4]],
    dueDate: '2025-03-05',
    progress: 100,
    tags: ['UX stages'],
    subtasks: { total: 7, completed: 7 },
    commentsCount: 9,
    attachmentsCount: 5,
    projectId: 'p1',
  },
  {
    id: 't7',
    title: 'Branding, visual identity',
    description: 'Create a brand identity system that includes a logo, typography, color palette, and brand guidelines...',
    status: 'Done',
    priority: 'High',
    assignees: [USERS[0]],
    dueDate: '2025-03-01',
    progress: 100,
    tags: ['Branding'],
    subtasks: { total: 3, completed: 3 },
    commentsCount: 5,
    attachmentsCount: 8,
    projectId: 'p1',
  },
  {
    id: 't8',
    title: 'Marketing materials',
    description: 'Create a branded materials such as business cards, flyers, brochures, and social media graphics...',
    status: 'Done',
    priority: 'Low',
    assignees: [USERS[2], USERS[3]],
    dueDate: '2025-03-02',
    progress: 100,
    tags: ['Branding'],
    subtasks: { total: 5, completed: 5 },
    commentsCount: 2,
    attachmentsCount: 8,
    projectId: 'p1',
  },
];

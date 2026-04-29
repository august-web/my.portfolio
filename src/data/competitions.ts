export interface Competition {
  id: string;
  eventName: string;
  role: string;
  projectPresented: string;
  outcome: 'Winner' | 'Finalist' | 'Participant' | 'Runner-up';
  date: string;
  keyTakeaway: string;
  organization: string;
  location?: string;
}

export const competitions: Competition[] = [
  {
    id: 'edtech-studentpreneur',
    eventName: 'Studentpreneur Innovation Festival 2026',
    role: 'Team Lead & Winner',
    projectPresented: 'NAS Copilot - AI Emergency Assistant',
    outcome: 'Winner',
    date: '2026',
    keyTakeaway: 'Won EdTech StudentPreneur Award for building AI-powered solution for National Ambulance Service. Team built NAS Copilot to help emergency responders with documentation.',
    organization: 'Studentpreneur Africa Network (SAN)',
    location: 'Ghana',
  },
  {
    id: 'studentpreneur-hackathon',
    eventName: 'Studentpreneur AI Hackathon',
    role: 'Team Lead',
    projectPresented: 'NAS Copilot',
    outcome: 'Participant',
    date: '2026',
    keyTakeaway: 'Built AI assistant for emergency medical services. Despite not pitching due to oversight, valuable learning experience building under pressure.',
    organization: 'Studentpreneur Africa Network',
    location: 'Ghana',
  },
  {
    id: 'harvard-hsil',
    eventName: 'Harvard Health Systems Innovation Hackathon',
    role: 'Participant',
    projectPresented: 'AI Health Solution',
    outcome: 'Participant',
    date: '2025',
    keyTakeaway: 'Part of global hackathon with 500+ teams across 19 hubs. Developed AI solution for healthcare systems.',
    organization: 'Harvard T.H. Chan School of Public Health',
    location: 'Accra, Ghana',
  },
  {
    id: 'airtad',
    eventName: 'AirTAD Competition',
    role: 'Participant',
    projectPresented: 'Tech Innovation',
    outcome: 'Participant',
    date: '2025',
    keyTakeaway: 'Participated in innovation challenge organized by Yamoransa Model Lab.',
    organization: 'Yamoransa Model Lab 8',
    location: 'Ghana',
  },
  {
    id: 'acity-tech-expo',
    eventName: 'ACity Tech Expo',
    role: 'Participant',
    projectPresented: 'Robotics Project',
    outcome: 'Participant',
    date: '2025',
    keyTakeaway: 'Showcased robotics project at ACity Robotics Club expo.',
    organization: 'ACity Robotics Club',
    location: 'Ghana',
  },
  {
    id: 'ghana-robotics',
    eventName: 'Ghana Robotics Competition',
    role: 'Competitor',
    projectPresented: 'Autonomous Robot',
    outcome: 'Participant',
    date: '2025',
    keyTakeaway: 'Represented Accra Academy in national robotics competition.',
    organization: 'Firefly IO',
    location: 'Ghana',
  },
  {
    id: 'green-tales',
    eventName: 'Green Tales Competition',
    role: 'Participant',
    projectPresented: 'Sustainability Tech',
    outcome: 'Participant',
    date: '2025',
    keyTakeaway: 'Participated in tech for social impact challenge.',
    organization: 'Green Tales',
    location: 'Ghana',
  },
  {
    id: 'pycon-africa',
    eventName: 'PyCon Africa',
    role: 'Attendee',
    projectPresented: 'N/A',
    outcome: 'Participant',
    date: '2025',
    keyTakeaway: 'Attended Python conference, networked with developers across Africa.',
    organization: 'PyCon Africa',
    location: 'Ghana',
  },
  {
    id: 'world-engineering-day',
    eventName: 'World Engineering Day',
    role: 'Attendee',
    projectPresented: 'N/A',
    outcome: 'Participant',
    date: '2025',
    keyTakeaway: 'Explored engineering careers and innovations at Ghana Telecom.',
    organization: 'Ghana Telecom University',
    location: 'Ghana',
  },
];
// src/api/mockApi.ts
// src/api/mockApi.ts
import type { Class } from '../types';

// 生成模拟课程数据
export const generateMockClasses = (): Class[] => {
  const classes: Class[] = [];
  const today = new Date();
  
  // 历史课程（过去30天）
  for (let i = 1; i <= 5; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i * 7);
    
    classes.push({
      id: `past-${i}`,
      date: date.toISOString().split('T')[0],
      startTime: `14:00`,
      endTime: `15:30`,
      student: {
        id: `student-${i}`,
        name: `Student ${i}`,
        avatar: `https://ui-avatars.com/api/?name=Student+${i}&background=random`
      },
      subject: 'Mathematics',
      course: 'Algebra II',
      type: Math.random() > 0.5 ? 'online' : 'in-person',
      status: 'completed',
      duration: 90
    });
  }

  // 今日课程
  classes.push({
    id: 'today-1',
    date: today.toISOString().split('T')[0],
    startTime: '10:00',
    endTime: '11:30',
    student: {
      id: 'student-today-1',
      name: 'Emily Johnson',
      avatar: 'https://ui-avatars.com/api/?name=Emily+Johnson&background=4f46e5'
    },
    subject: 'Physics',
    course: 'Mechanics',
    type: 'online',
    status: 'today',
    duration: 90
  });

  // 即将到来的课程（未来7天）
  for (let i = 1; i <= 5; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    
    classes.push({
      id: `upcoming-${i}`,
      date: date.toISOString().split('T')[0],
      startTime: `${9 + i}:00`,
      endTime: `${10 + i}:30`,
      student: {
        id: `student-upcoming-${i}`,
        name: `Upcoming Student ${i}`,
        avatar: `https://ui-avatars.com/api/?name=Upcoming+${i}&background=059669`
      },
      subject: i % 2 === 0 ? 'Chemistry' : 'Biology',
      course: i % 2 === 0 ? 'Organic Chemistry' : 'Cell Biology',
      type: Math.random() > 0.5 ? 'online' : 'in-person',
      status: 'upcoming',
      duration: 90
    });
  }

  // 可用课程
  for (let i = 1; i <= 3; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + 3 + i);
    
    classes.push({
      id: `available-${i}`,
      date: date.toISOString().split('T')[0],
      startTime: `${13 + i}:00`,
      endTime: `${14 + i}:30`,
      student: {
        id: `student-available-${i}`,
        name: `Available Student ${i}`,
        avatar: `https://ui-avatars.com/api/?name=Available+${i}&background=f59e0b`
      },
      subject: ['Computer Science', 'Mathematics', 'Statistics'][i % 3],
      course: ['Data Structures', 'Calculus', 'Probability'][i % 3],
      type: 'online',
      status: 'available',
      duration: 90
    });
  }

  return classes;
};

// 模拟API调用
export const fetchClasses = async (): Promise<Class[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateMockClasses());
    }, 500);
  });
};

export const acceptClass = async (classId: string): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Accepted class ${classId}`);
      resolve(true);
    }, 300);
  });
};
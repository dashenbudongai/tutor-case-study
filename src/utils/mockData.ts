import type { Class } from '../types';
import { addDays, format, subDays } from 'date-fns';

export const generateMockClasses = (): Class[] => {
  const today = new Date();
  const classes: Class[] = [];

  // 历史课程（过去7天）
  for (let i = 1; i <= 8; i++) {
    const date = subDays(today, i);
    classes.push({
      id: `past-${i}`,
      date: format(date, 'yyyy-MM-dd'),
      time: `${9 + i}:00 - ${10 + i}:00`,
      student: `学生${i}`,
      subject: `数学${i > 4 ? '进阶' : '基础'}`,
      type: '历史课程',
      status: 'completed',
      duration: '60分钟',
    });
  }

  // 今日课程
  for (let i = 1; i <= 4; i++) {
    classes.push({
      id: `today-${i}`,
      date: format(today, 'yyyy-MM-dd'),
      time: `${14 + i}:00 - ${15 + i}:00`,
      student: `学生${i + 8}`,
      subject: i % 2 === 0 ? '英语' : '物理',
      type: '今日课程',
      status: 'today',
      duration: '60分钟',
      joinLink: `https://meet.example.com/today-${i}`,
    });
  }

  // 即将到来的课程（未来3天）
  for (let i = 1; i <= 6; i++) {
    const date = addDays(today, i);
    classes.push({
      id: `upcoming-${i}`,
      date: format(date, 'yyyy-MM-dd'),
      time: `${10 + i}:00 - ${11 + i}:00`,
      student: `学生${i + 12}`,
      subject: i % 2 === 0 ? '化学' : '生物',
      type: '即将到来',
      status: 'upcoming',
      duration: '60分钟',
    });
  }

  // 可用课程
  for (let i = 1; i <= 5; i++) {
    const date = addDays(today, i + 3);
    classes.push({
      id: `available-${i}`,
      date: format(date, 'yyyy-MM-dd'),
      time: `${13 + i}:00 - ${14 + i}:00`,
      student: `等待分配${i}`,
      subject: '综合课程',
      type: '可用课程',
      status: 'available',
      duration: '60分钟',
    });
  }

  return classes;
};
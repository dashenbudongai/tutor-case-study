import { Course } from '../types';

const mockCourses: Course[] = [
  {
    id: '1',
    title: '高中数学辅导',
    subject: '数学',
    studentName: '李明',
    studentId: 's1',
    tutorId: 't1',
    date: '2024-01-15',
    startTime: '14:00',
    endTime: '15:30',
    duration: 90,
    status: 'completed',
    type: 'online',
    description: '二次函数与三角函数综合复习',
    price: 200,
    meetingLink: 'https://zoom.us/j/123456'
  },
  {
    id: '2',
    title: '英语口语训练',
    subject: '英语',
    studentName: '王芳',
    studentId: 's2',
    tutorId: 't1',
    date: '2024-01-16',
    startTime: '10:00',
    endTime: '11:00',
    duration: 60,
    status: 'available',
    type: 'in-person',
    description: '日常对话与发音纠正',
    price: 150,
    location: '学校图书馆'
  },
  {
    id: '3',
    title: '物理力学专题',
    subject: '物理',
    studentName: '赵强',
    studentId: 's3',
    tutorId: 't1',
    date: '2024-01-17',
    startTime: '15:00',
    endTime: '16:30',
    duration: 90,
    status: 'upcoming',
    type: 'online',
    description: '牛顿定律应用',
    price: 200
  },
  {
    id: '4',
    title: '化学实验指导',
    subject: '化学',
    studentName: '刘婷',
    studentId: 's4',
    tutorId: 't1',
    date: '2024-01-18',
    startTime: '09:00',
    endTime: '10:00',
    duration: 60,
    status: 'today',
    type: 'in-person',
    description: '有机化学实验准备',
    price: 180,
    location: '化学实验室'
  },
  {
    id: '5',
    title: '生物遗传学',
    subject: '生物',
    studentName: '陈浩',
    studentId: 's5',
    tutorId: 't1',
    date: '2024-01-19',
    startTime: '13:00',
    endTime: '14:30',
    duration: 90,
    status: 'available',
    type: 'online',
    description: '孟德尔遗传定律',
    price: 200
  }
];

export const courseService = {
  async getCourses(): Promise<Course[]> {
    // 模拟 API 调用延迟
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...mockCourses];
  },

  async acceptCourse(courseId: string): Promise<Course> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const course = mockCourses.find(c => c.id === courseId);
    if (!course) {
      throw new Error('Course not found');
    }
    
    const updatedCourse = {
      ...course,
      status: 'upcoming' as const
    };
    
    // 在实际应用中，这里会调用 API
    return updatedCourse;
  },

  async getCoursesByDateRange(startDate: Date, endDate: Date): Promise<Course[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockCourses.filter(course => {
      const courseDate = new Date(course.date);
      return courseDate >= startDate && courseDate <= endDate;
    });
  }
};
import type { User, Course, Classroom, Schedule, Enrollment, Payment, Rating } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    name: 'Nguyễn Admin',
    email: 'admin@edu.vn',
    password: '123456',
    role: 'admin',
    phone: '0901234567',
    avatar: 'https://tse2.mm.bing.net/th/id/OIP.gjdsmMd2nt_PFwUg2d-uNgHaEn?r=0&cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3',
    createdAt: '2024-01-01',
  },
  {
    id: 'u2',
    name: 'Trần Văn Hùng',
    email: 'teacher1@edu.vn',
    password: '123456',
    role: 'teacher',
    phone: '0912345678',
    avatar: 'https://tse2.mm.bing.net/th/id/OIP.gjdsmMd2nt_PFwUg2d-uNgHaEn?r=0&cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3',
    createdAt: '2024-01-05',
  },
  {
    id: 'u3',
    name: 'Lê Thị Mai',
    email: 'teacher2@edu.vn',
    password: '123456',
    role: 'teacher',
    phone: '0923456789',
    avatar: 'https://tse2.mm.bing.net/th/id/OIP.gjdsmMd2nt_PFwUg2d-uNgHaEn?r=0&cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3',
    createdAt: '2024-01-10',
  },
];

export const INITIAL_COURSES: Course[] = [];

export const INITIAL_CLASSROOMS: Classroom[] = [];

export const INITIAL_SCHEDULES: Schedule[] = [];

export const INITIAL_ENROLLMENTS: Enrollment[] = [];

export const INITIAL_PAYMENTS: Payment[] = [];

export const INITIAL_RATINGS: Rating[] = [];


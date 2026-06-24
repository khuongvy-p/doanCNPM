import React, { createContext, useContext, useReducer } from 'react';
import type { Course, Classroom, Schedule, Enrollment, Payment, Rating } from '../types';
import {
  INITIAL_COURSES,
  INITIAL_CLASSROOMS,
  INITIAL_SCHEDULES,
  INITIAL_ENROLLMENTS,
  INITIAL_PAYMENTS,
  INITIAL_RATINGS,
} from '../data/mockData';

// --- State shape ---
interface DataState {
  courses: Course[];
  classrooms: Classroom[];
  schedules: Schedule[];
  enrollments: Enrollment[];
  payments: Payment[];
  ratings: Rating[];
}

// --- Action union — mỗi action type tương ứng một phép thay đổi state ---
// Dùng discriminated union giúp TypeScript tự suy diễn kiểu payload theo type
type DataAction =
  | { type: 'ADD_COURSE'; payload: Course }
  | { type: 'UPDATE_COURSE'; payload: Course }
  | { type: 'DELETE_COURSE'; payload: string }
  | { type: 'ADD_CLASSROOM'; payload: Classroom }
  | { type: 'UPDATE_CLASSROOM'; payload: Classroom }
  | { type: 'DELETE_CLASSROOM'; payload: string }
  | { type: 'ADD_SCHEDULE'; payload: Schedule }
  | { type: 'UPDATE_SCHEDULE'; payload: Schedule }
  | { type: 'DELETE_SCHEDULE'; payload: string }
  | { type: 'ADD_ENROLLMENT'; payload: Enrollment }
  | { type: 'UPDATE_ENROLLMENT'; payload: Enrollment }
  | { type: 'DELETE_ENROLLMENT'; payload: string }
  | { type: 'ADD_PAYMENT'; payload: Payment }
  | { type: 'UPDATE_PAYMENT'; payload: Payment }
  | { type: 'ADD_RATING'; payload: Rating };

function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    // --- Courses ---
    case 'ADD_COURSE':
      return { ...state, courses: [...state.courses, action.payload] };
    case 'UPDATE_COURSE':
      return { ...state, courses: state.courses.map(c => c.id === action.payload.id ? action.payload : c) };
    case 'DELETE_COURSE':
      return { ...state, courses: state.courses.filter(c => c.id !== action.payload) };

    // --- Classrooms ---
    case 'ADD_CLASSROOM':
      return { ...state, classrooms: [...state.classrooms, action.payload] };
    case 'UPDATE_CLASSROOM':
      return { ...state, classrooms: state.classrooms.map(r => r.id === action.payload.id ? action.payload : r) };
    case 'DELETE_CLASSROOM':
      return { ...state, classrooms: state.classrooms.filter(r => r.id !== action.payload) };

    // --- Schedules ---
    case 'ADD_SCHEDULE':
      return { ...state, schedules: [...state.schedules, action.payload] };
    case 'UPDATE_SCHEDULE':
      return { ...state, schedules: state.schedules.map(s => s.id === action.payload.id ? action.payload : s) };
    case 'DELETE_SCHEDULE':
      return { ...state, schedules: state.schedules.filter(s => s.id !== action.payload) };

    // --- Enrollments ---
    case 'ADD_ENROLLMENT':
      return { ...state, enrollments: [...state.enrollments, action.payload] };
    case 'UPDATE_ENROLLMENT':
      return { ...state, enrollments: state.enrollments.map(e => e.id === action.payload.id ? action.payload : e) };
    case 'DELETE_ENROLLMENT':
      return { ...state, enrollments: state.enrollments.filter(e => e.id !== action.payload) };

    // --- Payments ---
    case 'ADD_PAYMENT':
      return { ...state, payments: [...state.payments, action.payload] };
    case 'UPDATE_PAYMENT':
      return { ...state, payments: state.payments.map(p => p.id === action.payload.id ? action.payload : p) };

    // --- Ratings ---
    case 'ADD_RATING':
      return { ...state, ratings: [...state.ratings, action.payload] };

    default:
      return state;
  }
}

interface DataContextValue extends DataState {
  dispatch: React.Dispatch<DataAction>;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(dataReducer, {
    courses: INITIAL_COURSES,
    classrooms: INITIAL_CLASSROOMS,
    schedules: INITIAL_SCHEDULES,
    enrollments: INITIAL_ENROLLMENTS,
    payments: INITIAL_PAYMENTS,
    ratings: INITIAL_RATINGS,
  });

  return (
    <DataContext.Provider value={{ ...state, dispatch }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}

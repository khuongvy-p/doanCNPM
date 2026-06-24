# 🎓 Hệ thống Quản lý Khóa học & Lớp học (Course & Classroom Management System)

Dự án này là một ứng dụng web Single Page Application (SPA) xây dựng trên nền tảng **React**, **TypeScript**, **Vite** và **Tailwind CSS**. Dự án được thiết kế để quản lý các khóa học, lớp học, lịch giảng dạy, đăng ký học tập và thanh toán học phí với 3 vai trò chính: **Quản trị viên (Admin)**, **Giảng viên (Teacher)** và **Học viên (Student)**.

Hiện tại, toàn bộ dữ liệu của hệ thống được quản lý thông qua Client-side State (React Contexts) kết hợp với Mock Data. Tài liệu này sẽ hướng dẫn bạn chi tiết từ cách chạy dự án cho đến cách sửa đổi mã nguồn để kết nối với một Backend thực tế.

---

## 🚀 Hướng dẫn Cài đặt & Chạy dự án (How to Run)

### 📋 Yêu cầu hệ thống (Prerequisites)
Đảm bảo máy tính của bạn đã cài đặt:
- **Node.js** (Khuyến nghị phiên bản LTS mới nhất, từ v18 trở lên)
- **NPM** hoặc **Yarn**

### 🛠️ Các bước cài đặt chi tiết

1. **Tải mã nguồn và mở thư mục dự án:**
   Mở terminal hoặc cửa sổ Command Prompt tại thư mục dự án `web-CNPM-main`.

2. **Cài đặt các gói phụ thuộc (Dependencies):**
   Chạy lệnh sau để cài đặt toàn bộ thư viện cần thiết đã định nghĩa trong `package.json`:
   ```bash
   npm install
   ```

3. **Chạy dự án ở môi trường phát triển (Development Mode):**
   Chạy lệnh sau để khởi động Local Server:
   ```bash
   npm run dev
   ```
   Lệnh này được cấu hình với flag `--open`, trình duyệt mặc định của bạn sẽ tự động mở trang web tại địa chỉ: `http://localhost:5173`.

4. **Xây dựng bản Product đóng gói (Build):**
   Khi muốn xuất bản sản phẩm chạy chính thức, hãy build dự án sang các tệp HTML/JS tối ưu:
   ```bash
   npm run build
   ```
   Các tệp tin sau build sẽ nằm trong thư mục `/dist`. Bạn có thể chạy thử bản build này bằng lệnh:
   ```bash
   npm run preview
   ```

---

## 🔑 Tài khoản Đăng nhập Demo (Demo Accounts)

Hệ thống đã chuẩn bị sẵn một số tài khoản demo trong tệp [mockData.ts](file:///e:/clone%20web%20CNPM/web-CNPM-main/src/data/mockData.ts) để bạn dễ dàng đăng nhập và kiểm tra giao diện của từng vai trò:

| Phân quyền (Role) | 📧 Email Đăng nhập | 🔑 Mật khẩu | 👤 Tên hiển thị | Tính năng chính |
| :--- | :--- | :--- | :--- | :--- |
| **Quản trị viên (Admin)** | `admin@edu.vn` | `123456` | Nguyễn Admin | Quản lý người dùng (Học sinh/Giáo viên), khóa học, lớp học, lịch học và hóa đơn. |
| **Giảng viên (Teacher)** | `teacher1@edu.vn` | `123456` | Trần Văn Hùng | Xem lịch dạy, danh sách học sinh tham gia lớp của mình, quản lý khóa học được phân công. |
| **Giảng viên (Teacher)** | `teacher2@edu.vn` | `123456` | Lê Thị Mai | Xem lịch dạy, danh sách học sinh, quản lý khóa học. |
| **Học viên (Student)** | *(Đăng ký mới)* | *(Tự chọn)* | *(Tự chọn)* | Đăng ký trực tiếp tại trang Register. Hệ thống mặc định cấp quyền học viên. Học viên có thể xem lịch học cá nhân, đăng ký khóa học mới, đánh giá khóa học và xem hóa đơn. |

---

## 📂 Cấu trúc Thư mục Quan trọng

Hiểu rõ cấu trúc thư mục giúp bạn dễ dàng tích hợp Backend sau này:
```text
web-CNPM-main/
├── src/
│   ├── components/       # Các component dùng chung (Layout, Sidebar, Modal, v.v.)
│   ├── contexts/         # Nơi quản lý State toàn cục (AuthContext, DataContext) 👈 QUAN TRỌNG NHẤT KHI LÊN BACKEND
│   ├── data/             # Mock data ban đầu (mockData.ts)
│   ├── pages/            # Các trang giao diện phân chia theo vai trò (admin, teacher, student, shared)
│   ├── types/            # Khai báo kiểu TypeScript (index.ts định nghĩa Model cấu trúc dữ liệu)
│   ├── App.tsx           # Cấu hình Routing chính và bọc các Context Provider
│   ├── index.css         # CSS gốc kết hợp Tailwind CSS
│   └── main.tsx          # Điểm khởi chạy của ứng dụng React
```

---

## 🔄 Hướng dẫn Chỉnh sửa Data khi Đưa Backend vào

Khi tích hợp một dự án Backend thực tế (Ví dụ: Node.js/Express, Java Spring Boot, ASP.NET, hoặc Supabase), bạn cần chuyển cơ chế lưu trữ dữ liệu từ **Local React State (Context)** sang **API Server**. 

Dưới đây là cẩm nang từng bước để thực hiện quá trình này:

### Bước 1: Khởi tạo Axios hoặc Fetch Client
Cài đặt `axios` để thực hiện các yêu cầu HTTP dễ dàng hơn:
```bash
npm install axios
```
Tạo một tệp cấu hình API tại `src/services/api.ts` để cấu hình đường dẫn gốc (Base URL) và tự động đính kèm Token xác thực:
```typescript
// src/services/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Tự động thêm Token JWT vào tiêu đề Authorization của mỗi request nếu có
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```
*Tạo thêm một file `.env.local` ở thư mục gốc dự án và khai báo:*
```env
VITE_API_URL=http://localhost:5000/api
```

---

### Bước 2: Chuyển đổi Cơ chế Xác thực (AuthContext)

Hiện tại, [AuthContext.tsx](file:///e:/clone%20web%20CNPM/web-CNPM-main/src/contexts/AuthContext.tsx) lưu trữ danh sách tài khoản trong một mảng Local State. Khi đưa Backend vào, bạn cần sửa đổi như sau:

#### 🔴 Trước khi sửa (Mock Context):
```typescript
const [users, setUsers] = useState<User[]>(INITIAL_USERS);
const [currentUser, setCurrentUser] = useState<User | null>(null);

const login = useCallback((email: string, password: string): boolean => {
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    setCurrentUser(user);
    return true;
  }
  return false;
}, [users]);
```

#### 🟢 Sau khi sửa (Kết nối API Backend):
Thay đổi các hàm đăng nhập, đăng ký thành không đồng bộ (`async/await`) để gửi request đến Backend, nhận JWT Token và lưu vào `localStorage`:

```typescript
// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { User, UserRole } from '../types';
import api from '../services/api';

interface AuthContextValue {
  currentUser: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, password: string, phone?: string) => Promise<boolean>;
  updateProfile: (id: string, data: Partial<User>) => Promise<void>;
  isRole: (...roles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // 1. Tự động kiểm tra Token và lấy thông tin Profile khi F5 tải lại trang
  useEffect(() => {
    async function loadCurrentUser() {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await api.get('/auth/me'); // Endpoint lấy thông tin tài khoản hiện tại
          setCurrentUser(response.data.user);
        } catch (error) {
          console.error("Không thể khôi phục phiên đăng nhập", error);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    }
    loadCurrentUser();
  }, []);

  // 2. Hàm đăng nhập gọi API Backend
  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      setCurrentUser(user);
      return true;
    } catch (error) {
      console.error("Đăng nhập thất bại:", error);
      return false;
    }
  }, []);

  // 3. Đăng xuất
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setCurrentUser(null);
  }, []);

  // 4. Đăng ký tài khoản mới qua API
  const register = useCallback(async (name: string, email: string, password: string, phone?: string): Promise<boolean> => {
    try {
      const response = await api.post('/auth/register', { name, email, password, phone });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      setCurrentUser(user);
      return true;
    } catch (error) {
      console.error("Đăng ký thất bại:", error);
      return false;
    }
  }, []);

  // 5. Cập nhật thông tin cá nhân
  const updateProfile = useCallback(async (id: string, data: Partial<User>) => {
    try {
      const response = await api.put(`/users/${id}`, data);
      setCurrentUser(response.data.user);
    } catch (error) {
      console.error("Cập nhật thông tin thất bại:", error);
      throw error;
    }
  }, []);

  const isRole = useCallback((...roles: UserRole[]) => {
    return !!currentUser && roles.includes(currentUser.role);
  }, [currentUser]);

  return (
    <AuthContext.Provider value={{ currentUser, loading, login, logout, register, updateProfile, isRole }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
```

---

### Bước 3: Thay đổi Quản lý Dữ liệu Nghiệp vụ (DataContext)

Tệp [DataContext.tsx](file:///e:/clone%20web%20CNPM/web-CNPM-main/src/contexts/DataContext.tsx) hiện đang sử dụng `useReducer` để thêm/sửa/xóa trực tiếp các đối tượng trên RAM. Bạn cần chuyển đổi nó để gọi API bất kỳ khi nào người dùng tương tác:

#### 🟢 Cải tiến cấu trúc gọi API:
Thay vì dispatch trực tiếp, các hoạt động cần giao tiếp với server trước, sau đó mới cập nhật state trong React Client.

```typescript
// src/contexts/DataContext.tsx
import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { Course, Classroom, Schedule, Enrollment, Payment, Rating } from '../types';
import api from '../services/api';

interface DataState {
  courses: Course[];
  classrooms: Classroom[];
  schedules: Schedule[];
  enrollments: Enrollment[];
  payments: Payment[];
  ratings: Rating[];
}

type DataAction =
  | { type: 'SET_COURSES'; payload: Course[] }
  | { type: 'ADD_COURSE'; payload: Course }
  | { type: 'UPDATE_COURSE'; payload: Course }
  | { type: 'DELETE_COURSE'; payload: string }
  // Thêm các SET_CLASSROOMS, SET_SCHEDULES,... tương ứng để lấy dữ liệu từ DB
  | { type: 'SET_CLASSROOMS'; payload: Classroom[] }
  | { type: 'ADD_CLASSROOM'; payload: Classroom }
  | { type: 'UPDATE_CLASSROOM'; payload: Classroom }
  | { type: 'DELETE_CLASSROOM'; payload: string };

function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'SET_COURSES':
      return { ...state, courses: action.payload };
    case 'ADD_COURSE':
      return { ...state, courses: [...state.courses, action.payload] };
    case 'UPDATE_COURSE':
      return { ...state, courses: state.courses.map(c => c.id === action.payload.id ? action.payload : c) };
    case 'DELETE_COURSE':
      return { ...state, courses: state.courses.filter(c => c.id !== action.payload) };
    
    case 'SET_CLASSROOMS':
      return { ...state, classrooms: action.payload };
    case 'ADD_CLASSROOM':
      return { ...state, classrooms: [...state.classrooms, action.payload] };
    case 'UPDATE_CLASSROOM':
      return { ...state, classrooms: state.classrooms.map(r => r.id === action.payload.id ? action.payload : r) };
    case 'DELETE_CLASSROOM':
      return { ...state, classrooms: state.classrooms.filter(r => r.id !== action.payload) };
    
    // ... các hành động khác tương tự
    default:
      return state;
  }
}

interface DataContextValue extends DataState {
  fetchCourses: () => Promise<void>;
  addCourse: (courseData: Omit<Course, 'id' | 'createdAt'>) => Promise<void>;
  updateCourse: (id: string, courseData: Partial<Course>) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;
  fetchClassrooms: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(dataReducer, {
    courses: [],
    classrooms: [],
    schedules: [],
    enrollments: [],
    payments: [],
    ratings: [],
  });

  // Tải danh sách khóa học từ DB
  const fetchCourses = useCallback(async () => {
    try {
      const response = await api.get('/courses');
      dispatch({ type: 'SET_COURSES', payload: response.data });
    } catch (error) {
      console.error("Lỗi lấy danh sách khóa học:", error);
    }
  }, []);

  // Thêm khóa học mới vào DB
  const addCourse = useCallback(async (courseData: Omit<Course, 'id' | 'createdAt'>) => {
    try {
      const response = await api.post('/courses', courseData);
      dispatch({ type: 'ADD_COURSE', payload: response.data.course });
    } catch (error) {
      console.error("Lỗi thêm khóa học:", error);
      throw error;
    }
  }, []);

  // Cập nhật khóa học
  const updateCourse = useCallback(async (id: string, courseData: Partial<Course>) => {
    try {
      const response = await api.put(`/courses/${id}`, courseData);
      dispatch({ type: 'UPDATE_COURSE', payload: response.data.course });
    } catch (error) {
      console.error("Lỗi cập nhật khóa học:", error);
      throw error;
    }
  }, []);

  // Xóa khóa học
  const deleteCourse = useCallback(async (id: string) => {
    try {
      await api.delete(`/courses/${id}`);
      dispatch({ type: 'DELETE_COURSE', payload: id });
    } catch (error) {
      console.error("Lỗi xóa khóa học:", error);
      throw error;
    }
  }, []);

  const fetchClassrooms = useCallback(async () => {
    try {
      const response = await api.get('/classrooms');
      dispatch({ type: 'SET_CLASSROOMS', payload: response.data });
    } catch (error) {
      console.error("Lỗi tải lớp học:", error);
    }
  }, []);

  // Tự động tải dữ liệu ban đầu khi ứng dụng khởi chạy
  useEffect(() => {
    fetchCourses();
    fetchClassrooms();
  }, [fetchCourses, fetchClassrooms]);

  return (
    <DataContext.Provider value={{ ...state, fetchCourses, addCourse, updateCourse, deleteCourse, fetchClassrooms }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
```

---

### Bước 4: Sắp xếp sơ đồ CSDL tại Backend tương ứng với TypeScript Interfaces
Để đồng bộ tốt nhất với Front-end, CSDL (SQL hoặc NoSQL) nên được thiết kế dựa trên các schema được mô tả trong [index.ts](file:///e:/clone%20web%20CNPM/web-CNPM-main/src/types/index.ts):

1. **Bảng `users`**:
   - `id` (Primary Key, VARCHAR/UUID)
   - `name` (VARCHAR)
   - `email` (VARCHAR, Unique)
   - `password` (VARCHAR, mã hóa Hash như bcrypt)
   - `role` (VARCHAR: 'admin', 'teacher', 'student')
   - `phone` (VARCHAR, Optional)
   - `avatar` (VARCHAR, Optional)

2. **Bảng `courses`**:
   - `id` (PK)
   - `name` (VARCHAR)
   - `description` (TEXT)
   - `teacher_id` (Foreign Key -> `users.id`)
   - `price` (DECIMAL/INT)
   - `duration` (INT)
   - `level` (VARCHAR: 'beginner', 'intermediate', 'advanced')
   - `category` (VARCHAR)
   - `max_students` (INT)
   - `image` (VARCHAR)
   - `status` (VARCHAR: 'active', 'inactive')

3. **Bảng `classrooms`**:
   - `id` (PK)
   - `name` (VARCHAR)
   - `capacity` (INT)
   - `location` (VARCHAR)
   - `equipment` (TEXT)
   - `status` (VARCHAR: 'available', 'occupied', 'maintenance')

4. **Bảng `schedules`**:
   - `id` (PK)
   - `course_id` (FK -> `courses.id`)
   - `classroom_id` (FK -> `classrooms.id`)
   - `teacher_id` (FK -> `users.id`)
   - `day_of_week` (INT: 0-6)
   - `start_time` (TIME, ví dụ "08:00")
   - `end_time` (TIME)
   - `start_date` (DATE)
   - `end_date` (DATE)
   - `status` (VARCHAR: 'active', 'cancelled')

5. **Bảng `enrollments`**:
   - `id` (PK)
   - `student_id` (FK -> `users.id`)
   - `course_id` (FK -> `courses.id`)
   - `enrolled_at` (DATETIME)
   - `status` (VARCHAR: 'active', 'cancelled', 'completed')

6. **Bảng `payments`**:
   - `id` (PK)
   - `student_id` (FK -> `users.id`)
   - `course_id` (FK -> `courses.id`)
   - `enrollment_id` (FK -> `enrollments.id`)
   - `amount` (DECIMAL/INT)
   - `method` (VARCHAR: 'cash', 'transfer', 'card')
   - `status` (VARCHAR: 'pending', 'paid', 'refunded')
   - `paid_at` (DATETIME, Optional)

7. **Bảng `ratings`**:
   - `id` (PK)
   - `student_id` (FK -> `users.id`)
   - `course_id` (FK -> `courses.id`)
   - `stars` (INT)
   - `comment` (TEXT)

---

> [!TIP]
> **Khuyến nghị cho quá trình phát triển tiếp theo:**
> Để tiện cho việc tích hợp Backend nhanh chóng và mạnh mẽ mà không cần tự code Node.js/Database từ đầu, bạn có thể cân nhắc sử dụng dịch vụ BaaS như **Supabase** (thư viện đã được cài đặt sẵn trong `package.json`). Supabase cung cấp sẵn Database PostgreSQL, hệ thống Authentication JWT bảo mật, Realtime Database và Storage để upload ảnh khóa học/avatar người dùng vô cùng tiện lợi.

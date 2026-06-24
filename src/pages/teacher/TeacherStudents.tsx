import { useState } from 'react';
import { Search, GraduationCap } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import Badge from '../../components/Badge';

export default function TeacherStudents() {
  const { currentUser, users } = useAuth();
  const { courses, enrollments } = useData();
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');

  const myCourses = courses.filter(c => c.teacherId === currentUser?.id);

  // Lấy danh sách học sinh từ enrollments — join với users
  // Dùng flatMap để gộp nhiều khóa học vào một danh sách, rồi lọc trùng
  const myStudents = enrollments
    .filter(e => {
      const isMyClass = myCourses.some(c => c.id === e.courseId);
      const matchCourse = !selectedCourse || e.courseId === selectedCourse;
      return isMyClass && e.status === 'active' && matchCourse;
    })
    .map(e => ({
      enrollment: e,
      student: users.find(u => u.id === e.studentId),
      course: courses.find(c => c.id === e.courseId),
    }))
    .filter(item =>
      item.student?.name.toLowerCase().includes(search.toLowerCase()) ||
      item.student?.email.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Học sinh trong lớp</h1>
        <p className="text-gray-500 text-sm mt-1">{myStudents.length} học sinh đang học với bạn</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="p-4 border-b border-gray-100 flex flex-wrap gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm học sinh..." className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 w-56" />
          </div>
          <select value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)} className="py-2 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30">
            <option value="">Tất cả môn học</option>
            {myCourses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-gray-500 uppercase tracking-wide border-b border-gray-100">
                {['Học sinh', 'Email', 'Môn học', 'Ngày đăng ký', 'Trạng thái'].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {myStudents.map(({ enrollment, student, course }) => (
                <tr key={enrollment.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      {student?.avatar ? (
                        <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-sm font-medium">{student?.name[0]}</div>
                      )}
                      <span className="text-sm font-medium text-gray-800">{student?.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-600">{student?.email}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{course?.name}</td>
                  <td className="px-5 py-3 text-sm text-gray-500">{enrollment.enrolledAt}</td>
                  <td className="px-5 py-3">
                    <Badge variant="green">Đang học</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {myStudents.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <GraduationCap size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">Chưa có học sinh nào</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

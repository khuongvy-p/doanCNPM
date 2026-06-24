import { BookOpen, Users, GraduationCap, CreditCard, Building2, TrendingUp } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import StatCard from '../../components/StatCard';
import Badge from '../../components/Badge';

export default function AdminDashboard() {
  const { courses, enrollments, payments, classrooms } = useData();
  const { users } = useAuth();

  const students = users.filter(u => u.role === 'student');
  const teachers = users.filter(u => u.role === 'teacher');
  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0);
  const recentPayments = [...payments].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Tổng quan hệ thống</h1>
        <p className="text-gray-500 text-sm mt-1">Xem nhanh tình trạng hoạt động</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard label="Môn học" value={courses.filter(c => c.status === 'active').length} icon={<BookOpen size={22} />} color="blue" sub="đang mở" />
        <StatCard label="Học sinh" value={students.length} icon={<GraduationCap size={22} />} color="emerald" />
        <StatCard label="Giáo viên" value={teachers.length} icon={<Users size={22} />} color="violet" />
        <StatCard label="Phòng học" value={classrooms.length} icon={<Building2 size={22} />} color="amber" />
        <StatCard label="Đăng ký học" value={enrollments.filter(e => e.status === 'active').length} icon={<TrendingUp size={22} />} color="rose" sub="đang hoạt động" />
        <StatCard
          label="Doanh thu"
          value={`${(totalRevenue / 1_000_000).toFixed(1)}M`}
          icon={<CreditCard size={22} />}
          color="blue"
          sub="đã thanh toán"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent payments */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Thanh toán gần đây</h2>
          <div className="space-y-3">
            {recentPayments.map(p => {
              const student = users.find(u => u.id === p.studentId);
              const course = courses.find(c => c.id === p.courseId);
              return (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{student?.name}</p>
                    <p className="text-xs text-gray-400">{course?.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-700">{p.amount.toLocaleString('vi-VN')}đ</p>
                    <Badge variant={p.status === 'paid' ? 'green' : p.status === 'pending' ? 'yellow' : 'red'}>
                      {p.status === 'paid' ? 'Đã thanh toán' : p.status === 'pending' ? 'Chờ xử lý' : 'Hoàn tiền'}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top courses */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Môn học phổ biến</h2>
          <div className="space-y-3">
            {courses.map(course => {
              const count = enrollments.filter(e => e.courseId === course.id && e.status === 'active').length;
              const pct = Math.round((count / course.maxStudents) * 100);
              return (
                <div key={course.id}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700 truncate mr-2">{course.name}</span>
                    <span className="text-gray-400 flex-shrink-0">{count}/{course.maxStudents}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Search, GraduationCap } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';

export default function AdminStudents() {
  const { users } = useAuth();
  const { enrollments, courses, payments } = useData();
  const [search, setSearch] = useState('');

  const students = users.filter(u => u.role === 'student' &&
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Danh sách học sinh</h1>
        <p className="text-gray-500 text-sm mt-1">{users.filter(u => u.role === 'student').length} học sinh đã đăng ký</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="p-4 border-b border-gray-100">
          <div className="relative w-72">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm học sinh..." className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500/30" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-gray-500 uppercase tracking-wide border-b border-gray-100">
                {['Học sinh', 'Email', 'Số điện thoại', 'Số môn đang học', 'Đã thanh toán', 'Ngày đăng ký'].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map(s => {
                const myEnrollments = enrollments.filter(e => e.studentId === s.id && e.status === 'active');
                const myPayments = payments.filter(p => p.studentId === s.id && p.status === 'paid');
                const totalPaid = myPayments.reduce((sum, p) => sum + p.amount, 0);

                return (
                  <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        {s.avatar ? (
                          <img src={s.avatar} alt={s.name} className="w-9 h-9 rounded-full object-cover" />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-medium text-sm">{s.name[0]}</div>
                        )}
                        <span className="font-medium text-sm text-gray-800">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-600">{s.email}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{s.phone ?? '—'}</td>
                    <td className="px-5 py-3">
                      <div>
                        <span className="text-sm font-medium text-gray-800">{myEnrollments.length} môn</span>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {myEnrollments.slice(0, 2).map(e => courses.find(c => c.id === e.courseId)?.name).join(', ')}
                        </p>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm font-medium text-emerald-600">{totalPaid.toLocaleString('vi-VN')}đ</td>
                    <td className="px-5 py-3 text-sm text-gray-500">{s.createdAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {students.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <GraduationCap size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">Không tìm thấy học sinh</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

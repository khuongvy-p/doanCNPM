import { useState } from 'react';
import { Search, ShoppingCart, BookOpen, Check, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';

const levelMap = {
  beginner: { label: 'Cơ bản', variant: 'green' as const },
  intermediate: { label: 'Trung cấp', variant: 'blue' as const },
  advanced: { label: 'Nâng cao', variant: 'orange' as const },
};

export default function StudentBuyCourses() {
  const { currentUser, users } = useAuth();
  const { courses, enrollments, dispatch } = useData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [confirmCourse, setConfirmCourse] = useState<(typeof courses)[0] | null>(null);

  const activeCourses = courses.filter(c => c.status === 'active');
  const categories = [...new Set(activeCourses.map(c => c.category))];

  const myEnrollments = enrollments.filter(e => e.studentId === currentUser?.id);

  // Kiểm tra học sinh đã đăng ký môn này chưa
  const isEnrolled = (courseId: string) =>
    myEnrollments.some(e => e.courseId === courseId && e.status === 'active');

  const filtered = activeCourses.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = !category || c.category === category;
    return matchSearch && matchCat;
  });

  const handleEnroll = () => {
    if (!confirmCourse || !currentUser) return;
    const enrollmentId = `e${Date.now()}`;
    // Tạo enrollment
    dispatch({
      type: 'ADD_ENROLLMENT',
      payload: {
        id: enrollmentId,
        studentId: currentUser.id,
        courseId: confirmCourse.id,
        enrolledAt: new Date().toISOString().split('T')[0],
        status: 'active',
      },
    });
    // Tạo payment record (chờ thanh toán)
    dispatch({
      type: 'ADD_PAYMENT',
      payload: {
        id: `p${Date.now()}`,
        studentId: currentUser.id,
        courseId: confirmCourse.id,
        enrollmentId,
        amount: confirmCourse.price,
        method: 'transfer',
        status: 'pending',
        createdAt: new Date().toISOString().split('T')[0],
      },
    });
    setConfirmCourse(null);
  };

  const handleUnenroll = (courseId: string) => {
    const enrollment = myEnrollments.find(e => e.courseId === courseId && e.status === 'active');
    if (!enrollment) return;
    dispatch({ type: 'UPDATE_ENROLLMENT', payload: { ...enrollment, status: 'cancelled' } });
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Đăng ký môn học</h1>
        <p className="text-gray-500 text-sm mt-1">Tìm và đăng ký các khóa học phù hợp</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Tìm môn học..."
            className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 w-56"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setCategory('')} className={`px-3 py-1.5 rounded-xl text-sm transition-colors ${!category ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'}`}>
            Tất cả
          </button>
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} className={`px-3 py-1.5 rounded-xl text-sm transition-colors ${category === cat ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(c => {
          const teacher = users.find(u => u.id === c.teacherId);
          const enrolled = isEnrolled(c.id);
          const count = enrollments.filter(e => e.courseId === c.id && e.status === 'active').length;
          const full = count >= c.maxStudents;

          return (
            <div key={c.id} className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-shadow hover:shadow-md ${enrolled ? 'border-blue-200' : 'border-gray-100'}`}>
              <div className="relative h-40 overflow-hidden">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge variant={levelMap[c.level].variant}>{levelMap[c.level].label}</Badge>
                </div>
                {enrolled && (
                  <div className="absolute top-3 right-3 bg-blue-600 text-white rounded-full p-1">
                    <Check size={12} />
                  </div>
                )}
              </div>
              <div className="p-4">
                <p className="text-xs text-blue-600 font-medium mb-1">{c.category}</p>
                <h3 className="font-semibold text-gray-800 mb-1 line-clamp-1">{c.name}</h3>
                <p className="text-xs text-gray-400 mb-1">GV: {teacher?.name}</p>
                <p className="text-xs text-gray-500 line-clamp-2 mb-3">{c.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-blue-600 font-bold">{c.price.toLocaleString('vi-VN')}đ</span>
                  {enrolled ? (
                    <button
                      onClick={() => handleUnenroll(c.id)}
                      className="flex items-center gap-1 px-3 py-1.5 text-xs text-red-500 border border-red-200 rounded-xl hover:bg-red-50 transition-colors"
                    >
                      <X size={12} /> Huỷ đăng ký
                    </button>
                  ) : full ? (
                    <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1.5 rounded-xl">Hết chỗ</span>
                  ) : (
                    <button
                      onClick={() => setConfirmCourse(c)}
                      className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                    >
                      <ShoppingCart size={12} /> Đăng ký
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
          <p>Không tìm thấy môn học phù hợp.</p>
        </div>
      )}

      {/* Enroll confirm modal */}
      <Modal isOpen={!!confirmCourse} onClose={() => setConfirmCourse(null)} title="Xác nhận đăng ký" size="sm">
        {confirmCourse && (
          <>
            <div className="flex gap-3 items-center mb-4">
              <img src={confirmCourse.image} alt={confirmCourse.name} className="w-14 h-14 rounded-xl object-cover" />
              <div>
                <p className="font-semibold text-gray-800">{confirmCourse.name}</p>
                <p className="text-sm text-blue-600 font-bold">{confirmCourse.price.toLocaleString('vi-VN')}đ</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 bg-yellow-50 rounded-xl p-3 mb-4">
              Sau khi đăng ký, bạn cần thanh toán trong vòng 3 ngày để giữ chỗ.
            </p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setConfirmCourse(null)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl">Huỷ</button>
              <button onClick={handleEnroll} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium">Xác nhận đăng ký</button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}

import { BookOpen, Users, Star, Clock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import Badge from '../../components/Badge';

const levelMap = {
  beginner: { label: 'Cơ bản', variant: 'green' as const },
  intermediate: { label: 'Trung cấp', variant: 'blue' as const },
  advanced: { label: 'Nâng cao', variant: 'orange' as const },
};

export default function TeacherCourses() {
  const { currentUser } = useAuth();
  const { courses, enrollments, ratings } = useData();

  const myCourses = courses.filter(c => c.teacherId === currentUser?.id);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Môn học đang dạy</h1>
        <p className="text-gray-500 text-sm mt-1">{myCourses.length} môn học</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {myCourses.map(c => {
          const count = enrollments.filter(e => e.courseId === c.id && e.status === 'active').length;
          const rs = ratings.filter(r => r.courseId === c.id);
          const avg = rs.length ? (rs.reduce((s, r) => s + r.stars, 0) / rs.length).toFixed(1) : null;

          return (
            <div key={c.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative h-40">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-3 left-3 flex gap-2">
                  <Badge variant={levelMap[c.level].variant}>{levelMap[c.level].label}</Badge>
                  <Badge variant={c.status === 'active' ? 'green' : 'gray'}>{c.status === 'active' ? 'Đang mở' : 'Tạm dừng'}</Badge>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-1">{c.name}</h3>
                <p className="text-xs text-gray-500 line-clamp-2 mb-3">{c.description}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Users size={12} />{count}/{c.maxStudents} học sinh</span>
                  <span className="flex items-center gap-1"><Clock size={12} />{c.duration} buổi</span>
                  {avg && <span className="flex items-center gap-1 text-yellow-600"><Star size={12} />{avg} ({rs.length})</span>}
                </div>
                {/* Progress bar — số học sinh / tối đa */}
                <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${Math.min((count / c.maxStudents) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
        {myCourses.length === 0 && (
          <div className="col-span-2 text-center py-16 text-gray-400">
            <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
            <p>Bạn chưa được phân công môn học nào.</p>
          </div>
        )}
      </div>
    </div>
  );
}

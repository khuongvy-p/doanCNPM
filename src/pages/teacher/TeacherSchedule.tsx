import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import Badge from '../../components/Badge';

const DAYS = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
const DAY_COLORS = ['bg-rose-50 border-rose-200', 'bg-blue-50 border-blue-200', 'bg-violet-50 border-violet-200', 'bg-emerald-50 border-emerald-200', 'bg-amber-50 border-amber-200', 'bg-cyan-50 border-cyan-200', 'bg-orange-50 border-orange-200'];

export default function TeacherSchedule() {
  const { currentUser } = useAuth();
  const { schedules, courses, classrooms } = useData();

  const mySchedules = schedules.filter(s => s.teacherId === currentUser?.id);

  // Nhóm lịch theo ngày trong tuần — reduce tạo object với key là dayOfWeek
  // Đây là pattern "group by" trong JavaScript mà không cần thư viện
  const grouped = mySchedules.reduce<Record<number, typeof mySchedules>>((acc, s) => {
    if (!acc[s.dayOfWeek]) acc[s.dayOfWeek] = [];
    acc[s.dayOfWeek].push(s);
    return acc;
  }, {});

  // Lấy các ngày có lịch, sort theo thứ tự tuần (0-6)
  const activeDays = Object.keys(grouped).map(Number).sort((a, b) => a - b);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Lịch dạy cá nhân</h1>
        <p className="text-gray-500 text-sm mt-1">{mySchedules.length} lịch dạy đang hoạt động</p>
      </div>

      {activeDays.length === 0 ? (
        <div className="text-center py-16 text-gray-400 bg-white rounded-2xl border border-gray-100">
          <p>Chưa có lịch dạy nào được phân công.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {activeDays.map(day => (
            <div key={day} className={`rounded-2xl border p-5 ${DAY_COLORS[day]}`}>
              <h2 className="font-semibold text-gray-700 mb-3">{DAYS[day]}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {grouped[day].map(s => {
                  const course = courses.find(c => c.id === s.courseId);
                  const room = classrooms.find(r => r.id === s.classroomId);
                  return (
                    <div key={s.id} className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-gray-800 text-sm">{course?.name}</h3>
                        <Badge variant={s.status === 'active' ? 'green' : 'red'}>
                          {s.status === 'active' ? 'Hoạt động' : 'Đã huỷ'}
                        </Badge>
                      </div>
                      <div className="text-xs text-gray-500 space-y-1">
                        <p>Giờ: <span className="text-gray-700 font-medium">{s.startTime} - {s.endTime}</span></p>
                        <p>Phòng: <span className="text-gray-700 font-medium">{room?.name ?? '—'}</span></p>
                        <p>Thời gian: {s.startDate} → {s.endDate}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

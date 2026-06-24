import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import Badge from '../../components/Badge';

const DAYS = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
const DAY_COLORS = ['bg-rose-50 border-rose-100', 'bg-blue-50 border-blue-100', 'bg-violet-50 border-violet-100', 'bg-emerald-50 border-emerald-100', 'bg-amber-50 border-amber-100', 'bg-cyan-50 border-cyan-100', 'bg-orange-50 border-orange-100'];

export default function StudentSchedule() {
  const { currentUser, users } = useAuth();
  const { courses, schedules, classrooms, enrollments } = useData();

  const myEnrollments = enrollments.filter(e => e.studentId === currentUser?.id && e.status === 'active');
  const myCourseIds = myEnrollments.map(e => e.courseId);
  const mySchedules = schedules.filter(s => myCourseIds.includes(s.courseId) && s.status === 'active');

  // Nhóm lịch theo ngày trong tuần
  const grouped = mySchedules.reduce<Record<number, typeof mySchedules>>((acc, s) => {
    if (!acc[s.dayOfWeek]) acc[s.dayOfWeek] = [];
    acc[s.dayOfWeek].push(s);
    return acc;
  }, {});

  const activeDays = Object.keys(grouped).map(Number).sort((a, b) => a - b);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Lịch học cá nhân</h1>
        <p className="text-gray-500 text-sm mt-1">{mySchedules.length} buổi học mỗi tuần</p>
      </div>

      {activeDays.length === 0 ? (
        <div className="text-center py-16 text-gray-400 bg-white rounded-2xl border border-gray-100">
          <p>Bạn chưa có lịch học nào. Hãy đăng ký môn học trước!</p>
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
                  const teacher = users.find(u => u.id === course?.teacherId);
                  return (
                    <div key={s.id} className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-medium text-gray-800 text-sm">{course?.name}</h3>
                          <p className="text-xs text-gray-400">GV: {teacher?.name}</p>
                        </div>
                        <Badge variant="blue">{s.startTime} - {s.endTime}</Badge>
                      </div>
                      <div className="text-xs text-gray-500 space-y-0.5">
                        <p>Phòng: <span className="text-gray-700">{room?.name ?? '—'} ({room?.location})</span></p>
                        <p>Từ {s.startDate} đến {s.endDate}</p>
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

import { useState } from 'react';
import { Plus, Pencil, Trash2, Search, Calendar } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import Modal from '../../components/Modal';
import Badge from '../../components/Badge';
import type { Schedule } from '../../types';

const DAYS = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

const EMPTY: Omit<Schedule, 'id'> = {
  courseId: '', classroomId: '', teacherId: '',
  dayOfWeek: 1, startTime: '08:00', endTime: '10:00',
  startDate: '', endDate: '', status: 'active',
};

export default function AdminSchedules() {
  const { schedules, courses, classrooms, dispatch } = useData();
  const { users } = useAuth();
  const teachers = users.filter(u => u.role === 'teacher');

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Schedule | null>(null);
  const [form, setForm] = useState<Omit<Schedule, 'id'>>(EMPTY);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = schedules.filter(s => {
    const course = courses.find(c => c.id === s.courseId);
    return course?.name.toLowerCase().includes(search.toLowerCase()) ?? true;
  });

  const openCreate = () => { setEditing(null); setForm(EMPTY); setModalOpen(true); };
  const openEdit = (s: Schedule) => {
    setEditing(s);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, ...rest } = s;
    setForm(rest);
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.courseId || !form.classroomId) return;
    if (editing) {
      dispatch({ type: 'UPDATE_SCHEDULE', payload: { ...editing, ...form } });
    } else {
      dispatch({ type: 'ADD_SCHEDULE', payload: { ...form, id: `s${Date.now()}` } });
    }
    setModalOpen(false);
  };

  const field = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [key]: e.target.type === 'number' ? Number(e.target.value) : e.target.value }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý lịch học</h1>
          <p className="text-gray-500 text-sm mt-1">{schedules.length} lịch học trong hệ thống</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
          <Plus size={16} /> Thêm lịch học
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="p-4 border-b border-gray-100">
          <div className="relative w-72">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm theo môn học..." className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500/30" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-gray-500 uppercase tracking-wide border-b border-gray-100">
                {['Môn học', 'Giáo viên', 'Phòng học', 'Ngày trong tuần', 'Giờ học', 'Thời gian', 'Trạng thái', ''].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => {
                const course = courses.find(c => c.id === s.courseId);
                const teacher = teachers.find(t => t.id === s.teacherId);
                const room = classrooms.find(r => r.id === s.classroomId);
                return (
                  <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-5 py-3 text-sm font-medium text-gray-800">{course?.name ?? '—'}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{teacher?.name ?? '—'}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{room?.name ?? '—'}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{DAYS[s.dayOfWeek]}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{s.startTime} - {s.endTime}</td>
                    <td className="px-5 py-3 text-xs text-gray-500">{s.startDate} → {s.endDate}</td>
                    <td className="px-5 py-3">
                      <Badge variant={s.status === 'active' ? 'green' : 'red'}>
                        {s.status === 'active' ? 'Hoạt động' : 'Đã huỷ'}
                      </Badge>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(s)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Pencil size={14} /></button>
                        <button onClick={() => setDeleteId(s.id)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Calendar size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">Không có lịch học nào</p>
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Sửa lịch học' : 'Thêm lịch học'} size="lg">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Môn học</label>
            <select value={form.courseId} onChange={field('courseId')} className="input">
              <option value="">-- Chọn môn học --</option>
              {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Giáo viên</label>
            <select value={form.teacherId} onChange={field('teacherId')} className="input">
              <option value="">-- Chọn giáo viên --</option>
              {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Phòng học</label>
            <select value={form.classroomId} onChange={field('classroomId')} className="input">
              <option value="">-- Chọn phòng --</option>
              {classrooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Ngày trong tuần</label>
            <select value={form.dayOfWeek} onChange={field('dayOfWeek')} className="input">
              {DAYS.map((d, i) => <option key={i} value={i}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Giờ bắt đầu</label>
            <input type="time" value={form.startTime} onChange={field('startTime')} className="input" />
          </div>
          <div>
            <label className="label">Giờ kết thúc</label>
            <input type="time" value={form.endTime} onChange={field('endTime')} className="input" />
          </div>
          <div>
            <label className="label">Ngày bắt đầu</label>
            <input type="date" value={form.startDate} onChange={field('startDate')} className="input" />
          </div>
          <div>
            <label className="label">Ngày kết thúc</label>
            <input type="date" value={form.endDate} onChange={field('endDate')} className="input" />
          </div>
          <div>
            <label className="label">Trạng thái</label>
            <select value={form.status} onChange={field('status')} className="input">
              <option value="active">Hoạt động</option>
              <option value="cancelled">Đã huỷ</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl">Huỷ</button>
          <button onClick={handleSave} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium">Lưu</button>
        </div>
      </Modal>

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setDeleteId(null)}>
          <div className="bg-white rounded-2xl p-6 w-80 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="font-semibold text-gray-800 mb-2">Xác nhận xoá</h3>
            <p className="text-sm text-gray-500 mb-5">Bạn có chắc muốn xoá lịch học này không?</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl">Huỷ</button>
              <button onClick={() => { dispatch({ type: 'DELETE_SCHEDULE', payload: deleteId }); setDeleteId(null); }} className="px-4 py-2 text-sm bg-red-500 text-white rounded-xl hover:bg-red-600">Xoá</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

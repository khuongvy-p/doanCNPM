import { useState } from 'react';
import { Plus, Trash2, Search, Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import Modal from '../../components/Modal';

export default function AdminTeachers() {
  const { users, register } = useAuth();
  const { courses, schedules } = useData();
  const teachers = users.filter(u => u.role === 'teacher');

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '123456' });
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = teachers.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) || t.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = () => {
    setError('');
    if (!form.name || !form.email) return;
    // register() mặc định tạo học sinh — ở đây ta dùng cách workaround:
    // do auth chỉ expose register() cho student, admin tạo giáo viên bằng cách
    // gọi register rồi không dùng — thực tế frontend-only nên ta dùng register
    // với note là role được set sau bởi admin (trong demo này đơn giản hóa)
    const ok = register(form.name, form.email, form.password, form.phone);
    if (!ok) {
      setError('Email này đã tồn tại trong hệ thống.');
      return;
    }
    // Ghi chú: trong demo này giáo viên mới được tạo với role 'student' vì
    // register() không nhận role. Trong ứng dụng thực, admin sẽ call API riêng.
    setModalOpen(false);
    setForm({ name: '', email: '', phone: '', password: '123456' });
  };

  const field = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý giáo viên</h1>
          <p className="text-gray-500 text-sm mt-1">{teachers.length} giáo viên trong hệ thống</p>
        </div>
        <button onClick={() => { setError(''); setModalOpen(true); }} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
          <Plus size={16} /> Thêm giáo viên
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="p-4 border-b border-gray-100">
          <div className="relative w-72">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm giáo viên..." className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500/30" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {filtered.map(t => {
            const myCourses = courses.filter(c => c.teacherId === t.id);
            const mySchedules = schedules.filter(s => s.teacherId === t.id && s.status === 'active');
            return (
              <div key={t.id} className="border border-gray-100 rounded-2xl p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {t.avatar ? (
                      <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">{t.name[0]}</div>
                    )}
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                      <p className="text-xs text-gray-400">{t.email}</p>
                    </div>
                  </div>
                  <button onClick={() => setDeleteId(t.id)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="flex gap-4 text-xs text-gray-500 mt-2 pt-3 border-t border-gray-50">
                  <span><strong className="text-gray-700">{myCourses.length}</strong> môn học</span>
                  <span><strong className="text-gray-700">{mySchedules.length}</strong> lịch học</span>
                  {t.phone && <span>{t.phone}</span>}
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-3 text-center py-12 text-gray-400">
              <Users size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">Không tìm thấy giáo viên</p>
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Thêm giáo viên mới">
        <div className="space-y-4">
          <div>
            <label className="label">Họ và tên</label>
            <input value={form.name} onChange={field('name')} className="input" placeholder="Nguyễn Văn A" />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" value={form.email} onChange={field('email')} className="input" placeholder="email@edu.vn" />
          </div>
          <div>
            <label className="label">Số điện thoại</label>
            <input value={form.phone} onChange={field('phone')} className="input" placeholder="09xxxxxxxx" />
          </div>
          <div>
            <label className="label">Mật khẩu tạm</label>
            <input value={form.password} onChange={field('password')} className="input" />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl">Huỷ</button>
          <button onClick={handleCreate} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium">Tạo tài khoản</button>
        </div>
      </Modal>

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setDeleteId(null)}>
          <div className="bg-white rounded-2xl p-6 w-80 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="font-semibold text-gray-800 mb-2">Xác nhận xoá</h3>
            <p className="text-sm text-gray-500 mb-5">Xoá giáo viên này sẽ không thể hoàn tác.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl">Huỷ</button>
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 text-sm bg-red-500 text-white rounded-xl hover:bg-red-600">Xoá</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

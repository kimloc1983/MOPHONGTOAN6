import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { getUsers, deleteUser, updateUser } from '../services/api';
import { Users, Trash2, CheckCircle } from 'lucide-react';

export default function AdminPanel() {
  const [users, setUsers] = useState<User[]>([]);

  const loadData = async () => {
    try {
      const u = await getUsers();
      setUsers(u);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData();
  }, []);

  const handleDeleteUser = async (id: number) => {
    if (confirm('Bạn có chắc chắn muốn xoá người dùng này?')) {
      await deleteUser(id);
      loadData();
    }
  };

  const handleToggleComplete = async (user: User) => {
    const lessons = JSON.parse(user.completed_lessons || '[]');
    const isAllCompleted = lessons.length === 3;
    const newLessons = isAllCompleted ? [] : ['integer', 'rotational', 'reflectional'];
    
    await updateUser(user.id, { 
      completed_lessons: JSON.stringify(newLessons),
      completed_practices: '[]'
    });
    loadData();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-slate-800 font-display">QUẢN TRỊ HỆ THỐNG</h2>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <div className="flex items-center gap-2 px-6 py-2 rounded-lg bg-white shadow-sm text-blue-600">
            <Users size={18} />
            Người học
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-bold text-slate-700">Người học</th>
                <th className="px-6 py-4 font-bold text-slate-700">Username</th>
                <th className="px-6 py-4 font-bold text-slate-700">Tiến độ</th>
                <th className="px-6 py-4 font-bold text-slate-700 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-slate-50 transition-all">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt="" className="w-10 h-10 rounded-full bg-slate-100" />
                      <span className="font-medium text-slate-800">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{user.username}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-2 min-w-[150px]">
                      {(() => {
                        const lessons = JSON.parse(user.completed_lessons || '[]');
                        const total = lessons.length;
                        const percentage = Math.round((total / 3) * 100);
                        
                        return (
                          <>
                            <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                              <span>Tiến độ: {percentage}%</span>
                              <span>{total}/3</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className={`h-full transition-all duration-500 ${percentage === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                            <div className="flex gap-1 mt-1">
                              <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold ${lessons.length > 0 ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-400'}`}>
                                Học: {lessons.length}/3
                              </span>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleToggleComplete(user)}
                        className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                        title="Đánh dấu hoàn thành"
                      >
                        <CheckCircle size={18} />
                      </button>
                      <button 
                        onClick={() => handleDeleteUser(user.id)}
                        className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

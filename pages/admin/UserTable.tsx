import React, { useState, useEffect } from 'react';
import { Search, Filter, Edit2, Trash2, Plus, MoreHorizontal, CheckSquare, Square, Download, Shield, X } from 'lucide-react';
import { AdminRole } from '../../types';
import UserDrawer from './UserDrawer';

interface UserTableProps {
  currentRole: AdminRole;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: '正常' | '未激活' | '已封禁';
  joined: string;
}

const INITIAL_USERS: User[] = [
  { id: 1, name: 'Alice Freeman', email: 'alice@example.com', role: '学生', status: '正常', joined: '2023-10-01' },
  { id: 2, name: 'Bob Smith', email: 'bob.smith@corp.com', role: '企业会员', status: '正常', joined: '2023-09-15' },
  { id: 3, name: 'Charlie Kim', email: 'ckim@startup.io', role: '学生', status: '未激活', joined: '2023-11-20' },
  { id: 4, name: 'David Lee', email: 'david@lee.design', role: '企业会员', status: '已封禁', joined: '2023-08-05' },
  { id: 5, name: 'Eva Green', email: 'eva@nature.org', role: '学生', status: '正常', joined: '2023-12-12' },
  { id: 6, name: 'Frank White', email: 'frank@white.com', role: '企业会员', status: '正常', joined: '2023-10-30' },
  { id: 7, name: 'Grace Ho', email: 'grace@tech.net', role: '经理', status: '正常', joined: '2023-07-22' },
];

const UserTable: React.FC<UserTableProps> = ({ currentRole }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  
  // Drawer State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  
  // Toast State (Local simulation)
  const [toast, setToast] = useState<{msg: string, type: 'success' | 'error'} | null>(null);

  // Simulate Fetching
  useEffect(() => {
    setTimeout(() => {
      setUsers(INITIAL_USERS);
      setIsLoading(false);
    }, 1200); // Realistic delay
  }, []);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // --- Logic ---

  const handleSelectAll = () => {
    if (selectedIds.length === users.length) setSelectedIds([]);
    else setSelectedIds(users.map(u => u.id));
  };

  const handleSelectOne = (id: number) => {
    if (selectedIds.includes(id)) setSelectedIds(selectedIds.filter(sid => sid !== id));
    else setSelectedIds([...selectedIds, id]);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('确定要删除此用户吗？')) {
      setUsers(users.filter(u => u.id !== id));
      showToast('用户已删除');
    }
  };

  const handleBatchDelete = () => {
     if (window.confirm(`确定要删除选中的 ${selectedIds.length} 位用户吗？`)) {
        setUsers(users.filter(u => !selectedIds.includes(u.id)));
        setSelectedIds([]);
        showToast('批量删除成功');
     }
  };

  const openDrawer = (user: User | null) => {
    setEditingUser(user);
    setIsDrawerOpen(true);
  };

  const handleSaveUser = (updatedUser: User) => {
    if (editingUser) {
        setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
        showToast('用户资料已更新');
    } else {
        const newUser = { ...updatedUser, id: Math.max(0, ...users.map(u => u.id)) + 1, joined: new Date().toISOString().split('T')[0] };
        setUsers([newUser, ...users]);
        showToast('新用户创建成功');
    }
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch(status) {
      case '正常': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case '未激活': return 'bg-gray-50 text-gray-500 border-gray-200';
      case '已封禁': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6 relative min-h-[600px]">
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] animate-fade-in-up">
            <div className={`px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold text-sm ${toast.type === 'success' ? 'bg-black text-white' : 'bg-red-500 text-white'}`}>
                {toast.type === 'success' ? <CheckSquare size={16}/> : <Shield size={16}/>}
                {toast.msg}
            </div>
        </div>
      )}

      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all">
        {selectedIds.length > 0 ? (
           <div className="flex items-center gap-4 bg-black text-white px-4 py-2 rounded-xl shadow-lg animate-fade-in">
              <span className="text-sm font-bold">{selectedIds.length} 已选择</span>
              <div className="h-4 w-px bg-white/30"></div>
              <button onClick={handleBatchDelete} className="text-xs font-bold hover:text-red-400 transition-colors">批量删除</button>
              <button className="text-xs font-bold hover:text-blue-400 transition-colors">导出数据</button>
              <button onClick={() => setSelectedIds([])} className="ml-2 p-1 hover:bg-white/20 rounded-full"><X size={14}/></button>
           </div>
        ) : (
            <h1 className="text-2xl font-bold text-gray-900">用户指挥中心</h1>
        )}

        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="搜索用户..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-all">
            <Filter size={16} />
            <span className="hidden sm:inline">筛选</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-all">
            <Download size={16} />
          </button>
          {(currentRole === 'Manager' || currentRole === 'SuperAdmin') && (
            <button 
                onClick={() => openDrawer(null)}
                className="flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-xl text-sm font-bold shadow-lg shadow-gray-200 hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all"
            >
                <Plus size={18} />
                <span className="hidden sm:inline">新用户</span>
            </button>
          )}
        </div>
      </div>

      {/* Immersive Data Grid */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="w-12 px-6 py-4">
                    <button onClick={handleSelectAll} className="text-gray-400 hover:text-gray-600">
                        {selectedIds.length > 0 && selectedIds.length === users.length ? <CheckSquare size={18}/> : <Square size={18}/>}
                    </button>
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">用户详情</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">身份角色</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">状态</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">注册日期</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                  // Skeleton Loading Rows
                  [...Array(5)].map((_, i) => (
                      <tr key={i} className="animate-pulse">
                          <td className="px-6 py-4"><div className="w-4 h-4 bg-gray-200 rounded"></div></td>
                          <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                                  <div className="space-y-2">
                                      <div className="w-24 h-3 bg-gray-200 rounded"></div>
                                      <div className="w-32 h-2 bg-gray-100 rounded"></div>
                                  </div>
                              </div>
                          </td>
                          <td className="px-6 py-4"><div className="w-16 h-4 bg-gray-200 rounded-full"></div></td>
                          <td className="px-6 py-4"><div className="w-12 h-4 bg-gray-200 rounded-full"></div></td>
                          <td className="px-6 py-4"><div className="w-20 h-3 bg-gray-200 rounded"></div></td>
                          <td></td>
                      </tr>
                  ))
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => {
                    const isSelected = selectedIds.includes(user.id);
                    return (
                        <tr 
                            key={user.id} 
                            className={`group transition-colors duration-200 ${isSelected ? 'bg-blue-50/50' : 'hover:bg-gray-50'}`}
                        >
                            <td className="px-6 py-4">
                                <button onClick={() => handleSelectOne(user.id)} className={`${isSelected ? 'text-blue-600' : 'text-gray-300 hover:text-gray-500'}`}>
                                    {isSelected ? <CheckSquare size={18}/> : <Square size={18}/>}
                                </button>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-4 cursor-pointer" onClick={() => openDrawer(user)}>
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 border border-white shadow-sm flex items-center justify-center text-gray-600 font-bold text-sm">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-bold text-sm text-gray-900 group-hover:text-blue-600 transition-colors">{user.name}</div>
                                        <div className="text-xs text-gray-500 font-medium">{user.email}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2 text-sm text-gray-600 font-medium bg-gray-50 w-fit px-2 py-1 rounded-md border border-gray-100">
                                    <Shield size={12} className="text-gray-400" />
                                    {user.role}
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(user.status)}`}>
                                    <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${user.status === '正常' ? 'bg-emerald-500' : user.status === '已封禁' ? 'bg-rose-500' : 'bg-gray-400'}`}></span>
                                    {user.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-xs font-mono text-gray-400">
                                {user.joined}
                            </td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                                    <button 
                                        onClick={() => openDrawer(user)}
                                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(user.id)}
                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    );
                })
              ) : (
                  <tr>
                      <td colSpan={6} className="px-6 py-20 text-center">
                          <div className="flex flex-col items-center justify-center">
                              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                  <Search size={24} className="text-gray-300"/>
                              </div>
                              <p className="text-gray-900 font-bold">未找到用户</p>
                              <p className="text-sm text-gray-500 mt-1">尝试调整搜索词或筛选器</p>
                          </div>
                      </td>
                  </tr>
              )}
            </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center text-xs text-gray-400 px-2">
         <span>Showing {filteredUsers.length} of {users.length} users</span>
         <div className="flex gap-2">
             <button className="px-3 py-1 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50" disabled>Previous</button>
             <button className="px-3 py-1 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">Next</button>
         </div>
      </div>

      {/* The User Inspector Drawer */}
      <UserDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        user={editingUser}
        onSave={handleSaveUser}
      />
    </div>
  );
};

export default UserTable;
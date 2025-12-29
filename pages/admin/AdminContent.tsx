import React, { useState } from 'react';
import { Search, Plus, Filter, MoreVertical, BookOpen, Clock, Tag, Eye, FileText, Archive, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import CourseBuilder from './CourseBuilder';

// --- Extended Mock Data ---
const INITIAL_DATA = [
    // 1. Courses (PMI Tiers)
    { id: 'pmp-001', title: 'PMP® 项目管理专业人士认证', author: 'Dr. Sarah Chen', type: 'courses', status: 'Published', views: 12450, lastUpdate: '2023-10-24', category: 'Cert' },
    { id: 'acp-002', title: 'PMI-ACP® 敏捷实践指南', author: 'Mike Ross', type: 'courses', status: 'Published', views: 8930, lastUpdate: '2023-10-20', category: 'Cert' },
    { id: 'pba-003', title: 'PMI-PBA® 商业分析 (Business Analysis)', author: 'Jennie Kim', type: 'courses', status: 'Review', views: 0, lastUpdate: '2023-10-25', category: 'New' },
    { id: 'rmp-004', title: 'PMI-RMP® 风险管理专业人士', author: 'David Zhang', type: 'courses', status: 'Draft', views: 0, lastUpdate: '2023-10-22', category: 'Specialized' },
    { id: 'pgmp-005', title: 'PgMP® 项目集管理 (Program Mgmt)', author: 'Dr. Sarah Chen', type: 'courses', status: 'Archived', views: 4500, lastUpdate: '2023-01-15', category: 'Expert' },
    
    // 2. Labs (Algorithms)
    { id: 'lab-cpm', title: '关键路径法 (CPM) 模拟器', author: 'System', type: 'labs', status: 'Published', views: 3200, lastUpdate: '2023-09-10', category: 'Schedule' },
    { id: 'lab-monte', title: '蒙特卡洛风险模拟 (Monte Carlo)', author: 'System', type: 'labs', status: 'Published', views: 2800, lastUpdate: '2023-09-12', category: 'Risk' },
    { id: 'lab-evm', title: '挣值管理 (EVM) 计算沙盒', author: 'System', type: 'labs', status: 'Published', views: 4100, lastUpdate: '2023-09-15', category: 'Cost' },
    { id: 'lab-six', title: '六西格玛控制图 (Control Charts)', author: 'System', type: 'labs', status: 'Draft', views: 0, lastUpdate: '2023-10-24', category: 'Quality' },
    { id: 'lab-tree', title: '决策树分析 (Decision Tree)', author: 'System', type: 'labs', status: 'Review', views: 120, lastUpdate: '2023-10-23', category: 'Risk' },

    // 3. Projects (Real World)
    { id: 'proj-erp', title: '企业级 ERP 重构实战', author: 'Dev Team', type: 'projects', status: 'Published', views: 1540, lastUpdate: '2023-10-01', category: 'Backend' },
    { id: 'proj-iot', title: '智慧城市交通调度系统', author: 'AI Lab', type: 'projects', status: 'Published', views: 980, lastUpdate: '2023-10-05', category: 'AI/IoT' },
    { id: 'proj-med', title: '医疗数据脱敏与合规平台', author: 'Security Team', type: 'projects', status: 'Draft', views: 0, lastUpdate: '2023-10-25', category: 'Security' },
    { id: 'proj-ev', title: '新能源车机 OS 交互设计', author: 'UX Team', type: 'projects', status: 'Review', views: 50, lastUpdate: '2023-10-24', category: 'Embedded' },
    { id: 'proj-fin', title: '高频交易风控引擎 (Low Latency)', author: 'FinTech Group', type: 'projects', status: 'Archived', views: 2100, lastUpdate: '2022-12-10', category: 'FinTech' },
];

const AdminContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'courses' | 'labs' | 'projects'>('courses');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [contentData, setContentData] = useState(INITIAL_DATA);
  
  // Builder State
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<any | null>(null);

  // Logic
  const filteredData = contentData.filter(item => {
      const matchTab = item.type === activeTab;
      const matchSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' || item.status === filterStatus;
      return matchTab && matchSearch && matchStatus;
  });

  const getStatusStyle = (status: string) => {
      switch(status) {
          case 'Published': return 'bg-green-50 text-green-700 border-green-200';
          case 'Draft': return 'bg-gray-100 text-gray-500 border-gray-200';
          case 'Review': return 'bg-orange-50 text-orange-600 border-orange-200';
          case 'Archived': return 'bg-purple-50 text-purple-600 border-purple-200';
          default: return 'bg-gray-100 text-gray-500';
      }
  };

  const getIcon = (type: string) => {
      if (type === 'courses') return <BookOpen size={20}/>;
      if (type === 'labs') return <Tag size={20}/>;
      return <Clock size={20}/>;
  };

  const handleSaveContent = (data: any) => {
      if (editingCourse) {
          setContentData(contentData.map(c => c.id === editingCourse.id ? { ...c, ...data } : c));
      } else {
          const newItem = {
              id: `new-${Date.now()}`,
              ...data,
              type: activeTab,
              views: 0,
              lastUpdate: new Date().toISOString().split('T')[0],
              category: 'New'
          };
          setContentData([newItem, ...contentData]);
      }
  };

  return (
    <div className="space-y-6 animate-fade-in min-h-[600px] relative">
      
      {/* --- Header --- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">内容资源管理 (CMS)</h1>
          <p className="text-sm text-gray-500 mt-1">管理全平台的学习资源生命周期</p>
        </div>
        <button 
            onClick={() => { setEditingCourse(null); setIsBuilderOpen(true); }}
            className="flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-xl text-sm font-bold shadow-lg shadow-gray-200 hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all"
        >
          <Plus size={18} /> 新建内容
        </button>
      </div>

      {/* --- Tab Switcher --- */}
      <div className="bg-white p-1 rounded-xl border border-gray-200 inline-flex shadow-sm">
        {[
          { id: 'courses', label: '体系课程 (Courses)' },
          { id: 'labs', label: '核心算法 (Labs)' },
          { id: 'projects', label: '实战项目 (Projects)' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-2 text-sm font-bold rounded-lg transition-all ${
              activeTab === tab.id 
                ? 'bg-gray-100 text-gray-900 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* --- Toolbar --- */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="搜索标题、讲师或 ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
             {['All', 'Published', 'Draft', 'Review', 'Archived'].map(status => (
                 <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border whitespace-nowrap transition-colors ${
                        filterStatus === status
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                 >
                     {status}
                 </button>
             ))}
        </div>
      </div>

      {/* --- Data Grid --- */}
      <div className="grid grid-cols-1 gap-4">
        {filteredData.map(item => (
          <div 
            key={item.id} 
            onClick={() => { setEditingCourse(item); setIsBuilderOpen(true); }}
            className="group bg-white p-5 rounded-2xl border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between hover:shadow-lg hover:border-blue-200 transition-all cursor-pointer relative overflow-hidden"
          >
            {/* Status Indicator Bar */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                item.status === 'Published' ? 'bg-green-500' : 
                item.status === 'Review' ? 'bg-orange-500' :
                item.status === 'Archived' ? 'bg-purple-500' : 'bg-gray-300'
            }`}></div>

            <div className="flex items-center gap-5 pl-3">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 border border-gray-100 shadow-sm group-hover:scale-110 transition-transform">
                 {getIcon(item.type)}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">{item.title}</h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-1.5 font-medium">
                  <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 font-mono">{item.id}</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span> {item.author}</span>
                  <span className="hidden sm:inline">•</span>
                  <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded">{item.category}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-8 mt-4 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end pl-3 sm:pl-0">
              <div className="text-right">
                 <div className="text-sm font-bold text-gray-900 flex items-center justify-end gap-1">
                    <Eye size={14} className="text-gray-400"/> {item.views.toLocaleString()}
                 </div>
                 <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Views</div>
              </div>

              <div className="text-right">
                 <div className="text-sm font-bold text-gray-900">{item.lastUpdate}</div>
                 <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Last Edit</div>
              </div>
              
              <div className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${getStatusStyle(item.status)}`}>
                {item.status === 'Published' && <CheckCircle size={12}/>}
                {item.status === 'Review' && <AlertCircle size={12}/>}
                {item.status === 'Archived' && <Archive size={12}/>}
                {item.status === 'Draft' && <FileText size={12}/>}
                {item.status}
              </div>

              <button className="p-2 text-gray-300 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors">
                <MoreVertical size={20} />
              </button>
            </div>
          </div>
        ))}
        
        {filteredData.length === 0 && (
            <div className="text-center py-24 bg-white border border-dashed border-gray-200 rounded-2xl flex flex-col items-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                    <Search size={24} className="text-gray-300"/>
                </div>
                <p className="text-gray-900 font-bold">未找到相关内容</p>
                <p className="text-sm text-gray-500 mt-1">请尝试更换搜索词或筛选状态</p>
                <button 
                    onClick={() => { setSearchTerm(''); setFilterStatus('All'); }}
                    className="mt-4 px-4 py-2 text-xs font-bold text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-2"
                >
                    <RefreshCw size={12}/> 重置筛选
                </button>
            </div>
        )}
      </div>

      {/* --- Builder Drawer --- */}
      <CourseBuilder 
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
        course={editingCourse}
        onSave={handleSaveContent}
      />
    </div>
  );
};

export default AdminContent;
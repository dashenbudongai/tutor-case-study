import React, { useState } from 'react';
import { CourseCard } from '../components/CourseCard';
import { FilterBar } from '../components/FilterBar';
import { useCourses } from '../contexts/CourseContext';
import { useAuth } from '../contexts/AuthContext';
import { Loader2, Calendar, CheckCircle, Clock, Users, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export function Dashboard() {
  const { 
    getCoursesByStatus, 
    acceptCourse, 
    loading, 
    error, 
    filters, 
    setFilters, 
    clearFilters 
  } = useCourses();
  const { user } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'all' | 'today' | 'upcoming' | 'available' | 'completed'>('all');

  const stats = {
    today: getCoursesByStatus('today').length,
    upcoming: getCoursesByStatus('upcoming').length,
    available: getCoursesByStatus('available').length,
    completed: getCoursesByStatus('completed').length,
  };

  const getCoursesToDisplay = () => {
    if (activeTab === 'all') {
      return getCoursesByStatus('today')
        .concat(getCoursesByStatus('upcoming'))
        .concat(getCoursesByStatus('available'))
        .concat(getCoursesByStatus('completed'));
    }
    return getCoursesByStatus(activeTab);
  };

  if (loading && !getCoursesToDisplay().length) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">加载课程中...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <p className="text-red-700">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200"
        >
          重试
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">欢迎回来，{user?.name}</h1>
        <p className="text-gray-600">今天是 {format(new Date(), 'yyyy年MM月dd日 EEEE', { locale: zhCN })}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">今日课程</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.today}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">即将开始</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.upcoming}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">可预约课程</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.available}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Users className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">已完成</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.completed}</p>
            </div>
            <div className="p-3 bg-gray-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-gray-600" />
            </div>
          </div>
        </div>
      </div>

      <FilterBar 
        filters={filters} 
        onFilterChange={setFilters} 
        onClearFilters={clearFilters} 
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {[
              { key: 'all' as const, label: '全部课程', count: getCoursesToDisplay().length },
              { key: 'today' as const, label: '今日课程', count: stats.today },
              { key: 'upcoming' as const, label: '即将开始', count: stats.upcoming },
              { key: 'available' as const, label: '可预约', count: stats.available },
              { key: 'completed' as const, label: '历史课程', count: stats.completed },
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors duration-200 ${
                  activeTab === key
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {getCoursesToDisplay().length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">暂无课程数据</p>
              {Object.keys(filters).length > 0 && (
                <button
                  onClick={clearFilters}
                  className="mt-4 px-4 py-2 text-primary-600 hover:text-primary-700"
                >
                  清除筛选条件
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {getCoursesToDisplay().map((course) => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onAccept={acceptCourse}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { MoreHorizontal, Calendar as CalendarIcon, CheckCircle2, Clock, CheckSquare, Video, FileText, Link as LinkIcon } from 'lucide-react';
import { INITIAL_TASKS, USERS } from '../data/mockData';
import { cn } from '../lib/utils';

export function Overview() {
  const totalTasks = INITIAL_TASKS.length;
  const inProgressTasks = INITIAL_TASKS.filter(t => t.status === 'In Progress').length;
  const completedTasks = INITIAL_TASKS.filter(t => t.status === 'Done').length;

  return (
    <div className="p-8 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-32">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          <div className="flex justify-between items-end">
            <p className="text-sm font-medium text-gray-500">Total Task</p>
            <p className="text-3xl font-bold text-gray-900">{totalTasks}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-32">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          <div className="flex justify-between items-end">
            <p className="text-sm font-medium text-gray-500">In Progress</p>
            <p className="text-3xl font-bold text-gray-900">{inProgressTasks}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-32">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          <div className="flex justify-between items-end">
            <p className="text-sm font-medium text-gray-500">Completed</p>
            <p className="text-3xl font-bold text-gray-900">{completedTasks}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Recently Task</h2>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INITIAL_TASKS.slice(0, 2).map((task) => (
              <div key={task.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <span className={cn(
                    "px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5",
                    task.priority === 'High' ? "bg-red-50 text-red-600" :
                    task.priority === 'Medium' ? "bg-amber-50 text-amber-600" :
                    "bg-gray-50 text-gray-600"
                  )}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {task.priority}
                  </span>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{task.title}</h3>
                <p className="text-sm text-gray-500 mb-6 line-clamp-2">{task.description}</p>
                
                <div className="w-full bg-gray-100 rounded-full h-1.5 mb-4">
                  <div 
                    className={cn(
                      "h-1.5 rounded-full",
                      task.priority === 'High' ? "bg-red-500" :
                      task.priority === 'Medium' ? "bg-amber-500" :
                      "bg-blue-500"
                    )} 
                    style={{ width: `${task.progress}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {task.assignees.slice(0, 3).map((user, i) => (
                      <img key={user.id} src={user.avatarUrl} alt={user.name} className="w-8 h-8 rounded-full border-2 border-white" style={{ zIndex: 10 - i }} />
                    ))}
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-sm font-medium">
                    <span className="flex items-center gap-1"><CheckSquare className="w-4 h-4" /> {task.subtasks.completed}/{task.subtasks.total}</span>
                    <span className="flex items-center gap-1"><FileText className="w-4 h-4" /> {task.commentsCount}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">List Task</h2>
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-lg flex items-center gap-2 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filter
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-gray-500 font-medium bg-gray-50/50">
                  <tr>
                    <th className="px-6 py-4 font-medium">Task Name</th>
                    <th className="px-6 py-4 font-medium">Due Date</th>
                    <th className="px-6 py-4 font-medium">Progress</th>
                    <th className="px-6 py-4 font-medium">Assignee</th>
                    <th className="px-6 py-4 font-medium">Priority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {INITIAL_TASKS.slice(0, 5).map((task) => (
                    <tr key={task.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-gray-900">{task.title}</td>
                      <td className="px-6 py-4 text-gray-500">{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-24 bg-gray-100 rounded-full h-1.5">
                            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${task.progress}%` }}></div>
                          </div>
                          <span className="text-gray-500 font-medium">{task.progress}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex -space-x-2">
                          {task.assignees.slice(0, 2).map((user, i) => (
                            <img key={user.id} src={user.avatarUrl} alt={user.name} className="w-7 h-7 rounded-full border-2 border-white" style={{ zIndex: 10 - i }} />
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 w-max",
                          task.priority === 'High' ? "bg-red-50 text-red-600" :
                          task.priority === 'Medium' ? "bg-amber-50 text-amber-600" :
                          "bg-gray-50 text-gray-600"
                        )}>
                          <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                          {task.priority}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Schedule</h2>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex gap-2 p-1 bg-gray-50 rounded-xl mb-6">
              <button className="flex-1 py-2 bg-white text-gray-900 font-semibold text-sm rounded-lg shadow-sm border border-gray-100 flex items-center justify-center gap-2">
                Meetings <span className="bg-red-100 text-red-600 px-1.5 py-0.5 rounded text-xs">4</span>
              </button>
              <button className="flex-1 py-2 text-gray-500 hover:text-gray-900 font-medium text-sm rounded-lg flex items-center justify-center gap-2 transition-colors">
                Task <span className="bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded text-xs">8</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-gray-100 hover:border-blue-100 hover:shadow-md hover:shadow-blue-50 transition-all group">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Sprint Planning</h4>
                  <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-md">Starting Soon</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                      <Video className="w-3.5 h-3.5 text-blue-500" />
                      Zoom Meeting
                    </span>
                    <div className="flex -space-x-2">
                      {USERS.slice(0, 2).map((user, i) => (
                        <img key={user.id} src={user.avatarUrl} alt={user.name} className="w-7 h-7 rounded-full border-2 border-white" style={{ zIndex: 10 - i }} />
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 font-medium mb-1">Start at</p>
                    <p className="text-sm font-bold text-gray-900 mb-3">10:00 AM - 11:00 AM</p>
                    <button className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">View Detail</button>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-gray-100 hover:border-blue-100 hover:shadow-md hover:shadow-blue-50 transition-all group">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Design Handoff</h4>
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">Scheduled</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                      <Video className="w-3.5 h-3.5 text-green-500" />
                      Google Meet
                    </span>
                    <div className="flex -space-x-2">
                      {USERS.slice(2, 4).map((user, i) => (
                        <img key={user.id} src={user.avatarUrl} alt={user.name} className="w-7 h-7 rounded-full border-2 border-white" style={{ zIndex: 10 - i }} />
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 font-medium mb-1">Start at</p>
                    <p className="text-sm font-bold text-gray-900 mb-3">01:00 PM - 02:00 PM</p>
                    <button className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">View Detail</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

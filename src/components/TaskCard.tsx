import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { MoreHorizontal, Paperclip, MessageSquare, CheckSquare } from 'lucide-react';
import { Task } from '../data/mockData';
import { cn } from '../lib/utils';

interface TaskCardProps {
  key?: React.Key;
  task: Task;
  isOverlay?: boolean;
}

export function TaskCard({ task, isOverlay }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { type: 'Task', task } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  if (isDragging && !isOverlay) {
    return (
      <div
        ref={setNodeRef}
        style={{
          ...style,
          transform: `${style.transform} scale(1.02)`,
          boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
        }}
        className="bg-white p-4 rounded-xl border-2 border-blue-400 opacity-50 h-[200px] transition-transform duration-150"
      />
    );
  }

  return (
    <div
      ref={isOverlay ? undefined : setNodeRef}
      style={isOverlay ? {
        transform: 'scale(1.02)',
        boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
        cursor: 'grabbing'
      } : style}
      {...(isOverlay ? {} : attributes)}
      {...(isOverlay ? {} : listeners)}
      className={cn(
        "bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group relative",
        isOverlay ? "cursor-grabbing" : "cursor-grab active:cursor-grabbing"
      )}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex flex-wrap gap-1.5">
          {task.tags.map(tag => (
            <span key={tag} className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-600 border border-amber-100">
              {tag}
            </span>
          ))}
        </div>
        <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <h4 className="text-sm font-bold text-gray-900 mb-1.5 leading-tight group-hover:text-blue-600 transition-colors">{task.title}</h4>
      <p className="text-xs text-gray-500 mb-4 line-clamp-2 leading-relaxed">{task.description}</p>

      {task.subtasks.total > 0 && (
        <div className="flex items-center gap-2 mb-4">
          <CheckSquare className="w-3.5 h-3.5 text-gray-400" />
          <div className="flex-1 bg-gray-100 rounded-full h-1.5">
            <div 
              className="bg-blue-500 h-1.5 rounded-full transition-all duration-500" 
              style={{ width: `${(task.subtasks.completed / task.subtasks.total) * 100}%` }}
            ></div>
          </div>
          <span className="text-[10px] font-bold text-gray-500">{task.subtasks.completed}/{task.subtasks.total}</span>
        </div>
      )}

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
        <div className="flex -space-x-1.5">
          {task.assignees.slice(0, 3).map((user, i) => (
            <img 
              key={user.id} 
              src={user.avatarUrl} 
              alt={user.name} 
              className="w-6 h-6 rounded-full border-2 border-white shadow-sm" 
              style={{ zIndex: 10 - i }} 
            />
          ))}
          {task.assignees.length > 3 && (
            <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-600 shadow-sm z-0">
              +{task.assignees.length - 3}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5 text-gray-400">
          {task.commentsCount > 0 && (
            <div className="flex items-center gap-1 hover:text-blue-500 transition-colors">
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold">{task.commentsCount}</span>
            </div>
          )}
          {task.attachmentsCount > 0 && (
            <div className="flex items-center gap-1 hover:text-blue-500 transition-colors">
              <Paperclip className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold">{task.attachmentsCount}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

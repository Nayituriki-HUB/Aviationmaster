import React from 'react';
import { Icon } from './Icon';
import { LoadingSpinner } from './LoadingSpinner';

interface CourseViewerProps {
  courseName: string;
  content: string | null;
  isLoading: boolean;
  onClose: () => void;
}

const CLOSE_ICON_PATH = "M6.28 6.28a.75.75 0 00-1.06 1.06L10.94 12l-5.72 5.72a.75.75 0 101.06 1.06L12 13.06l5.72 5.72a.75.75 0 101.06-1.06L13.06 12l5.72-5.72a.75.75 0 00-1.06-1.06L12 10.94 6.28 6.28z";

export const CourseViewer: React.FC<CourseViewerProps> = ({ courseName, content, isLoading, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-40 animate-fade-in-fast">
      <div className="bg-slate-900 border-2 border-slate-700 rounded-xl shadow-2xl w-11/12 max-w-2xl h-[90vh] flex flex-col transform transition-all duration-300 ease-out scale-95 animate-pop-in">
        <header className="flex items-center justify-between p-4 border-b border-slate-700 flex-shrink-0">
          <h2 className="text-2xl font-bold text-cyan-400">{courseName}</h2>
          <button onClick={onClose} className="p-2 rounded-full text-slate-400 hover:bg-slate-700 transition-colors">
            <Icon path={CLOSE_ICON_PATH} className="w-6 h-6" />
          </button>
        </header>
        <main className="p-6 overflow-y-auto text-slate-300 leading-relaxed prose prose-invert prose-p:text-slate-300 prose-headings:text-white">
          {isLoading && <div className="flex justify-center items-center h-full"><LoadingSpinner message="Loading course materials..." /></div>}
          {!isLoading && content && <div dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }}></div>}
          {!isLoading && !content && <p>Could not load course content.</p>}
        </main>
        <footer className="p-4 border-t border-slate-700 flex-shrink-0">
            <button
                onClick={onClose}
                className="w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-cyan-500 transition-colors duration-200"
            >
                Close
            </button>
        </footer>
      </div>
    </div>
  );
};
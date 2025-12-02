'use client';

import React from 'react';
import { Viewer, Worker, SpecialZoomLevel } from '@react-pdf-viewer/core';
// We import the package.json from the installed pdfjs-dist to get the EXACT version
import packageJson from 'pdfjs-dist/package.json';

// Import core styles only (remove default-layout styles)
import '@react-pdf-viewer/core/lib/styles/index.css';

interface PDFViewerInteractiveProps {
  fileUrl: string;
}

const PDFViewerInteractive: React.FC<PDFViewerInteractiveProps> = ({ fileUrl }) => {
  const pdfjsVersion = packageJson.version;
  const workerUrl = `https://unpkg.com/pdfjs-dist@${pdfjsVersion}/build/pdf.worker.min.js`;

  return (
    <div className="h-full w-full">
      <Worker workerUrl={workerUrl}>
        <div 
          className="h-full w-full"
          // We apply specific styling here to remove the default 'gray' background of the PDF viewer
          // so it blends seamlessly with your white/dark UI
          style={{
            '--rpv-core__inner-pages-background-color': 'transparent',
            '--rpv-core__primary-background-color': 'transparent',
          } as React.CSSProperties}
        >
          <Viewer 
            fileUrl={fileUrl}
            // Removing 'plugins' prop removes the toolbar/sidebar entirely
            
            // SpecialZoomLevel.PageWidth makes it responsive and fit the container width
            // like a standard HTML page
            defaultScale={SpecialZoomLevel.PageWidth}
            
            theme={{
              theme: 'auto', // Will inherit light/dark from your parent usually, or we can force it
            }}
            
            // Render Error (Kept your existing beautiful error state)
            renderError={(error) => (
              <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-zinc-50 dark:bg-zinc-900">
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-full mb-4">
                  <svg className="h-8 w-8 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-zinc-900 dark:text-white mb-2">
                  Document Unavailable
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md">
                  We couldn't load the legislation file. It might be missing or there is a version mismatch.
                </p>
                <p className="text-xs text-zinc-400 mt-4 font-mono bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">
                  Using pdfjs-dist v{pdfjsVersion}
                </p>
              </div>
            )}
            
            // Render Loader (Kept your existing loader)
            renderLoader={(percentages) => (
              <div className="flex flex-col items-center justify-center h-full bg-white dark:bg-zinc-900">
                <div className="w-64 bg-zinc-200 rounded-full h-2.5 dark:bg-zinc-700 mb-4">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out" 
                    style={{ width: `${percentages}%` }}
                  ></div>
                </div>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                  Loading Document... {Math.round(percentages)}%
                </p>
              </div>
            )}
          />
        </div>
      </Worker>
    </div>
  );
};

export default PDFViewerInteractive;
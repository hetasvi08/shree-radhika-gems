/**
 * Loading skeleton components for admin dashboard
 * Provides visual feedback during data loading
 */

import React from 'react';

/**
 * Table skeleton loader
 */
export const TableSkeleton: React.FC<{ rows?: number; columns?: number }> = ({
  rows = 5,
  columns = 8
}) => {
  return (
    <div className="w-full animate-pulse">
      {/* Header */}
      <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {Array.from({ length: columns }).map((_, i) => (
          <div key={`header-${i}`} className="h-4 bg-gray-300 rounded"></div>
        ))}
      </div>

      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <div
          key={`row-${rowIdx}`}
          className="grid gap-4 mb-4 p-4 bg-white rounded-lg"
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {Array.from({ length: columns }).map((_, colIdx) => (
            <div key={`cell-${rowIdx}-${colIdx}`} className="h-4 bg-gray-200 rounded"></div>
          ))}
        </div>
      ))}
    </div>
  );
};

/**
 * Card skeleton loader
 */
export const CardSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={`card-skeleton-${i}`}
          className="bg-white rounded-lg p-6 shadow-sm animate-pulse"
        >
          <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
          <div className="h-12 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
        </div>
      ))}
    </div>
  );
};

/**
 * Form skeleton loader
 */
export const FormSkeleton: React.FC<{ sections?: number }> = ({ sections = 3 }) => {
  return (
    <div className="w-full animate-pulse space-y-8">
      {Array.from({ length: sections }).map((_, sIdx) => (
        <div key={`section-${sIdx}`} className="bg-white rounded-lg p-6 space-y-4">
          {/* Section title */}
          <div className="h-6 bg-gray-300 rounded w-1/4 mb-6"></div>

          {/* Form fields */}
          {Array.from({ length: 3 }).map((_, fIdx) => (
            <div key={`field-${sIdx}-${fIdx}`}>
              <div className="h-4 bg-gray-300 rounded w-1/6 mb-2"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

/**
 * List item skeleton loader
 */
export const ListItemSkeleton: React.FC<{ count?: number }> = ({ count = 5 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={`list-item-${i}`}
          className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm animate-pulse"
        >
          {/* Avatar/Image */}
          <div className="w-12 h-12 bg-gray-300 rounded-lg flex-shrink-0"></div>

          {/* Content */}
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <div className="w-8 h-8 bg-gray-200 rounded"></div>
            <div className="w-8 h-8 bg-gray-200 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * Chart skeleton loader
 */
export const ChartSkeleton: React.FC<{ height?: number }> = ({ height = 300 }) => {
  return (
    <div className="w-full bg-white rounded-lg p-6 animate-pulse" style={{ height: `${height}px` }}>
      <div className="h-full bg-gradient-to-br from-gray-100 to-gray-200 rounded flex items-center justify-center">
        <div className="text-center">
          <div className="h-6 bg-gray-300 rounded w-1/4 mx-auto mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
        </div>
      </div>
    </div>
  );
};

/**
 * Modal skeleton loader
 */
export const ModalSkeleton = () => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full mx-4 animate-pulse">
        {/* Header */}
        <div className="h-16 bg-gray-200 rounded-t-lg p-4 flex items-center justify-between">
          <div className="h-6 bg-gray-300 rounded w-1/4"></div>
          <div className="w-6 h-6 bg-gray-300 rounded"></div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={`modal-field-${i}`}>
              <div className="h-4 bg-gray-300 rounded w-1/6 mb-2"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="h-16 bg-gray-100 rounded-b-lg p-4 flex justify-end gap-2">
          <div className="w-24 h-10 bg-gray-300 rounded"></div>
          <div className="w-24 h-10 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  );
};

/**
 * Image upload skeleton loader
 */
export const ImageUploadSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={`image-skeleton-${i}`}
          className="aspect-square bg-gray-200 rounded-lg animate-pulse"
        ></div>
      ))}
    </div>
  );
};

/**
 * Breadcrumb skeleton loader
 */
export const BreadcrumbSkeleton = () => {
  return (
    <div className="flex gap-2 items-center animate-pulse mb-6">
      {Array.from({ length: 3 }).map((_, i) => (
        <React.Fragment key={`breadcrumb-${i}`}>
          <div className="h-4 bg-gray-300 rounded w-20"></div>
          {i < 2 && <div className="h-4 bg-gray-300 rounded w-4"></div>}
        </React.Fragment>
      ))}
    </div>
  );
};

/**
 * Header skeleton loader
 */
export const HeaderSkeleton = () => {
  return (
    <div className="mb-8 animate-pulse">
      <div className="h-10 bg-gray-300 rounded w-1/3 mb-2"></div>
      <div className="h-6 bg-gray-200 rounded w-1/2"></div>
    </div>
  );
};

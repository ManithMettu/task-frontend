/**
 * FileDropZone Component
 * 
 * Drag-and-drop file upload zone with click-to-select fallback.
 * Validates file size and provides visual feedback during drag operations.
 * 
 * Features:
 * - Drag and drop file upload
 * - Click to select files
 * - File size validation
 * - Visual drag feedback
 * - Error messages
 * 
 * @param onFiles - Callback when files are selected
 * @param accept - Accepted file types (default: images, pdf, doc, txt, zip)
 * @param maxSize - Maximum file size in bytes (default: 5MB)
 * @param className - Additional CSS classes
 * @param children - Custom content to display in drop zone
 */

import { useCallback, useState } from 'react';

interface FileDropZoneProps {
  onFiles: (files: File[]) => void;
  accept?: string;
  maxSize?: number;
  className?: string;
  children?: React.ReactNode;
}

export default function FileDropZone({
  onFiles,
  accept = 'image/*,.pdf,.doc,.docx,.txt,.zip',
  maxSize = 5 * 1024 * 1024, // 5MB
  className = '',
  children,
}: FileDropZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState('');

  /**
   * Process and validate selected files
   * Filters out files exceeding size limit
   */
  const processFiles = useCallback(
    (files: FileList | null) => {
      if (!files?.length) return;
      setError('');
      const valid: File[] = [];
      
      // Validate each file
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        if (f.size > maxSize) {
          setError(`"${f.name}" exceeds ${maxSize / 1024 / 1024}MB limit`);
          continue;
        }
        valid.push(f);
      }
      
      // Call callback with valid files
      if (valid.length) onFiles(valid);
    },
    [onFiles, maxSize]
  );

  /**
   * Handle file drop event
   */
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    processFiles(e.dataTransfer.files);
  };

  /**
   * Handle drag over event
   * Shows visual feedback when dragging over zone
   */
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  /**
   * Handle drag leave event
   * Removes visual feedback when leaving zone
   */
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  /**
   * Handle file input change
   * Processes files selected via click
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
    e.target.value = ''; // Reset input for re-selection
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`relative rounded-lg border-2 border-dashed transition ${
        isDragOver
          ? 'border-secondary bg-secondary/10'
          : 'border-slate-300 bg-slate-50 hover:border-slate-400'
      } ${className}`}
    >
      <input
        type="file"
        multiple
        accept={accept}
        onChange={handleChange}
        className="absolute inset-0 cursor-pointer opacity-0"
      />
      {children || (
        <div className="px-4 py-6 text-center text-sm text-slate-600">
          Drag and drop files here, or click to select
        </div>
      )}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}

import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, GripVertical } from 'lucide-react';
import type { UploadedImage } from '../types';
import { validateImageFile, createImagePreview, formatFileSize, compressImage, calculateTotalSize, MAX_ANSWER_IMAGES, MAX_ANSWER_SIZE_MB, MAX_IMAGE_SIZE_MB } from '../utils/imageUtils';

interface AnswerImageUploadProps {
  images: UploadedImage[];
  onImagesChange: (images: UploadedImage[]) => void;
}

export default function AnswerImageUpload({
  images,
  onImagesChange,
}: AnswerImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFiles = async (files: FileList) => {
    setIsProcessing(true);
    const fileArray = Array.from(files);
    const remainingSlots = MAX_ANSWER_IMAGES - images.length;
    const filesToProcess = fileArray.slice(0, remainingSlots);
    
    const newImages: UploadedImage[] = [];

    for (const file of filesToProcess) {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        alert(validation.error);
        continue;
      }

      try {
        let processedFile = file;
        // Compress if > 2MB
        if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
          processedFile = await compressImage(file, 0.8);
        }
        const preview = await createImagePreview(processedFile);
        newImages.push(preview);
      } catch (error) {
        console.error('Error processing file:', error);
        alert(`Failed to process ${file.name}`);
      }
    }

    const updatedImages = [...images, ...newImages];
    const totalSize = calculateTotalSize(updatedImages.map(img => img.file));
    
    if (totalSize > MAX_ANSWER_SIZE_MB * 1024 * 1024) {
      alert(`Total file size exceeds ${MAX_ANSWER_SIZE_MB}MB. Please remove some images.`);
      setIsProcessing(false);
      return;
    }

    onImagesChange(updatedImages);
    setIsProcessing(false);
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      await processFiles(files);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await processFiles(files);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = (id: string) => {
    onImagesChange(images.filter((img) => img.id !== id));
  };

  const moveImage = (fromIndex: number, toIndex: number) => {
    const newImages = [...images];
    const [removed] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, removed);
    onImagesChange(newImages);
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOverItem = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null) return;
    if (draggedIndex !== index) {
      moveImage(draggedIndex, index);
      setDraggedIndex(index);
    }
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const totalSize = calculateTotalSize(images.map(img => img.file));
  const sizePercentage = (totalSize / (MAX_ANSWER_SIZE_MB * 1024 * 1024)) * 100;

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Upload Answer Images (Max {MAX_ANSWER_IMAGES} pages)
        </label>
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-300 hover:border-gray-400'
          } ${isProcessing ? 'opacity-50 cursor-wait' : 'cursor-pointer'}`}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,.pdf"
            onChange={handleFileSelect}
            className="hidden"
            disabled={isProcessing || images.length >= MAX_ANSWER_IMAGES}
          />
          {isProcessing ? (
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mb-2"></div>
              <p className="text-sm text-gray-600">Processing...</p>
            </div>
          ) : (
            <>
              <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-sm text-gray-600 mb-2">
                Drag images here or click to select
              </p>
              <p className="text-xs text-gray-500">
                JPG, PNG, PDF, iPhone images • Max {MAX_ANSWER_IMAGES} pages • {MAX_ANSWER_SIZE_MB}MB total
              </p>
            </>
          )}
        </div>
      </div>

      {images.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              {images.length} {images.length === 1 ? 'page' : 'pages'} selected
            </p>
            <p className="text-sm text-gray-600">
              {formatFileSize(totalSize)} / {MAX_ANSWER_SIZE_MB}MB
            </p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all"
              style={{ width: `${Math.min(sizePercentage, 100)}%` }}
            />
          </div>
          <div className="space-y-2">
            {images.map((img, index) => (
              <div
                key={img.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOverItem(e, index)}
                onDragEnd={handleDragEnd}
                className="flex items-center gap-4 p-3 bg-white border border-gray-200 rounded-lg hover:border-primary-300 transition-colors cursor-move"
              >
                <GripVertical className="h-5 w-5 text-gray-400" />
                <div className="flex-1 flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                    {img.file.type === 'application/pdf' ? (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="h-6 w-6 text-gray-400" />
                      </div>
                    ) : (
                      <img
                        src={img.preview}
                        alt={img.file.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      Page {index + 1}: {img.file.name}
                    </p>
                    <p className="text-xs text-gray-500">{formatFileSize(img.file.size)}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeImage(img.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


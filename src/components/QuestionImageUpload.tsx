import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import type { UploadedImage } from '../types';
import { validateImageFile, createImagePreview, formatFileSize, compressImage, MAX_QUESTION_IMAGES, MAX_IMAGE_SIZE_MB } from '../utils/imageUtils';

interface QuestionImageUploadProps {
  images: UploadedImage[];
  questionNumber: string;
  onImagesChange: (images: UploadedImage[]) => void;
  onQuestionNumberChange: (questionNumber: string) => void;
}

export default function QuestionImageUpload({
  images,
  questionNumber,
  onImagesChange,
  onQuestionNumberChange,
}: QuestionImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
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
    const newImages: UploadedImage[] = [];

    for (const file of fileArray.slice(0, MAX_QUESTION_IMAGES - images.length)) {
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

    onImagesChange([...images, ...newImages]);
    setIsProcessing(false);
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      await processFiles(files);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await processFiles(files);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = (id: string) => {
    onImagesChange(images.filter((img) => img.id !== id));
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Question Number <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={questionNumber}
          onChange={(e) => onQuestionNumberChange(e.target.value)}
          placeholder="e.g., Q1, Q2a, Q3b"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          Specify which question number is in the uploaded image(s) so the vision model can identify it correctly.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Upload Question Images (Max {MAX_QUESTION_IMAGES})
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
            disabled={isProcessing || images.length >= MAX_QUESTION_IMAGES}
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
                JPG, PNG, PDF, iPhone images • Max {MAX_QUESTION_IMAGES} images • 10MB per image
              </p>
            </>
          )}
        </div>
      </div>

      {images.length > 0 && (
        <div>
          <p className="text-sm text-gray-600 mb-2">
            {images.length} {images.length === 1 ? 'image' : 'images'} selected
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img) => (
              <div key={img.id} className="relative group">
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  {img.file.type === 'application/pdf' ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="h-12 w-12 text-gray-400" />
                    </div>
                  ) : (
                    <img
                      src={img.preview}
                      alt={img.file.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <button
                  onClick={() => removeImage(img.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="h-4 w-4" />
                </button>
                <p className="text-xs text-gray-600 mt-1 truncate">{img.file.name}</p>
                <p className="text-xs text-gray-400">{formatFileSize(img.file.size)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


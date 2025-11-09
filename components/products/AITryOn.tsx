'use client';

import { useState, useRef } from 'react';
import { Sparkles, Upload, X, Loader2, Download } from 'lucide-react';
import { Product } from '@/types';
import toast from 'react-hot-toast';

interface AITryOnProps {
  product: Product;
}

export default function AITryOn({ product }: AITryOnProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [userImage, setUserImage] = useState<File | null>(null);
  const [userImagePreview, setUserImagePreview] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultImage, setResultImage] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error('Image size must be less than 10MB');
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file');
        return;
      }

      setUserImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTryOn = async () => {
    if (!userImage) {
      toast.error('Please upload your photo first');
      return;
    }

    setIsProcessing(true);
    setResultImage('');

    try {
      const formData = new FormData();
      formData.append('userImage', userImage);
      formData.append('productImage', product.images[0]);
      formData.append('productId', product.id);
      formData.append('category', product.subcategory || product.category);

      const response = await fetch('/api/try-on', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Try-on failed');
      }

      const data = await response.json();

      if (data.success && data.resultImage) {
        setResultImage(data.resultImage);
        toast.success('Try-on complete! See how it looks on you!');
      } else {
        throw new Error(data.error || 'Try-on failed');
      }
    } catch (error: any) {
      console.error('Try-on error:', error);
      toast.error(error.message || 'Failed to process try-on. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setUserImage(null);
    setUserImagePreview('');
    setResultImage('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.href = resultImage;
      link.download = `tryon-${product.id}-${Date.now()}.png`;
      link.click();
      toast.success('Image downloaded!');
    }
  };

  return (
    <>
      {/* Try-On Button */}
      <div className="mb-12 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="text-secondary" size={24} />
              <h2 className="text-2xl font-bold">AI Virtual Try-On</h2>
            </div>
            <p className="text-gray-600">
              See how this item looks on you before buying! Upload your photo and try it virtually.
            </p>
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="btn-primary flex items-center gap-2 whitespace-nowrap"
          >
            <Sparkles size={20} />
            Try It On
          </button>
        </div>
      </div>

      {/* Try-On Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="text-secondary" size={24} />
                <h3 className="text-xl font-bold">AI Virtual Try-On</h3>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleReset();
                }}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Upload Section */}
                <div>
                  <h4 className="font-semibold mb-3">Step 1: Upload Your Photo</h4>
                  {!userImagePreview ? (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-secondary transition-colors"
                    >
                      <Upload className="mx-auto mb-3 text-gray-400" size={48} />
                      <p className="font-semibold mb-1">Click to upload your photo</p>
                      <p className="text-sm text-gray-500">
                        PNG, JPG up to 10MB
                        <br />
                        Best results with full-body photos
                      </p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                    </div>
                  ) : (
                    <div className="relative">
                      <img
                        src={userImagePreview}
                        alt="Your photo"
                        className="w-full rounded-lg"
                      />
                      <button
                        onClick={handleReset}
                        className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Product Image */}
                <div>
                  <h4 className="font-semibold mb-3">Step 2: Product to Try</h4>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full rounded-lg mb-3"
                    />
                    <h5 className="font-semibold">{product.name}</h5>
                  </div>
                </div>
              </div>

              {/* Try-On Button */}
              {userImage && !resultImage && (
                <div className="mb-6">
                  <button
                    onClick={handleTryOn}
                    disabled={isProcessing}
                    className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Processing... This may take 30-60 seconds
                      </>
                    ) : (
                      <>
                        <Sparkles size={20} />
                        Generate Try-On
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Result */}
              {resultImage && (
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-bold">Your Virtual Try-On Result</h4>
                    <div className="flex gap-2">
                      <button
                        onClick={handleDownload}
                        className="btn-secondary flex items-center gap-2"
                      >
                        <Download size={18} />
                        Download
                      </button>
                      <button onClick={handleReset} className="btn-secondary">
                        Try Again
                      </button>
                    </div>
                  </div>
                  <img
                    src={resultImage}
                    alt="Try-on result"
                    className="w-full rounded-lg shadow-lg"
                  />
                  <p className="text-sm text-gray-500 mt-4 text-center">
                    Like what you see? Add this item to your cart!
                  </p>
                </div>
              )}

              {/* Tips */}
              <div className="bg-blue-50 rounded-lg p-4 mt-6">
                <h5 className="font-semibold mb-2">Tips for Best Results:</h5>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Use a well-lit, clear photo of yourself</li>
                  <li>• Stand straight facing the camera</li>
                  <li>• Wear form-fitting clothes for better accuracy</li>
                  <li>• Full-body photos work best for dresses and full outfits</li>
                  <li>• Upper body photos work well for tops and jackets</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

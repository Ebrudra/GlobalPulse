import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Upload, Download, Image as ImageIcon } from "lucide-react";

interface CompressedImage {
  original: File;
  compressed: string;
  originalSize: number;
  compressedSize: number;
  compressionRatio: number;
}

interface ImageCompressorProps {
  embedded?: boolean;
}

export function ImageCompressor({ embedded = false }: ImageCompressorProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [compressedImage, setCompressedImage] = useState<CompressedImage | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [quality, setQuality] = useState([80]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setCompressedImage(null);
    }
  };

  const compressImage = async () => {
    if (!selectedFile) return;

    setIsCompressing(true);
    
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        
        ctx?.drawImage(img, 0, 0);
        
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality[0] / 100);
        
        // Calculate compressed size (approximate)
        const compressedSize = Math.round((compressedDataUrl.length * 3) / 4);
        const compressionRatio = Math.round(((selectedFile.size - compressedSize) / selectedFile.size) * 100);
        
        setCompressedImage({
          original: selectedFile,
          compressed: compressedDataUrl,
          originalSize: selectedFile.size,
          compressedSize,
          compressionRatio,
        });
        
        setIsCompressing(false);
      };
      
      img.src = URL.createObjectURL(selectedFile);
    } catch (error) {
      console.error('Compression failed:', error);
      setIsCompressing(false);
    }
  };

  const downloadCompressed = () => {
    if (!compressedImage) return;
    
    const link = document.createElement('a');
    link.download = `compressed_${compressedImage.original.name}`;
    link.href = compressedImage.compressed;
    link.click();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const content = (
    <div className="space-y-4">
      {/* File Upload */}
      <div className="space-y-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        {!selectedFile ? (
          <div 
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-brand-accent transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-sm text-brand-secondary mb-2">Drop images here or</p>
            <Button variant="ghost" size="sm" className="text-brand-accent hover:underline">
              Browse Files
            </Button>
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <ImageIcon className="h-8 w-8 text-brand-accent" />
              <div className="flex-1">
                <p className="font-medium text-sm">{selectedFile.name}</p>
                <p className="text-xs text-brand-secondary">
                  {formatFileSize(selectedFile.size)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quality Slider */}
      {selectedFile && (
        <div className="space-y-2">
          <Label className="text-sm font-medium">
            Quality: {quality[0]}%
          </Label>
          <Slider
            value={quality}
            onValueChange={setQuality}
            max={100}
            min={10}
            step={5}
            className="w-full"
          />
        </div>
      )}

      {/* Compress Button */}
      {selectedFile && !compressedImage && (
        <Button 
          onClick={compressImage} 
          disabled={isCompressing}
          className="w-full bg-brand-accent hover:bg-brand-accent/90"
        >
          {isCompressing ? 'Compressing...' : 'Compress Image'}
        </Button>
      )}

      {/* Compression Progress */}
      {isCompressing && (
        <div className="space-y-2">
          <Label className="text-sm">Compressing image...</Label>
          <Progress value={65} className="w-full" />
        </div>
      )}

      {/* Results */}
      {compressedImage && (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-2">Compression Complete!</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Original Size</p>
                <p className="font-medium">{formatFileSize(compressedImage.originalSize)}</p>
              </div>
              <div>
                <p className="text-gray-600">Compressed Size</p>
                <p className="font-medium">{formatFileSize(compressedImage.compressedSize)}</p>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-green-200">
              <p className="text-green-800">
                <span className="font-semibold">{compressedImage.compressionRatio}%</span> size reduction
              </p>
            </div>
          </div>

          <Button 
            onClick={downloadCompressed}
            className="w-full"
            variant="outline"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Compressed Image
          </Button>

          <Button 
            onClick={() => {
              setSelectedFile(null);
              setCompressedImage(null);
              if (fileInputRef.current) {
                fileInputRef.current.value = '';
              }
            }}
            variant="ghost"
            className="w-full"
          >
            Compress Another Image
          </Button>
        </div>
      )}
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
            <i className="fas fa-compress-alt text-white text-sm"></i>
          </div>
          <span>Image Compressor</span>
        </CardTitle>
      </CardHeader>
      <CardContent>{content}</CardContent>
    </Card>
  );
}

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Check, AlertCircle, X } from 'lucide-react';

const FileUpload = ({ onUploadSuccess }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, uploading, success, error
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    validateAndSetFile(droppedFile);
  };

  const validateAndSetFile = (selectedFile) => {
    if (!selectedFile) return;
    const validTypes = ['.csv', '.xlsx', '.xls', '.pdf', '.txt', '.json'];
    const extension = selectedFile.name.substring(selectedFile.name.lastIndexOf('.')).toLowerCase();
    
    if (validTypes.includes(extension)) {
      setFile(selectedFile);
      setStatus('idle');
    } else {
      alert('Please upload a supported format (CSV, Excel, PDF, TXT, or JSON).');
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setStatus('uploading');
    
    // Create form data
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/api/upload-dataset', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        setStatus('success');
        setTimeout(() => {
          onUploadSuccess(result);
        }, 1500);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Upload failed:', error);
      setStatus('error');
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-3xl p-12 transition-all duration-300 flex flex-col items-center justify-center gap-4 ${
          isDragging ? 'border-emerald-600 bg-emerald-600/5' : 'border-panel-border bg-panel'
        }`}
      >
        <div className={`p-6 rounded-full ${isDragging ? 'bg-emerald-600/20 text-emerald-600' : 'bg-gray-500/10 text-gray-500'}`}>
          <Upload size={48} className={isDragging ? 'animate-bounce' : ''} />
        </div>

        <div className="text-center">
          <p className="text-xl font-bold mb-2">
            {file ? file.name : 'Drop your intelligence documents here'}
          </p>
          <p className="text-sm text-gray-500 font-bold">Supports CSV, Excel, PDF, TXT, JSON (max 20MB)</p>
        </div>

        <input 
          type="file" 
          hidden 
          ref={fileInputRef} 
          onChange={(e) => validateAndSetFile(e.target.files[0])}
          accept=".csv,.xlsx,.xls,.pdf,.txt,.json"
        />

        {!file ? (
          <button 
            onClick={() => fileInputRef.current.click()}
            className="neon-button mt-4"
          >
            Select from Device
          </button>
        ) : (
          <div className="flex gap-4 mt-6">
            <button 
              onClick={handleUpload}
              disabled={status === 'uploading'}
              className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-black hover:shadow-lg hover:shadow-emerald-600/30 transition-all disabled:opacity-50 uppercase text-xs tracking-widest"
            >
              {status === 'uploading' ? 'Generating Risk Profile...' : 'Generate Risk Profile'}
            </button>
            <button 
              onClick={() => {setFile(null); setStatus('idle');}}
              className="p-3 text-gray-400 hover:text-emerald-500 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        )}

        <AnimatePresence>
          {status === 'success' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-background/90 z-10 rounded-3xl flex flex-col items-center justify-center text-emerald-500"
            >
              <Check size={64} className="mb-4" />
              <p className="text-xl font-black uppercase tracking-widest text-center px-4">Dataset uploaded successfully</p>
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-background/90 z-10 rounded-3xl flex flex-col items-center justify-center text-emerald-500"
            >
              <AlertCircle size={64} className="mb-4" />
              <p className="text-xl font-bold">Upload Failed</p>
              <button onClick={() => setStatus('idle')} className="mt-4 text-sm underline">Try Again</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FileUpload;

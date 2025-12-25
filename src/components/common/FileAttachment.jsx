import { useState, useRef } from 'react';
import { Upload, X, FileText, Image, File, Download, Eye, Trash2, Paperclip } from 'lucide-react';

export default function FileAttachment({
    files = [],
    onChange,
    maxFiles = 10,
    maxSize = 10 * 1024 * 1024, // 10MB default
    acceptedTypes = '.pdf,.doc,.docx,.xls,.xlsx,.txt,.png,.jpg,.jpeg,.gif,.zip',
    disabled = false
}) {
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef(null);

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const getFileIcon = (type) => {
        if (type?.startsWith('image/')) return <Image className="w-5 h-5 text-emerald-500" />;
        if (type?.includes('pdf')) return <FileText className="w-5 h-5 text-red-500" />;
        if (type?.includes('word') || type?.includes('document')) return <FileText className="w-5 h-5 text-blue-500" />;
        if (type?.includes('excel') || type?.includes('spreadsheet')) return <FileText className="w-5 h-5 text-green-500" />;
        return <File className="w-5 h-5 text-slate-500" />;
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const processFiles = (fileList) => {
        const newFiles = Array.from(fileList);
        const validFiles = [];

        newFiles.forEach(file => {
            // Check file size
            if (file.size > maxSize) {
                alert(`File "${file.name}" exceeds the maximum size of ${formatFileSize(maxSize)}`);
                return;
            }

            // Create file object with metadata
            const fileData = {
                id: crypto.randomUUID(),
                name: file.name,
                size: file.size,
                type: file.type,
                uploadedAt: new Date().toISOString(),
                // Store as base64 for demo purposes (in production, upload to server)
                file: file,
                preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null
            };

            validFiles.push(fileData);
        });

        // Check max files limit
        const totalFiles = files.length + validFiles.length;
        if (totalFiles > maxFiles) {
            alert(`Maximum ${maxFiles} files allowed`);
            return;
        }

        if (validFiles.length > 0) {
            onChange([...files, ...validFiles]);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (disabled) return;

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processFiles(e.dataTransfer.files);
        }
    };

    const handleFileInput = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            processFiles(e.target.files);
        }
        // Reset input
        e.target.value = '';
    };

    const handleRemoveFile = (fileId) => {
        const updatedFiles = files.filter(f => f.id !== fileId);
        // Revoke object URL to prevent memory leaks
        const removedFile = files.find(f => f.id === fileId);
        if (removedFile?.preview) {
            URL.revokeObjectURL(removedFile.preview);
        }
        onChange(updatedFiles);
    };

    const handlePreview = (file) => {
        if (file.preview) {
            window.open(file.preview, '_blank');
        } else if (file.file) {
            const url = URL.createObjectURL(file.file);
            window.open(url, '_blank');
        }
    };

    const handleDownload = (file) => {
        if (file.file) {
            const url = URL.createObjectURL(file.file);
            const link = document.createElement('a');
            link.href = url;
            link.download = file.name;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }
    };

    return (
        <div className="space-y-3">
            {/* Drop Zone */}
            <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => !disabled && fileInputRef.current?.click()}
                className={`
                    relative border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer
                    ${dragActive
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-slate-300 hover:border-primary-400 hover:bg-slate-50'
                    }
                    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                `}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={acceptedTypes}
                    onChange={handleFileInput}
                    className="hidden"
                    disabled={disabled}
                />

                <div className="flex flex-col items-center gap-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${dragActive ? 'bg-primary-100' : 'bg-slate-100'}`}>
                        <Upload className={`w-6 h-6 ${dragActive ? 'text-primary-600' : 'text-slate-400'}`} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-600">
                            <span className="text-primary-600 font-medium">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                            PDF, DOC, XLS, Images up to {formatFileSize(maxSize)} • Max {maxFiles} files
                        </p>
                    </div>
                </div>
            </div>

            {/* File List */}
            {files.length > 0 && (
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <Paperclip className="w-4 h-4" />
                        <span>Attached Files ({files.length})</span>
                    </div>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                        {files.map((file) => (
                            <div
                                key={file.id}
                                className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200 group hover:bg-slate-100 transition-colors"
                            >
                                {/* File Icon / Preview */}
                                <div className="flex-shrink-0">
                                    {file.preview ? (
                                        <img
                                            src={file.preview}
                                            alt={file.name}
                                            className="w-10 h-10 rounded object-cover"
                                        />
                                    ) : (
                                        <div className="w-10 h-10 bg-white rounded flex items-center justify-center border border-slate-200">
                                            {getFileIcon(file.type)}
                                        </div>
                                    )}
                                </div>

                                {/* File Info */}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-900 truncate">
                                        {file.name}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {formatFileSize(file.size)} • {new Date(file.uploadedAt).toLocaleDateString()}
                                    </p>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handlePreview(file);
                                        }}
                                        className="p-1.5 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                                        title="Preview"
                                    >
                                        <Eye className="w-4 h-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDownload(file);
                                        }}
                                        className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors"
                                        title="Download"
                                    >
                                        <Download className="w-4 h-4" />
                                    </button>
                                    {!disabled && (
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleRemoveFile(file.id);
                                            }}
                                            className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                            title="Remove"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

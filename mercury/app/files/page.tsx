// import Sidebar from "@/components/sidebar"

// export default function FilesPage() {
//   return (
//     <div className="flex h-screen bg-gray-50">
//       <Sidebar />
//       <div className="flex-1 flex items-center justify-center">
//         <div className="text-center">
//           <h1 className="text-3xl font-light text-gray-900 mb-4">Files</h1>
//           <p className="text-gray-600">Manage your uploaded files and documents.</p>
//         </div>
//       </div>
//     </div>
//   )
// }


"use client";
import Sidebar from "@/components/sidebar";
import { useState } from "react";
import {
  Upload,
  File,
  Image,
  FileText,
  Trash2,
  Download,
  Eye,
  Search,
  Filter,
  Grid,
  List,
  X,
} from "lucide-react";

interface FileItem {
  id: string;
  name: string;
  type: "pdf" | "image" | "text" | "other";
  size: string;
  uploadDate: string;
  thumbnail?: string;
}

export default function FilesPage() {
  const [files, setFiles] = useState<FileItem[]>([
    {
      id: "1",
      name: "Research_Paper.pdf",
      type: "pdf",
      size: "2.4 MB",
      uploadDate: "2024-08-28",
      thumbnail: "/api/placeholder/150/200",
    },
    {
      id: "2",
      name: "Screenshot_2024.png",
      type: "image",
      size: "1.2 MB",
      uploadDate: "2024-08-27",
      thumbnail: "/api/placeholder/150/200",
    },
    {
      id: "3",
      name: "Meeting_Notes.txt",
      type: "text",
      size: "45 KB",
      uploadDate: "2024-08-26",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const getFileIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FileText className="w-5 h-5 text-red-500" />;
      case "image":
        return <Image className="w-5 h-5 text-blue-500" />;
      case "text":
        return <File className="w-5 h-5 text-gray-500" />;
      default:
        return <File className="w-5 h-5 text-gray-500" />;
    }
  };

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFileSelection = (fileId: string) => {
    setSelectedFiles((prev) =>
      prev.includes(fileId)
        ? prev.filter((id) => id !== fileId)
        : [...prev, fileId]
    );
  };

  const deleteSelectedFiles = () => {
    setFiles((prev) => prev.filter((file) => !selectedFiles.includes(file.id)));
    setSelectedFiles([]);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-8">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Files
            </h1>
            <p className="text-gray-500 mt-2">
              Manage your uploaded files and documents easily.
            </p>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between mb-8 bg-white/70 backdrop-blur-lg border border-gray-200 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search files..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-gray-100 border border-gray-300 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                />
              </div>

              {/* Filter */}
              <button className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 rounded-xl px-3 py-2 text-sm transition-colors">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
            </div>

            <div className="flex items-center space-x-3">
              {/* View Toggle */}
              <div className="flex items-center bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg ${
                    viewMode === "grid"
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-200"
                  } transition-colors`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg ${
                    viewMode === "list"
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-200"
                  } transition-colors`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Upload Button */}
              <button
                onClick={() => setShowUploadModal(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl px-5 py-2 text-sm font-medium shadow-md transition-transform hover:scale-105"
              >
                <Upload className="w-4 h-4" />
                <span>Upload</span>
              </button>
            </div>
          </div>

          {/* Selected Files Actions */}
          {selectedFiles.length > 0 && (
            <div className="mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-700 font-medium">
                  {selectedFiles.length} file
                  {selectedFiles.length > 1 ? "s" : ""} selected
                </span>
                <div className="flex items-center space-x-3">
                  <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-black transition-colors">
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                  <button
                    onClick={deleteSelectedFiles}
                    className="flex items-center space-x-2 text-sm text-red-500 hover:text-red-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Files Grid/List */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer group"
                >
                  {/* File Thumbnail/Icon */}
                  <div className="relative mb-3">
                    {file.thumbnail ? (
                      <div className="w-full h-32 bg-gray-100 rounded-xl overflow-hidden">
                        <img
                          src={file.thumbnail}
                          alt={file.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-32 bg-gray-100 rounded-xl flex items-center justify-center">
                        {getFileIcon(file.type)}
                      </div>
                    )}

                    {/* Selection Checkbox */}
                    <div className="absolute top-2 left-2">
                      <input
                        type="checkbox"
                        checked={selectedFiles.includes(file.id)}
                        onChange={() => toggleFileSelection(file.id)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      />
                    </div>

                    {/* Action Buttons */}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                      <button className="p-1 bg-white/80 rounded-lg hover:bg-blue-100 shadow">
                        <Eye className="w-3 h-3" />
                      </button>
                      <button className="p-1 bg-white/80 rounded-lg hover:bg-blue-100 shadow">
                        <Download className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* File Info */}
                  <div>
                    <h3 className="font-medium text-sm truncate mb-1">
                      {file.name}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{file.size}</span>
                      <span>
                        {new Date(file.uploadDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
              {/* List Header */}
              <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-200 text-sm font-semibold text-gray-600 bg-gray-50">
                <div className="col-span-1">
                  <input
                    type="checkbox"
                    checked={
                      selectedFiles.length === filteredFiles.length &&
                      filteredFiles.length > 0
                    }
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedFiles(filteredFiles.map((f) => f.id));
                      } else {
                        setSelectedFiles([]);
                      }
                    }}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                  />
                </div>
                <div className="col-span-5">Name</div>
                <div className="col-span-2">Size</div>
                <div className="col-span-2">Date</div>
                <div className="col-span-2">Actions</div>
              </div>

              {/* List Items */}
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  className="grid grid-cols-12 gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <div className="col-span-1">
                    <input
                      type="checkbox"
                      checked={selectedFiles.includes(file.id)}
                      onChange={() => toggleFileSelection(file.id)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                  </div>
                  <div className="col-span-5 flex items-center space-x-3">
                    {getFileIcon(file.type)}
                    <span className="text-sm font-medium truncate">
                      {file.name}
                    </span>
                  </div>
                  <div className="col-span-2 text-sm text-gray-500">
                    {file.size}
                  </div>
                  <div className="col-span-2 text-sm text-gray-500">
                    {new Date(file.uploadDate).toLocaleDateString()}
                  </div>
                  <div className="col-span-2 flex items-center space-x-2">
                    <button className="p-1 hover:bg-blue-50 rounded-lg">
                      <Eye className="w-4 h-4 text-gray-500 hover:text-blue-600" />
                    </button>
                    <button className="p-1 hover:bg-blue-50 rounded-lg">
                      <Download className="w-4 h-4 text-gray-500 hover:text-blue-600" />
                    </button>
                    <button className="p-1 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4 text-gray-500 hover:text-red-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {filteredFiles.length === 0 && (
            <div className="text-center py-16">
              <File className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                No files found
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm
                  ? "No files match your search criteria."
                  : "Upload your first file to get started."}
              </p>
              {!searchTerm && (
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium shadow-md transition-transform hover:scale-105"
                >
                  Upload Files
                </button>
              )}
            </div>
          )}

          {/* Upload Modal */}
          {showUploadModal && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div className="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fade-in-up">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Upload Files</h2>
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="text-gray-400 hover:text-gray-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Upload Area */}
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors cursor-pointer bg-gray-50">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-400">
                    PDF, PNG, JPG, TXT up to 10MB
                  </p>
                </div>

                {/* Upload Button */}
                <div className="mt-6 flex items-center justify-end space-x-3">
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="px-4 py-2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-xl font-medium shadow-md transition-transform hover:scale-105">
                    Upload
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
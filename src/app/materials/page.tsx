"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { Download, Upload, FileText, Loader2, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";

type Material = {
    name: string;
    url: string;
    size: number;
    uploadedAt: string;
};

export default function MaterialsPage() {
    const { user, loading: authLoading } = useAuth();
    const [materials, setMaterials] = useState<Material[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    const fetchMaterials = async () => {
        try {
            const res = await fetch("/api/materials");
            const data = await res.json();
            if (data.files) {
                setMaterials(data.files);
            }
        } catch (error) {
            console.error("Failed to fetch materials", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMaterials();
    }, []);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        const file = e.target.files[0];
        const formData = new FormData();
        formData.append("file", file);

        setUploading(true);
        try {
            const res = await fetch("/api/materials", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (data.success) {
                // Refresh list
                await fetchMaterials();
            } else {
                alert("Failed to upload: " + data.error);
            }
        } catch (error) {
            alert("Error uploading file.");
            console.error(error);
        } finally {
            setUploading(false);
            // Reset input
            if (e.target) e.target.value = '';
        }
    };

    const handleDelete = async (filename: string) => {
        if (!confirm(`Are you sure you want to delete ${filename}?`)) return;

        try {
            const res = await fetch(`/api/materials?file=${encodeURIComponent(filename)}`, {
                method: "DELETE",
            });
            const data = await res.json();
            if (data.success) {
                await fetchMaterials();
            } else {
                alert("Failed to delete: " + data.error);
            }
        } catch (error) {
            alert("Error deleting file.");
            console.error(error);
        }
    };

    const formatSize = (bytes: number) => {
        if (bytes === 0) return "0 B";
        const k = 1024;
        const sizes = ["B", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    };

    if (authLoading) return null;

    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-outfit font-bold text-text-primary mb-2 flex items-center gap-3">
                        <FileText className="w-8 h-8 text-accent-crimson" />
                        Study Materials
                    </h1>
                    <p className="text-text-muted font-plus-jakarta">
                        Download exclusive guides, cheat sheets, and data architectures.
                    </p>
                </div>

                {/* Admin Upload Button */}
                {user?.role === "admin" && (
                    <div className="relative">
                        <input
                            type="file"
                            id="material-upload"
                            className="hidden"
                            onChange={handleFileUpload}
                            disabled={uploading}
                        />
                        <Button
                            asChild
                            disabled={uploading}
                            className="bg-accent-crimson hover:bg-red-700 text-white font-plus-jakarta cursor-pointer"
                        >
                            <label htmlFor="material-upload">
                                {uploading ? (
                                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Uploading...</>
                                ) : (
                                    <><Upload className="w-4 h-4 mr-2" /> Upload Material</>
                                )}
                            </label>
                        </Button>
                    </div>
                )}
            </div>

            <div className="bg-bg-secondary border border-border-light rounded-xl overflow-hidden shadow-sm">
                {loading ? (
                    <div className="flex justify-center items-center p-12">
                        <Loader2 className="w-8 h-8 text-text-muted animate-spin" />
                    </div>
                ) : materials.length === 0 ? (
                    <div className="text-center p-12 border-t border-border-light">
                        <FileText className="w-12 h-12 text-text-muted/30 mx-auto mb-4" />
                        <h3 className="text-lg font-outfit font-bold text-text-primary mb-1">No Materials Yet</h3>
                        <p className="text-text-muted text-sm font-plus-jakarta">
                            Check back later for new study guides.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-border-light">
                        {materials.map((file) => (
                            <div key={file.name} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 hover:bg-bg-tertiary transition-colors group">
                                <div className="flex items-start gap-3 mb-3 sm:mb-0">
                                    <div className="p-2 bg-red-50 text-accent-crimson rounded-lg shrink-0 group-hover:bg-red-100 transition-colors">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-outfit font-bold text-text-primary group-hover:text-accent-crimson transition-colors line-clamp-1">
                                            {file.name}
                                        </h3>
                                        <div className="flex items-center gap-3 text-xs text-text-muted font-plus-jakarta mt-1">
                                            <span>{formatSize(file.size)}</span>
                                            <span>•</span>
                                            <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-2 mt-2 sm:mt-0 w-full sm:w-auto">
                                    {user?.role === "admin" && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                            onClick={() => handleDelete(file.name)}
                                        >
                                            <Trash className="w-4 h-4 mr-2" />
                                            Delete
                                        </Button>
                                    )}
                                    <Button asChild variant="outline" size="sm" className="w-full sm:w-auto font-plus-jakarta">
                                        <a href={file.url} download={file.name} target="_blank" rel="noopener noreferrer">
                                            <Download className="w-4 h-4 mr-2" />
                                            Download
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

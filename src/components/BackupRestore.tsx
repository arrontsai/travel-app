import React, { useRef } from 'react';
import { Download, Upload, FileJson, AlertCircle } from 'lucide-react';

const BackupRestore: React.FC = () => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleExport = () => {
        try {
            // Get all travel-app related data from localStorage
            const data: Record<string, any> = {};
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && (key.startsWith('travel-app-') || key.startsWith('weather_cache_'))) {
                    data[key] = JSON.parse(localStorage.getItem(key) || 'null');
                }
            }

            // Create blob and download
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `travel-backup-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Export failed:', error);
            alert('匯出失敗，請稍後再試');
        }
    };

    const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const content = e.target?.result as string;
                const data = JSON.parse(content);

                // Validate basic structure
                if (typeof data !== 'object') {
                    throw new Error('Invalid backup file format');
                }

                if (confirm('確定要匯入此備份嗎？這將會覆蓋目前的資料。')) {
                    // Clear existing app data
                    const keysToRemove = [];
                    for (let i = 0; i < localStorage.length; i++) {
                        const key = localStorage.key(i);
                        if (key && (key.startsWith('travel-app-') || key.startsWith('weather_cache_'))) {
                            keysToRemove.push(key);
                        }
                    }
                    keysToRemove.forEach(key => localStorage.removeItem(key));

                    // Restore data
                    Object.entries(data).forEach(([key, value]) => {
                        localStorage.setItem(key, JSON.stringify(value));
                    });

                    alert('匯入成功！頁面將重新整理。');
                    window.location.reload();
                }
            } catch (error) {
                console.error('Import failed:', error);
                alert('匯入失敗：檔案格式錯誤');
            }

            // Reset input
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        };
        reader.readAsText(file);
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
            <div className="flex items-center space-x-3 mb-2">
                <div className="bg-indigo-50 p-2 rounded-xl">
                    <FileJson className="text-indigo-500" size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-800">資料備份與還原</h3>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start space-x-2">
                <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-amber-700">
                    資料儲存在您的裝置中。若要更換手機或清除瀏覽器資料，請先匯出備份。
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <button
                    onClick={handleExport}
                    className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-gray-100 hover:border-primary/30 hover:bg-primary/5 transition-all group"
                >
                    <Download className="text-gray-400 group-hover:text-primary mb-2" size={24} />
                    <span className="text-sm font-bold text-gray-600 group-hover:text-primary">匯出備份</span>
                </button>

                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-gray-100 hover:border-primary/30 hover:bg-primary/5 transition-all group"
                >
                    <Upload className="text-gray-400 group-hover:text-primary mb-2" size={24} />
                    <span className="text-sm font-bold text-gray-600 group-hover:text-primary">匯入備份</span>
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImport}
                    accept=".json"
                    className="hidden"
                />
            </div>
        </div>
    );
};

export default BackupRestore;

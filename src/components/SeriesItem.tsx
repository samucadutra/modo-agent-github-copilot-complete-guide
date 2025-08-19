import React, { useState } from 'react';
import { Serie } from '@/types/series';
import { seriesService } from '@/lib/api';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

interface SeriesItemProps {
  series: Serie;
  index: number;
  onDelete: (id: string) => void;
  onUpdate: (series: Serie) => void;
}

const SeriesItem: React.FC<SeriesItemProps> = ({ series, index, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(series.name);
  const [editDescription, setEditDescription] = useState(series.description || '');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to remove this series from the list?')) {
      return;
    }

    try {
      setIsDeleting(true);
      await seriesService.delete(series.id);
      onDelete(series.id);
    } catch (error) {
      console.error('Error deleting series:', error);
      alert('Failed to delete series');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSave = async () => {
    if (!editName.trim()) {
      alert('Series name is required');
      return;
    }

    try {
      setIsSaving(true);
      const updatedSeries = await seriesService.update(series.id, {
        name: editName.trim(),
        description: editDescription.trim() || undefined
      });
      onUpdate(updatedSeries);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating series:', error);
      alert('Failed to update series');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditName(series.name);
    setEditDescription(series.description || '');
    setIsEditing(false);
  };

  return (
    <div className="p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-medium text-gray-500 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center">
              {index + 1}
            </span>
            {isEditing ? (
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="flex-1 text-lg font-medium text-gray-900 border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                autoFocus
              />
            ) : (
              <h3 className="text-lg font-medium text-gray-900">{series.name}</h3>
            )}
          </div>
          
          {isEditing ? (
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Add a description (optional)"
              className="w-full text-gray-600 border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
              rows={2}
            />
          ) : series.description ? (
            <p className="text-gray-600 ml-11">{series.description}</p>
          ) : null}
        </div>

        <div className="flex items-center gap-2 ml-4">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                disabled={isSaving || !editName.trim()}
                className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm rounded transition-colors disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save'}
              </button>
              <button
                onClick={handleCancel}
                disabled={isSaving}
                className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white text-sm rounded transition-colors"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                title="Edit series"
              >
                <PencilIcon className="h-4 w-4" />
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                title="Remove series"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SeriesItem;

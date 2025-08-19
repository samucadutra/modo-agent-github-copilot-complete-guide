import React, { useState } from 'react';
import { SeriesList } from '@/types/series';
import { listService } from '@/lib/api';
import { 
  EyeIcon, 
  EyeSlashIcon, 
  ShareIcon, 
  PencilIcon, 
  TrashIcon,
  FilmIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

interface ListCardProps {
  list: SeriesList;
  onDelete: (id: string) => void;
  onUpdate: (list: SeriesList) => void;
}

const ListCard: React.FC<ListCardProps> = ({ list, onDelete, onUpdate }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this list? This action cannot be undone.')) {
      return;
    }

    try {
      setIsDeleting(true);
      await listService.delete(list.id);
      onDelete(list.id);
    } catch (error) {
      console.error('Error deleting list:', error);
      alert('Failed to delete list');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleTogglePublish = async () => {
    try {
      setIsToggling(true);
      const updatedList = list.isPublished 
        ? await listService.unpublish(list.id)
        : await listService.publish(list.id);
      onUpdate(updatedList);
    } catch (error) {
      console.error('Error toggling publish status:', error);
      alert('Failed to update list');
    } finally {
      setIsToggling(false);
    }
  };

  const handleShare = () => {
    if (!list.isPublished || !list.shareLink) {
      alert('List must be published to share');
      return;
    }

    const shareUrl = `${window.location.origin}/share/${list.shareLink}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('Share link copied to clipboard!');
    }).catch(() => {
      alert('Failed to copy link');
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{list.name}</h3>
          {list.description && (
            <p className="text-gray-600 text-sm mb-3">{list.description}</p>
          )}
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <FilmIcon className="h-4 w-4" />
              <span>{list.series.length} series</span>
            </div>
            <div className="flex items-center gap-1">
              {list.isPublished ? (
                <>
                  <EyeIcon className="h-4 w-4" />
                  <span>Published</span>
                </>
              ) : (
                <>
                  <EyeSlashIcon className="h-4 w-4" />
                  <span>Private</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <Link
          href={`/lists/${list.id}`}
          className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
        >
          View Details
        </Link>

        <div className="flex gap-2">
          <button
            onClick={handleTogglePublish}
            disabled={isToggling}
            className={`p-2 rounded-lg transition-colors ${
              list.isPublished
                ? 'text-green-600 hover:bg-green-50'
                : 'text-gray-400 hover:bg-gray-50'
            }`}
            title={list.isPublished ? 'Unpublish list' : 'Publish list'}
          >
            {list.isPublished ? (
              <EyeIcon className="h-4 w-4" />
            ) : (
              <EyeSlashIcon className="h-4 w-4" />
            )}
          </button>

          {list.isPublished && (
            <button
              onClick={handleShare}
              className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
              title="Share list"
            >
              <ShareIcon className="h-4 w-4" />
            </button>
          )}

          <Link
            href={`/lists/${list.id}/edit`}
            className="p-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            title="Edit list"
          >
            <PencilIcon className="h-4 w-4" />
          </Link>

          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
            title="Delete list"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListCard;

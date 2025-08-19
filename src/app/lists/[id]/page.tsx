'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { SeriesList, Serie } from '@/types/series';
import { listService } from '@/lib/api';
import SeriesItem from '@/components/SeriesItem';
import AddSeriesForm from '@/components/AddSeriesForm';
import { 
  ArrowLeftIcon, 
  PlusIcon, 
  ShareIcon, 
  EyeIcon,
  EyeSlashIcon 
} from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function ListDetailPage() {
  const params = useParams();
  const listId = params.id as string;

  const [list, setList] = useState<SeriesList | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const loadList = React.useCallback(async () => {
    try {
      setLoading(true);
      const fetchedList = await listService.getById(listId);
      setList(fetchedList);
      setError(null);
    } catch (err) {
      console.error('Error loading list:', err);
      setError('Failed to load list');
    } finally {
      setLoading(false);
    }
  }, [listId]);

  useEffect(() => {
    if (listId) {
      loadList();
    }
  }, [listId, loadList]);

  const handleSeriesAdded = (newSeries: Serie) => {
    if (list) {
      setList({
        ...list,
        series: [...list.series, newSeries]
      });
    }
    setShowAddForm(false);
  };

  const handleSeriesDeleted = (seriesId: string) => {
    if (list) {
      setList({
        ...list,
        series: list.series.filter(s => s.id !== seriesId)
      });
    }
  };

  const handleSeriesUpdated = (updatedSeries: Serie) => {
    if (list) {
      setList({
        ...list,
        series: list.series.map(s => 
          s.id === updatedSeries.id ? updatedSeries : s
        )
      });
    }
  };

  const handleTogglePublish = async () => {
    if (!list) return;

    try {
      const updatedList = list.isPublished 
        ? await listService.unpublish(list.id)
        : await listService.publish(list.id);
      setList(updatedList);
    } catch (error) {
      console.error('Error toggling publish status:', error);
      alert('Failed to update list');
    }
  };

  const handleShare = () => {
    if (!list?.isPublished || !list.shareLink) {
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading list...</p>
        </div>
      </div>
    );
  }

  if (error || !list) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'List not found'}</p>
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Back to Lists
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Back to Lists
          </Link>

          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{list.name}</h1>
              {list.description && (
                <p className="text-gray-600 mb-4">{list.description}</p>
              )}
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{list.series.length} series</span>
                <span className="flex items-center gap-1">
                  {list.isPublished ? (
                    <>
                      <EyeIcon className="h-4 w-4" />
                      Published
                    </>
                  ) : (
                    <>
                      <EyeSlashIcon className="h-4 w-4" />
                      Private
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleTogglePublish}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  list.isPublished
                    ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                    : 'bg-green-100 text-green-800 hover:bg-green-200'
                }`}
              >
                {list.isPublished ? 'Unpublish' : 'Publish'}
              </button>

              {list.isPublished && (
                <button
                  onClick={handleShare}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 transition-colors"
                >
                  <ShareIcon className="h-4 w-4" />
                  Share
                </button>
              )}

              <button
                onClick={() => setShowAddForm(true)}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2 transition-colors"
              >
                <PlusIcon className="h-4 w-4" />
                Add Series
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {list.series.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 110 2h-1v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6H3a1 1 0 110-2h4z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No series yet</h3>
              <p className="text-gray-600 mb-6">Start building your list by adding your first series.</p>
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Add Your First Series
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {list.series.map((series, index) => (
                <SeriesItem
                  key={series.id}
                  series={series}
                  index={index}
                  onDelete={handleSeriesDeleted}
                  onUpdate={handleSeriesUpdated}
                />
              ))}
            </div>
          )}
        </div>

        {showAddForm && (
          <AddSeriesForm
            listId={list.id}
            onClose={() => setShowAddForm(false)}
            onSeriesAdded={handleSeriesAdded}
          />
        )}
      </div>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { SeriesList } from '@/types/series';
import { listService } from '@/lib/api';
import { FilmIcon, ShareIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function SharedListPage() {
  const params = useParams();
  const shareLink = params.shareLink as string;

  const [list, setList] = useState<SeriesList | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSharedList = React.useCallback(async () => {
    try {
      setLoading(true);
      const fetchedList = await listService.getByShareLink(shareLink);
      setList(fetchedList);
      setError(null);
    } catch (err) {
      console.error('Error loading shared list:', err);
      setError('List not found or no longer available');
    } finally {
      setLoading(false);
    }
  }, [shareLink]);

  useEffect(() => {
    if (shareLink) {
      loadSharedList();
    }
  }, [shareLink, loadSharedList]);

  const handleShare = () => {
    const shareUrl = window.location.href;
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('Link copied to clipboard!');
    }).catch(() => {
      alert('Failed to copy link');
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading shared list...</p>
        </div>
      </div>
    );
  }

  if (error || !list) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.045-5.709-2.586m-.914.914A11.955 11.955 0 0112 21c2.104 0 4.012-.448 5.633-1.258m-11.266 0C4.012 18.552 2.104 18 0 18h12z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">List Not Found</h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link
              href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors inline-block"
            >
              Create Your Own List
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{list.name}</h1>
                {list.description && (
                  <p className="text-gray-600 mb-4">{list.description}</p>
                )}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <FilmIcon className="h-4 w-4" />
                    {list.series.length} series
                  </span>
                  <span>Shared publicly</span>
                </div>
              </div>
              
              <button
                onClick={handleShare}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 transition-colors"
              >
                <ShareIcon className="h-4 w-4" />
                Share
              </button>
            </div>

            {list.series.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <FilmIcon className="mx-auto h-16 w-16" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No series in this list</h3>
                <p className="text-gray-600">This list is empty.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Series List</h2>
                <div className="grid gap-4">
                  {list.series.map((series, index) => (
                    <div
                      key={series.id}
                      className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
                    >
                      <span className="text-sm font-medium text-gray-500 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-sm">
                        {index + 1}
                      </span>
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-900 mb-1">
                          {series.name}
                        </h3>
                        {series.description && (
                          <p className="text-gray-600">{series.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-block"
            >
              Create Your Own Series List
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

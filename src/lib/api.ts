import { CreateListInput, UpdateListInput, CreateSerieInput, UpdateSerieInput, SeriesList, Serie } from '@/types/series';

const API_BASE_URL = '/api';

// List API functions
export const listService = {
  /**
   * Get all lists
   */
  async getAll(): Promise<SeriesList[]> {
    const response = await fetch(`${API_BASE_URL}/lists`);
    if (!response.ok) {
      throw new Error('Failed to fetch lists');
    }
    return response.json();
  },

  /**
   * Get a specific list by ID
   */
  async getById(id: string): Promise<SeriesList> {
    const response = await fetch(`${API_BASE_URL}/lists/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch list');
    }
    return response.json();
  },

  /**
   * Get a list by share link
   */
  async getByShareLink(shareLink: string): Promise<SeriesList> {
    const response = await fetch(`${API_BASE_URL}/lists/share/${shareLink}`);
    if (!response.ok) {
      throw new Error('Failed to fetch shared list');
    }
    return response.json();
  },

  /**
   * Create a new list
   */
  async create(data: CreateListInput): Promise<SeriesList> {
    const response = await fetch(`${API_BASE_URL}/lists`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create list');
    }
    return response.json();
  },

  /**
   * Update a list
   */
  async update(id: string, data: UpdateListInput): Promise<SeriesList> {
    const response = await fetch(`${API_BASE_URL}/lists/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update list');
    }
    return response.json();
  },

  /**
   * Delete a list
   */
  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/lists/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete list');
    }
  },

  /**
   * Publish a list
   */
  async publish(id: string): Promise<SeriesList> {
    return this.update(id, { isPublished: true });
  },

  /**
   * Unpublish a list
   */
  async unpublish(id: string): Promise<SeriesList> {
    return this.update(id, { isPublished: false });
  },
};

// Series API functions
export const seriesService = {
  /**
   * Create a new series
   */
  async create(data: CreateSerieInput): Promise<Serie> {
    const response = await fetch(`${API_BASE_URL}/series`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create series');
    }
    return response.json();
  },

  /**
   * Update a series
   */
  async update(id: string, data: UpdateSerieInput): Promise<Serie> {
    const response = await fetch(`${API_BASE_URL}/series/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update series');
    }
    return response.json();
  },

  /**
   * Delete a series
   */
  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/series/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete series');
    }
  },
};

export interface CreateListInput {
  name: string;
  description?: string;
}

export interface UpdateListInput {
  name?: string;
  description?: string;
  isPublished?: boolean;
  shareLink?: string;
}

export interface CreateSerieInput {
  name: string;
  description?: string;
  listId: string;
  position?: number;
}

export interface UpdateSerieInput {
  name?: string;
  description?: string;
  position?: number;
}

export interface SeriesList {
  id: string;
  name: string;
  description?: string;
  isPublished: boolean;
  shareLink?: string;
  createdAt: Date;
  updatedAt: Date;
  series: Serie[];
}

export interface Serie {
  id: string;
  listId: string;
  name: string;
  description?: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
}

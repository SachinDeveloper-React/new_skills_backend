// src/dtos/category.dto.ts
export interface CreateCategoryDTO {
  name: string;
  slug: string;
  icon?: string;
  description?: string;
}

export interface UpdateCategoryDTO {
  name?: string;
  slug?: string;
  icon?: string;
  description?: string;
  isActive?: boolean;
}

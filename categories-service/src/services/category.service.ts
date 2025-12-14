// src/services/category.service.ts
import { CategoryRepository } from "../repositories/category.repository";
import { CreateCategoryDTO, UpdateCategoryDTO } from "../dtos/category.dto";

const categoryRepo = new CategoryRepository();

export class CategoryService {
  async createCategory(data: CreateCategoryDTO) {
    return categoryRepo.create(data);
  }

  async getCategories() {
    return categoryRepo.findAll();
  }

  async getCategory(id: string) {
    return categoryRepo.findById(id);
  }

  async updateCategory(id: string, data: UpdateCategoryDTO) {
    return categoryRepo.update(id, data);
  }

  async deleteCategory(id: string) {
    return categoryRepo.delete(id);
  }
}

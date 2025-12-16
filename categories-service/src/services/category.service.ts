import { CategoryRepository } from "../repositories/category.repository";
import {
  CreateCategoryDTO,
  CreateSubCategoryDTO,
  UpdateCategoryDTO,
} from "../dtos/category.dto";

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


  async createSubCategory(data: CreateSubCategoryDTO) {

    const category = await categoryRepo.findById(data.category);
    if (!category) {
      throw new Error("Category not found");
    }

    return categoryRepo.createSubCategory(data);
  }

  async getSubCategories(categoryId: string) {
    return categoryRepo.findSubCategoriesByCategory(categoryId);
  }

  async deleteSubCategory(id: string) {
    return categoryRepo.deleteSubCategory(id);
  }

  async getMenu() {
    return categoryRepo.getMenu();
  }
}

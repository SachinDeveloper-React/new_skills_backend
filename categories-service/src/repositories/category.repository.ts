// src/repositories/category.repository.ts
import { Category } from "../models/category.model";
import { CreateCategoryDTO, UpdateCategoryDTO } from "../dtos/category.dto";

export class CategoryRepository {
  async create(data: CreateCategoryDTO) {
    return Category.create(data);
  }

  async findAll() {
    return Category.find().sort({ createdAt: -1 });
  }

  async findById(id: string) {
    return Category.findById(id);
  }

  async update(id: string, data: UpdateCategoryDTO) {
    return Category.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string) {
    return Category.findByIdAndDelete(id);
  }
}

import { Category } from "../models/category.model";
import { SubCategory } from "../models/subCategory.model";
import { CreateCategoryDTO, CreateSubCategoryDTO, UpdateCategoryDTO} from "../dtos/category.dto";
import { Types } from "mongoose";

export class CategoryRepository {
  async create(data: CreateCategoryDTO) {
    return Category.create(data);
  }

  async findAll() {
    return Category.find({ isActive: true }).sort({ createdAt: -1 });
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

  async createSubCategory(data: CreateSubCategoryDTO) {
    return SubCategory.create({
      ...data,
      category: new Types.ObjectId(data.category),
    });
  }

  async findSubCategoriesByCategory(categoryId: string) {
    return SubCategory.find({
      category: new Types.ObjectId(categoryId),
      isActive: true,
    }).sort({ createdAt: 1 });
  }

  async deleteSubCategory(id: string) {
    return SubCategory.findByIdAndDelete(id);
  }
  
  async getMenu() {
    const categories = await Category.find({ isActive: true })
      .sort({ createdAt: -1 })
      .lean();

    const menu = await Promise.all(
      categories.map(async (category) => {
        const subCategories = await SubCategory.find({
          category: category._id,
          isActive: true,
        })
          .select("name slug")
          .sort({ createdAt: 1 })
          .lean();

        return {
          ...category,
          subCategories,
        };
      })
    );

    return menu;
  }
}

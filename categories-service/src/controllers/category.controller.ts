// src/controllers/category.controller.ts
import { Request, Response } from "express";
import { CategoryService } from "../services/category.service";

const categoryService = new CategoryService();

export class CategoryController {
  async create(req: Request, res: Response) {
    const result = await categoryService.createCategory(req.body);
    res.status(201).json({ message: "Category created", data: result });
  }

  async getAll(req: Request, res: Response) {
    const categories = await categoryService.getCategories();
    res.json({ data: categories });
  }

  async getById(req: Request, res: Response) {
    const category = await categoryService.getCategory(req.params.id);
    res.json({ data: category });
  }

  async update(req: Request, res: Response) {
    const updated = await categoryService.updateCategory(
      req.params.id,
      req.body
    );
    res.json({ message: "Updated successfully", data: updated });
  }

  async delete(req: Request, res: Response) {
    await categoryService.deleteCategory(req.params.id);
    res.json({ message: "Deleted successfully" });
  }
    async createSubCategory(req: Request, res: Response) {
    const result = await categoryService.createSubCategory(req.body);
    res.status(201).json({
      message: "SubCategory created",
      data: result,
    });
  }

  async getSubCategories(req: Request, res: Response) {
    const subCategories = await categoryService.getSubCategories(
      req.params.categoryId
    );
    res.json({ data: subCategories });
  }

  async deleteSubCategory(req: Request, res: Response) {
    await categoryService.deleteSubCategory(req.params.id);
    res.json({ message: "SubCategory deleted successfully" });
  }
}

// import { Schema, model, Document } from "mongoose";
// import { IUser } from "../dtos/auth.dto";

// const UserSchema = new Schema<IUser>(
//   {
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true, index: true },
//     password: { type: String, required: true },
//     role: {
//       type: String,
//       enum: ["admin", "instructor", "student"],
//       default: "student",
//     },
//   },
//   { timestamps: true }
// );

// export const UserModel = model<IUser>("User", UserSchema);

import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";
import { IUser } from "../dtos/auth.dto";

const UserSchema = new Schema<IUser>(
  {
    // -------------------------
    // Basic Profile
    // -------------------------
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    password: {
      type: String,
      required: true,
      // select: false, // ⛔ never return password by default
    },

    // -------------------------
    // Role & Status
    // -------------------------
    role: {
      type: String,
      enum: ["admin", "instructor", "student"],
      default: "student",
      index: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    // -------------------------
    // Authentication Meta
    // -------------------------
    lastLoginAt: {
      type: Date,
    },

    loginAttempts: {
      type: Number,
      default: 0,
    },

    lockUntil: {
      type: Date,
    },

    // -------------------------
    // Soft Delete & Audit
    // -------------------------
    deletedAt: {
      type: Date,
      default: null,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// UserSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();

//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
//   next();
// });

UserSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

UserSchema.methods.isLocked = function (): boolean {
  return !!(this.lockUntil && this.lockUntil > new Date());
};


export const UserModel = model<IUser>("User", UserSchema);
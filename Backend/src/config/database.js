import "dotenv/config";
import mongoose from "mongoose";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const seedFile = path.join(__dirname, "..", "data", "seed.json");
const localFile = path.join(__dirname, "..", "data", "local.json");

const UserSchema = new mongoose.Schema({ id: { type: String, unique: true, index: true }, name: String, email: { type: String, unique: true, index: true }, password: String, role: { type: String, enum: ["student", "admin"], default: "student" }, createdAt: String }, { versionKey: false });
const CourseSchema = new mongoose.Schema({ id: { type: Number, unique: true, index: true }, title: String, instructor: String, category: String, description: String, price: Number, isPaid: Boolean, videoId: String, lessons: [String] }, { versionKey: false });
const PurchaseSchema = new mongoose.Schema({ id: { type: String, unique: true, index: true }, userId: String, courseId: Number, amount: Number, status: String, provider: String, providerSessionId: String, createdAt: String }, { versionKey: false });
const AttendanceSchema = new mongoose.Schema({ id: { type: String, unique: true, index: true }, userId: String, courseId: Number, lessonIndex: Number, date: String, attendedAt: String }, { versionKey: false });

export const User = mongoose.models.LumaUser || mongoose.model("LumaUser", UserSchema, "users");
export const Course = mongoose.models.LumaCourse || mongoose.model("LumaCourse", CourseSchema, "courses");
export const Purchase = mongoose.models.LumaPurchase || mongoose.model("LumaPurchase", PurchaseSchema, "purchases");
export const Attendance = mongoose.models.LumaAttendance || mongoose.model("LumaAttendance", AttendanceSchema, "attendance");

let connected = false;
let localMode = false;

async function readLocal() {
  try { return JSON.parse(await fs.readFile(localFile, "utf8")); }
  catch { const seed = JSON.parse(await fs.readFile(seedFile, "utf8")); await fs.writeFile(localFile, JSON.stringify(seed, null, 2)); return seed; }
}

async function writeLocal(db) { await fs.writeFile(localFile, JSON.stringify(db, null, 2)); }

export async function connectDatabase() {
  if (connected) return;
  if (!process.env.MONGODB_URI) {
    localMode = true;
    connected = true;
    await readLocal();
    console.warn("MONGODB_URI is missing. Backend is running in local JSON mode. APIs are available on port 4000.");
    return;
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
    connected = true;
    await seedIfEmpty();
    console.log("MongoDB Atlas connected");
  } catch (error) {
    localMode = true;
    connected = true;
    await readLocal();
    console.warn(`MongoDB Atlas connection failed: ${error.message}`);
    console.warn("Backend is running in local JSON mode. Fix MONGODB_URI later to use Atlas.");
  }
}

async function seedIfEmpty() {
  const seed = JSON.parse(await fs.readFile(seedFile, "utf8"));
  if (await User.countDocuments() === 0) await User.insertMany(seed.users);
  if (await Course.countDocuments() === 0) await Course.insertMany(seed.courses);
  if (await Purchase.countDocuments() === 0 && seed.purchases?.length) await Purchase.insertMany(seed.purchases);
  if (await Attendance.countDocuments() === 0 && seed.attendance?.length) await Attendance.insertMany(seed.attendance);
}

export async function readDb() {
  await connectDatabase();
  if (localMode) return readLocal();
  const [users, courses, purchases, attendance] = await Promise.all([User.find().lean(), Course.find().lean(), Purchase.find().lean(), Attendance.find().lean()]);
  return { users, courses, purchases, attendance };
}

export async function writeDb(db) {
  await connectDatabase();
  if (localMode) return writeLocal(db);
  await Promise.all([User.deleteMany({}).then(() => User.insertMany(db.users)), Course.deleteMany({}).then(() => Course.insertMany(db.courses)), Purchase.deleteMany({}).then(() => db.purchases.length ? Purchase.insertMany(db.purchases) : null), Attendance.deleteMany({}).then(() => db.attendance.length ? Attendance.insertMany(db.attendance) : null)]);
}

export function databaseState() { return localMode ? "local-fallback" : connected ? "connected" : "disconnected"; }
export function databaseProvider() { return localMode ? "Local JSON fallback" : "MongoDB Atlas"; }

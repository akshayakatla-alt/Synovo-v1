import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import multer from "multer";
import AdmZip from "adm-zip";

export function createResumeUpload(resumeDir) {
  fs.mkdirSync(resumeDir, { recursive: true });
  const storage = multer.diskStorage({
    destination: resumeDir,
    filename: (_request, file, callback) => {
      const extension = path.extname(file.originalname).toLowerCase();
      callback(null, `${Date.now()}-${crypto.randomBytes(12).toString("hex")}${extension}`);
    }
  });

  return multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024, files: 1 },
    fileFilter: (_request, file, callback) => {
      const extension = path.extname(file.originalname).toLowerCase();
      const allowed = [".pdf", ".docx"];
      if (!allowed.includes(extension)) {
        callback(new Error("Resume must be a PDF or DOCX file."));
        return;
      }
      callback(null, true);
    }
  }).single("resume");
}

export function validateResume(file) {
  if (!file) throw new Error("Resume is required.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Resume must be smaller than 5 MB.");

  const extension = path.extname(file.originalname).toLowerCase();
  const bytes = fs.readFileSync(file.path);
  if (extension === ".pdf") {
    if (!bytes.subarray(0, 5).toString("ascii").startsWith("%PDF-")) {
      throw new Error("The uploaded PDF is invalid.");
    }
    return;
  }

  if (extension === ".docx") {
    if (bytes.subarray(0, 2).toString("hex") !== "504b") {
      throw new Error("The uploaded DOCX is invalid.");
    }
    try {
      const zip = new AdmZip(file.path);
      const entries = zip.getEntries().map((entry) => entry.entryName);
      if (!entries.includes("[Content_Types].xml") || !entries.includes("word/document.xml")) {
        throw new Error("invalid");
      }
    } catch {
      throw new Error("The uploaded DOCX is invalid.");
    }
  }
}

export function removeResume(resumePath, resumeDir) {
  if (!resumePath) return;
  const resolved = path.resolve(resumePath);
  const root = path.resolve(resumeDir);
  if (!resolved.startsWith(`${root}${path.sep}`)) return;
  fs.rmSync(resolved, { force: true });
}

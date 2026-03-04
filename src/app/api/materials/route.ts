import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const MATERIALS_DIR = path.join(process.cwd(), 'public', 'materials');

// Ensure the directory exists
async function ensureDirectory() {
    try {
        await fs.access(MATERIALS_DIR);
    } catch {
        await fs.mkdir(MATERIALS_DIR, { recursive: true });
    }
}

export async function GET() {
    try {
        await ensureDirectory();
        const files = await fs.readdir(MATERIALS_DIR);

        const fileDetails = await Promise.all(
            files.map(async (filename) => {
                const filePath = path.join(MATERIALS_DIR, filename);
                const stats = await fs.stat(filePath);
                return {
                    name: filename,
                    size: stats.size,
                    url: `/materials/${filename}`,
                    uploadedAt: stats.mtime
                };
            })
        );

        // Sort by newest first
        const sortedFiles = fileDetails.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime());

        return NextResponse.json({ files: sortedFiles });
    } catch (error) {
        console.error("Error reading materials directory:", error);
        return NextResponse.json({ error: "Failed to load materials" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File | null;

        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        // Clean filename, preserving extension
        const parsed = path.parse(file.name);
        const namePart = parsed.name.replace(/[^a-zA-Z0-9.-]/g, '_');
        const filename = `${namePart}${parsed.ext}`;

        await ensureDirectory();

        const filePath = path.join(MATERIALS_DIR, filename);
        await fs.writeFile(filePath, buffer);

        return NextResponse.json({
            success: true,
            file: {
                name: filename,
                url: `/materials/${filename}`
            }
        });
    } catch (error) {
        console.error("Error uploading material:", error);
        return NextResponse.json({ error: "Failed to upload file" }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const filename = searchParams.get("file");

        if (!filename) {
            return NextResponse.json({ error: "No filename provided" }, { status: 400 });
        }

        // Prevent directory traversal attacks
        const cleanFilename = path.basename(filename);
        const filePath = path.join(MATERIALS_DIR, cleanFilename);

        await fs.unlink(filePath);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error deleting material:", error);
        return NextResponse.json({ error: "Failed to delete file" }, { status: 500 });
    }
}

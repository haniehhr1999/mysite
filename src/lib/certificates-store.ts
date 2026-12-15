import "server-only";

import { query } from "@/lib/db";
import type {
  Certificate,
  CreateCertificateData,
  UpdateCertificateData,
} from "@/types/certificate";

type CertificateRow = {
  id: number;
  title: string;
  description: string;
  image: string;
  achievements: string[] | string;
  created_at: string;
  updated_at: string;
};

function parseJson<T>(value: T | string, fallback: T): T {
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }

  return value ?? fallback;
}

function mapCertificate(row: CertificateRow): Certificate {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    image: row.image,
    achievements: parseJson<string[]>(row.achievements, []),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function listCertificates(): Promise<Certificate[]> {
  const result = await query<CertificateRow>(
    `
      SELECT *
      FROM certificates
      ORDER BY id DESC
    `,
  );

  return result.rows.map(mapCertificate);
}

export async function getCertificateById(
  id: number | string,
): Promise<Certificate | null> {
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) return null;

  const result = await query<CertificateRow>(
    `SELECT * FROM certificates WHERE id = $1 LIMIT 1`,
    [numericId],
  );

  const row = result.rows[0];
  if (!row) return null;

  return mapCertificate(row);
}

export async function createCertificate(
  input: CreateCertificateData,
): Promise<Certificate> {
  const result = await query<CertificateRow>(
    `
      INSERT INTO certificates (title, description, image, achievements)
      VALUES ($1, $2, $3, $4::jsonb)
      RETURNING *
    `,
    [
      input.title,
      input.description,
      input.image,
      JSON.stringify(input.achievements ?? []),
    ],
  );

  return mapCertificate(result.rows[0]);
}

export async function updateCertificate(
  id: number | string,
  input: UpdateCertificateData,
): Promise<Certificate | null> {
  const existing = await getCertificateById(id);
  if (!existing) return null;

  const next = {
    title: input.title ?? existing.title,
    description: input.description ?? existing.description,
    image: input.image ?? existing.image,
    achievements: input.achievements ?? existing.achievements,
  };

  const result = await query<CertificateRow>(
    `
      UPDATE certificates
      SET
        title = $2,
        description = $3,
        image = $4,
        achievements = $5::jsonb,
        updated_at = NOW()
      WHERE id = $1
      RETURNING *
    `,
    [
      existing.id,
      next.title,
      next.description,
      next.image,
      JSON.stringify(next.achievements ?? []),
    ],
  );

  return mapCertificate(result.rows[0]);
}

export async function removeCertificate(
  id: number | string,
): Promise<boolean> {
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) return false;

  const result = await query(`DELETE FROM certificates WHERE id = $1`, [
    numericId,
  ]);

  return (result.rowCount ?? 0) > 0;
}

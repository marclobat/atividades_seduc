import { CATEGORIAS, TIPOS_ATUACAO, type RascunhoAtividade } from "./types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function validateActivity(
  value: unknown,
  fileName: string,
  slug: string,
): asserts value is RascunhoAtividade {
  if (!isRecord(value)) {
    throw new Error(`Atividade inválida em ${fileName}: o conteúdo deve ser um objeto.`);
  }

  const errors: string[] = [];
  const requiredTextFields = [
    "titulo",
    "periodo",
    "papel",
    "descricao",
  ] as const;

  for (const field of requiredTextFields) {
    if (!isNonEmptyString(value[field])) {
      errors.push(`"${field}" é obrigatório e deve ser um texto não vazio.`);
    }
  }

  if (
    typeof value.categoria !== "string" ||
    !CATEGORIAS.includes(value.categoria as (typeof CATEGORIAS)[number])
  ) {
    errors.push(`"categoria" deve ser uma destas opções: ${CATEGORIAS.join(", " )}.`);
  }

  if (
    typeof value.atuacao !== "string" ||
    !TIPOS_ATUACAO.includes(value.atuacao as (typeof TIPOS_ATUACAO)[number])
  ) {
    errors.push(`"atuacao" deve ser uma destas opções: ${TIPOS_ATUACAO.join(", " )}.`);
  }

  if (typeof value.destaque !== "boolean") {
    errors.push('"destaque" é obrigatório e deve ser true ou false.');
  }

  if (isNonEmptyString(value.descricao)) {
    const sentenceCount =
      value.descricao.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.filter((part) => part.trim()).length ?? 0;
    if (sentenceCount < 2 || sentenceCount > 5) {
      errors.push('"descricao" deve ter de 2 a 5 frases.');
    }
  }

  for (const field of ["itemRelatorio", "setorSolicitante"] as const) {
    if (value[field] !== undefined && !isNonEmptyString(value[field])) {
      errors.push(`"${field}" deve ser removido ou preenchido com um texto não vazio.`);
    }
  }

  if (!Array.isArray(value.imagens)) {
    errors.push('"imagens" é obrigatório e deve ser uma lista.');
  } else {
    value.imagens.forEach((image, index) => {
      const field = `imagens[${index}]`;
      if (!isRecord(image)) {
        errors.push(`${field} deve ser um objeto.`);
        return;
      }

      if (!isNonEmptyString(image.src)) {
        errors.push(`${field}.src é obrigatório.`);
      } else if (!image.src.startsWith(`/atividades/${slug}/`)) {
        errors.push(`${field}.src deve apontar para /atividades/${slug}/ dentro de public/.`);
      }

      if (!isNonEmptyString(image.alt)) {
        errors.push(`${field}.alt é obrigatório e deve descrever a imagem.`);
      }

      if (!Number.isInteger(image.width) || Number(image.width) <= 0) {
        errors.push(`${field}.width deve ser um número inteiro maior que zero.`);
      }

      if (!Number.isInteger(image.height) || Number(image.height) <= 0) {
        errors.push(`${field}.height deve ser um número inteiro maior que zero.`);
      }

      if (image.legenda !== undefined && typeof image.legenda !== "string") {
        errors.push(`${field}.legenda deve ser um texto quando informada.`);
      }
    });
  }

  if (errors.length > 0) {
    throw new Error(
      `Atividade inválida em ${fileName} (slug "${slug}"):\n- ${errors.join("\n- ")}`,
    );
  }
}

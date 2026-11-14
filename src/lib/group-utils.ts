export function generateCode(len = 6): string {
  return Math.random()
    .toString(36)
    .slice(2, 2 + len)
    .toUpperCase();
}

export type GroupLifecycle = {
  status: "ACTIVE" | "CLOSED";
  deleted_at?: string | null;
};

/** Um grupo encerrado (e não excluído) pode ser reaberto, voltando a ficar editável. */
export function canReopenGroup(group: GroupLifecycle): boolean {
  return group.status === "CLOSED" && !group.deleted_at;
}

/** Só é possível encerrar um grupo que esteja ativo e não excluído. */
export function canCloseGroup(group: GroupLifecycle): boolean {
  return group.status === "ACTIVE" && !group.deleted_at;
}

/** A exclusão (lógica) só é permitida depois que o grupo foi encerrado. */
export function canDeleteGroup(group: GroupLifecycle): boolean {
  return group.status === "CLOSED" && !group.deleted_at;
}

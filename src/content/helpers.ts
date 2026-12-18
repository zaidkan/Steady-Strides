export const registry = {
  owner: new Set<string>(),
  ui: new Set<string>(),
  pending: new Map<string, string | undefined>(),
  approved: new Map<string, string>(),
};

export function owner(s: string): string {
  registry.owner.add(s);
  return s;
}

export function ui(s: string): string {
  registry.ui.add(s);
  return s;
}

export function pending(s: string, dn?: `DN-${number}`): string {
  registry.pending.set(s, dn);
  return s;
}

export function approved(s: string, dn: `DN-${number}`): string {
  registry.approved.set(s, dn);
  return s;
}

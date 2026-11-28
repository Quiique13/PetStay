import type { Guest, GuestContact } from "../types.ts";

export function guestContacts(guest?: Guest): GuestContact[] {
  if (guest?.ownerContacts) return guest.ownerContacts;
  const phones = guest?.ownerPhones ?? (guest?.ownerPhone ? [guest.ownerPhone] : []);
  return phones.map((phone) => ({ phone }));
}

export function guestContactLabel({ name, phone }: GuestContact): string {
  return name ? `${name} · ${phone}` : phone;
}

export function clientKey(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLocaleLowerCase("pt-PT");
}

export function groupClients(guests: Guest[]): { name: string; dogs: Guest[] }[] {
  const clients = new Map<string, { name: string; dogs: Guest[] }>();
  for (const guest of guests) {
    const key = clientKey(guest.owner);
    const client = clients.get(key) ?? { name: guest.owner.trim(), dogs: [] };
    client.dogs.push(guest); clients.set(key, client);
  }
  return [...clients.values()];
}

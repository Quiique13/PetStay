import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext.tsx";
import type { GuestContact } from "../types.ts";
import { guestContactLabel } from "../utils/clients.ts";

export function GuestContactFields({ initial }: { initial: GuestContact[] }) {
  const { t } = useLanguage();
  const [contacts, setContacts] = useState(() => initial.map((contact, id) => ({ ...contact, id })));
  const nextId = useRef(initial.length);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const nameInput = useRef<HTMLInputElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);
  const hasDraft = editingId !== null || !!(name.trim() || phone.trim());

  useEffect(() => {
    phoneInput.current?.setCustomValidity(hasDraft
      ? t("Confirme ou cancele o número antes de guardar o hóspede.")
      : "");
  }, [hasDraft, t]);

  function clearDraft() {
    setEditingId(null);
    setName("");
    setPhone("");
    nameInput.current?.focus();
  }

  function confirmNumber() {
    const number = phone.trim();
    if (!number) {
      phoneInput.current?.focus();
      return;
    }
    const contact = { name: name.trim() || undefined, phone: number };
    if (editingId === null) {
      const id = nextId.current++;
      setContacts((current) => [...current, { ...contact, id }]);
    } else {
      setContacts((current) => current.map((item) => item.id === editingId ? { ...contact, id: item.id } : item));
    }
    clearDraft();
  }

  return (
    <>
      {contacts.length > 0 && (
        <ul className="dog-contact-list">
          {contacts.map((contact, index) => (
            <li key={contact.id} className="dog-contact-row">
              <input type="hidden" name="ownerContactPhone" value={contact.phone} />
              <input type="hidden" name="ownerContactName" value={contact.name ?? ""} />
              <span>{guestContactLabel(contact)}</span>
              <div className="dog-contact-actions">
                <button
                  className="textbutton"
                  type="button"
                  aria-label={t("Editar telefone {number}", { number: index + 1 })}
                  disabled={hasDraft}
                  onClick={() => {
                    setEditingId(contact.id);
                    setName(contact.name ?? "");
                    setPhone(contact.phone);
                    nameInput.current?.focus();
                  }}
                >
                  {t("Editar")}
                </button>
                <button
                  className="textbutton"
                  type="button"
                  aria-label={t("Remover telefone {number}", { number: index + 1 })}
                  disabled={contact.id === editingId}
                  onClick={() => setContacts((current) => current.filter((item) => item.id !== contact.id))}
                >
                  {t("Remover")}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div
        className="dog-form-columns"
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
          event.preventDefault();
          confirmNumber();
        }}
      >
        <label>
          {t("Nome do contacto (opcional)")}
          <input ref={nameInput} maxLength={100} value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          {t("Telefone do tutor")}
          <input ref={phoneInput} type="tel" maxLength={40} value={phone} onChange={(event) => setPhone(event.target.value)} />
        </label>
      </div>
      <div className="dog-contact-actions">
        <button className="secondary" type="button" disabled={!phone.trim()} onClick={confirmNumber}>
          {t(editingId === null ? "Adicionar número" : "Atualizar número")}
        </button>
        {hasDraft && <button className="textbutton" type="button" onClick={clearDraft}>{t("Cancelar")}</button>}
      </div>
    </>
  );
}

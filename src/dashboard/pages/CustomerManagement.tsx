import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ReactNode } from "react";
import { PageHeader, DataTable } from "@/dashboard/components";
import type { Column } from "@/dashboard/components";
import { Button, Modal } from "@/components/ui";
import {
  useDashboardData,
  getErrorMessage,
} from "@/dashboard/state/DashboardProvider";
import type { Customer } from "@/dashboard/types";

interface CustomerForm {
  name: string;
  companyName: string;
  email: string;
  phoneNumber: string;
}

const EMPTY_FORM: CustomerForm = {
  name: "",
  companyName: "",
  email: "",
  phoneNumber: "",
};

export default function CustomerManagement() {
  const {
    customers,
    customersLoading,
    refreshCustomers,
    addCustomer,
    updateCustomerRecord,
    deleteCustomerRecord,
  } = useDashboardData();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [form, setForm] = useState<CustomerForm>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(
    null,
  );
  const [editForm, setEditForm] = useState<CustomerForm>(EMPTY_FORM);
  const [editError, setEditError] = useState<string | null>(null);
  const [editSubmitting, setEditSubmitting] = useState(false);

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Each visit to this page fetches the current list itself, rather than
  // only relying on the one fetch that ran right after login.
  useEffect(() => {
    setLoadError(null);
    refreshCustomers().catch((err) => setLoadError(getErrorMessage(err)));
  }, [refreshCustomers]);

  function openAddModal() {
    setForm(EMPTY_FORM);
    setFormError(null);
    setIsAddOpen(true);
  }

  async function handleCreateCustomer() {
    if (!form.name.trim() || !form.email.trim()) {
      setFormError("Name and email are required.");
      return;
    }
    setSubmitting(true);
    const result = await addCustomer({
      name: form.name.trim(),
      companyName: form.companyName.trim() || undefined,
      email: form.email.trim(),
      phoneNumber: form.phoneNumber.trim() || undefined,
    });
    setSubmitting(false);

    if ("error" in result) {
      setFormError(result.error);
      return;
    }
    setIsAddOpen(false);
  }

  function openEditModal(customer: Customer) {
    setEditingCustomer(customer);
    setEditForm({
      name: customer.name,
      companyName: customer.companyName ?? "",
      email: customer.email,
      phoneNumber: customer.phoneNumber ?? "",
    });
    setEditError(null);
  }

  async function handleSaveEdit() {
    if (!editingCustomer) return;
    if (!editForm.name.trim() || !editForm.email.trim()) {
      setEditError("Name and email are required.");
      return;
    }
    setEditSubmitting(true);
    setEditError(null);
    const result = await updateCustomerRecord(editingCustomer.id, {
      name: editForm.name.trim(),
      companyName: editForm.companyName.trim() || undefined,
      email: editForm.email.trim(),
      phoneNumber: editForm.phoneNumber.trim() || undefined,
    });
    setEditSubmitting(false);

    if ("error" in result) {
      setEditError(result.error);
      return;
    }
    setEditingCustomer(null);
  }

  async function handleDelete(customer: Customer) {
    setDeletingId(customer.id);
    setDeleteError(null);
    const result = await deleteCustomerRecord(customer.id);
    setDeletingId(null);
    setConfirmDeleteId(null);
    if (result !== true) {
      setDeleteError(result.error);
    }
  }

  const columns: Column<Customer>[] = [
    { header: "Name", cell: (c) => <span className="font-semibold">{c.name}</span> },
    { header: "Company", cell: (c) => c.companyName ?? "—" },
    { header: "Email", cell: (c) => c.email },
    { header: "Phone", cell: (c) => c.phoneNumber ?? "—" },
    {
      header: "",
      cell: (c) => (
        <CustomerActionsMenu
          customer={c}
          isOpen={openMenuId === c.id}
          deleting={deletingId === c.id}
          onToggle={() => setOpenMenuId((id) => (id === c.id ? null : c.id))}
          onClose={() => setOpenMenuId(null)}
          onEdit={() => openEditModal(c)}
          onDelete={() => setConfirmDeleteId(c.id)}
        />
      ),
    },
  ];

  const customerPendingDelete = customers.find((c) => c.id === confirmDeleteId) ?? null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="Customers equipment can be assigned to — maintenance notices and reports go to their saved contact details."
        actions={
          <Button size="md" onClick={openAddModal}>
            + Add Customer
          </Button>
        }
      />

      {loadError && (
        <div className="flex flex-col gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <span>{loadError}</span>
          <Button
            variant="secondary"
            size="md"
            className="border border-red-300"
            onClick={() => {
              setLoadError(null);
              refreshCustomers().catch((err) => setLoadError(getErrorMessage(err)));
            }}
          >
            Retry
          </Button>
        </div>
      )}

      {deleteError && (
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {deleteError}
        </div>
      )}

      {customersLoading && customers.length === 0 ? (
        <p className="text-sm text-muted">Loading customers…</p>
      ) : (
        <DataTable
          columns={columns}
          rows={customers}
          getRowKey={(c) => c.id}
          emptyMessage="No customers yet. Add one, then assign it to equipment from the equipment edit screen."
        />
      )}

      <Modal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Add Customer"
        description="Equipment can be assigned to this customer so maintenance notices and reports go to them directly."
      >
        <CustomerFormFields
          form={form}
          onChange={setForm}
          error={formError}
          onCancel={() => setIsAddOpen(false)}
          onSubmit={handleCreateCustomer}
          submitting={submitting}
          submitLabel="Create Customer"
          submittingLabel="Creating…"
        />
      </Modal>

      <Modal
        open={editingCustomer !== null}
        onClose={() => setEditingCustomer(null)}
        title="Edit Customer"
        description={
          editingCustomer ? `Update details for ${editingCustomer.name}.` : undefined
        }
      >
        <CustomerFormFields
          form={editForm}
          onChange={setEditForm}
          error={editError}
          onCancel={() => setEditingCustomer(null)}
          onSubmit={handleSaveEdit}
          submitting={editSubmitting}
          submitLabel="Save Changes"
          submittingLabel="Saving…"
        />
      </Modal>

      <Modal
        open={confirmDeleteId !== null}
        onClose={() => setConfirmDeleteId(null)}
        title="Delete Customer"
        description={
          customerPendingDelete
            ? `Remove ${customerPendingDelete.name} from your customers? Any equipment currently assigned to them will need a new customer assigned.`
            : undefined
        }
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button
            variant="secondary"
            size="md"
            className="border border-ink/10"
            onClick={() => setConfirmDeleteId(null)}
          >
            Cancel
          </Button>
          <Button
            size="md"
            className="bg-red-600 hover:bg-red-700"
            onClick={() => customerPendingDelete && handleDelete(customerPendingDelete)}
            disabled={deletingId !== null}
          >
            {deletingId !== null ? "Deleting…" : "Delete Customer"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function CustomerFormFields({
  form,
  onChange,
  error,
  onCancel,
  onSubmit,
  submitting,
  submitLabel,
  submittingLabel,
}: {
  form: CustomerForm;
  onChange: (updater: (f: CustomerForm) => CustomerForm) => void;
  error: string | null;
  onCancel: () => void;
  onSubmit: () => void;
  submitting: boolean;
  submitLabel: string;
  submittingLabel: string;
}) {
  return (
    <div className="space-y-4">
      <Field label="Name">
        <input
          type="text"
          value={form.name}
          onChange={(e) => onChange((f) => ({ ...f, name: e.target.value }))}
          className={inputClass}
          placeholder="e.g. Chevron Nigeria Limited"
          autoComplete="off"
        />
      </Field>

      <Field label="Company Name (optional)">
        <input
          type="text"
          value={form.companyName}
          onChange={(e) =>
            onChange((f) => ({ ...f, companyName: e.target.value }))
          }
          className={inputClass}
          placeholder="If different from the name above"
          autoComplete="off"
        />
      </Field>

      <Field label="Email">
        <input
          type="email"
          value={form.email}
          onChange={(e) => onChange((f) => ({ ...f, email: e.target.value }))}
          className={inputClass}
          placeholder="name@company.com"
          autoComplete="off"
        />
      </Field>

      <Field label="Phone Number (optional)">
        <input
          type="tel"
          value={form.phoneNumber}
          onChange={(e) =>
            onChange((f) => ({ ...f, phoneNumber: e.target.value }))
          }
          className={inputClass}
          placeholder="e.g. 08012345678"
          autoComplete="off"
        />
      </Field>

      {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}

      <div className="flex justify-end gap-2 pt-2">
        <Button
          variant="secondary"
          size="md"
          className="border border-ink/10"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button size="md" onClick={onSubmit} disabled={submitting}>
          {submitting ? submittingLabel : submitLabel}
        </Button>
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-md border border-black/10 px-3 py-2 text-sm text-ink focus:border-brand-blue focus:outline-none";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium tracking-wide text-muted uppercase">
        {label}
      </span>
      {children}
    </label>
  );
}

function CustomerActionsMenu({
  customer,
  isOpen,
  deleting,
  onToggle,
  onClose,
  onEdit,
  onDelete,
}: {
  customer: Customer;
  isOpen: boolean;
  deleting: boolean;
  onToggle: () => void;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(
    null,
  );

  // Rendered through a portal so the menu is never clipped by the table's
  // scroll container — positioned from the button's own screen coordinates,
  // same fix as the User Management actions menu.
  useEffect(() => {
    if (!isOpen || !buttonRef.current) {
      setCoords(null);
      return;
    }
    const MENU_WIDTH = 160;
    const MENU_HEIGHT = 84;
    const rect = buttonRef.current.getBoundingClientRect();
    const openUpward = window.innerHeight - rect.bottom < MENU_HEIGHT;
    setCoords({
      top: openUpward ? rect.top - MENU_HEIGHT - 4 : rect.bottom + 4,
      left: Math.max(8, rect.right - MENU_WIDTH),
    });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function handlePointerDown(e: MouseEvent) {
      const target = e.target as Node;
      if (
        buttonRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      onClose();
    }
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen, onClose]);

  return (
    <div className="flex justify-end" onClick={(e) => e.stopPropagation()}>
      <button
        ref={buttonRef}
        type="button"
        onClick={onToggle}
        className="flex h-8 w-8 items-center justify-center rounded-full text-ink/50 hover:bg-surface hover:text-ink"
        aria-label={`${customer.name} actions`}
      >
        <DotsIcon />
      </button>

      {isOpen && coords
        ? createPortal(
            <div
              ref={menuRef}
              style={{ position: "fixed", top: coords.top, left: coords.left }}
              className="z-50 w-40 overflow-hidden rounded-md border border-black/10 bg-white py-1 shadow-lg"
            >
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEdit();
                }}
                className="block w-full px-3 py-2 text-left text-sm text-ink hover:bg-surface"
              >
                Edit
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => {
                  onClose();
                  onDelete();
                }}
                className="block w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                {deleting ? "…" : "Delete"}
              </button>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function DotsIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="5" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="12" cy="19" r="1.6" />
    </svg>
  );
}

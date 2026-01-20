import { useContact } from "../ContactContext";

const DeleteConfirmModal = ({ isOpen, onClose, contact }) => {
  const { handleOnDeleteConfirm } = useContact();
  if (!isOpen) return null;
  console.log("Contact id", contact.id);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-sm mx-4">
        {/* Header */}
        <div className="px-5 py-4 border-b font-semibold text-red-600">
          Delete Contact
        </div>

        {/* Body */}
        <div className="p-5 text-sm text-gray-600">
          Are you sure you want to delete this contact?
          <br />
          <span className="text-red-500 font-medium">
            This action cannot be undone.
          </span>
        </div>

        {/* Actions */}
        <div className="px-5 py-4 border-t flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              (handleOnDeleteConfirm(contact), onClose());
            }}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;

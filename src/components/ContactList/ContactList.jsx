import Link from "daisyui/components/link";
import ShowContactDetails from "../contact-details/ShowContactDetails";
import { useContact } from "../ContactContext";
import { FaEdit, FaEye, FaTimes } from "react-icons/fa";
import { useState } from "react";
import UpdatedInformationModal from "../update-information/UpdatedInformationModal";
import DeleteConfirmModal from "../delete-modal/DeleteConfirmModal";

const ContactList = () => {
  const { contacts, showNoData } = useContact();

  const [openModal, setOpenModal] = useState(false);
  const [openModal2, setOpenModal2] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">#</th>
            <th className="p-3">First Name</th>
            <th className="p-3">Last Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Phone</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {showNoData && (
            <tr className="text-center md:h-64 flex items-center justify-end">
              <td>No Contact Found</td>
            </tr>
          )}
          {contacts.map((contact) => (
            <tr key={contact.id} className="hover:bg-gray-50">
              <td className="p-3">{contact.id}</td>
              <td className="p-3">{contact.first}</td>
              <td className="p-3">{contact.last}</td>
              <td className="p-3">{contact.email}</td>
              <td className="p-3">{contact.phone}</td>
              <td className="p-3 flex gap-2">
                <button
                  onClick={() => {
                    (setSelectedContact(contact), setOpenModal(true));
                  }}
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
                  title="Show"
                >
                  <FaEye />
                </button>

                <a
                  onClick={() => {
                    (setSelectedContact(contact), setOpenModal2(true));
                  }}
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-500 text-gray-500 hover:bg-gray-500 hover:text-white"
                  title="Edit"
                >
                  <FaEdit></FaEdit>
                </a>
                <a
                  onClick={() => {
                    (setSelectedContact(contact), setDeleteModal(true));
                  }}
                  className="w-8 h-8 flex items-center justify-center
                   rounded-full border border-red-500 text-red-500
                    hover:bg-red-500 hover:text-white"
                  title="Delete"
                >
                  <FaTimes></FaTimes>
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Modal */}
      <ShowContactDetails
        contact={selectedContact}
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
      <UpdatedInformationModal
        contact={selectedContact}
        isOpen={openModal2}
        onClose={() => setOpenModal2(false)}
      />
      <DeleteConfirmModal
        contact={selectedContact}
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
      ></DeleteConfirmModal>
    </div>
  );
};

export default ContactList;

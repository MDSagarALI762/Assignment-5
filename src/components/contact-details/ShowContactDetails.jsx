const ShowContactDetails = ({ isOpen, onClose, contact }) => {
  if (!isOpen || !contact) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      {/* Modal Box */}
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl mx-4">
        {/* Header */}
        <nav class="bg-white shadow-sm">
          <div class="max-w-7xl mx-auto px-4 py-4">
            <a
              href="index.html"
              class="text-lg uppercase font-semibold text-gray-800"
            >
              <strong>Contact</strong> App
            </a>
          </div>
        </nav>

        <main class="py-10">
          <div class="max-w-7xl mx-auto px-4">
            <div class="flex justify-center">
              <div class="w-full md:w-2/3">
                <div class="bg-white shadow rounded-lg">
                  <div class="border-b px-6 py-4 font-semibold text-gray-700">
                    Contact Details
                  </div>

                  <div class="p-6 space-y-4">
                    <div class="flex flex-col md:flex-row">
                      <label class="md:w-1/4 font-medium text-gray-700">
                        First Name
                      </label>
                      <p class="md:w-3/4 text-gray-500">{contact.first}</p>
                    </div>

                    <div class="flex flex-col md:flex-row">
                      <label class="md:w-1/4 font-medium text-gray-700">
                        Last Name
                      </label>
                      <p class="md:w-3/4 text-gray-500">{contact.last}</p>
                    </div>

                    <div class="flex flex-col md:flex-row">
                      <label class="md:w-1/4 font-medium text-gray-700">
                        Email
                      </label>
                      <p class="md:w-3/4 text-gray-500">{contact.email}</p>
                    </div>

                    <div class="flex flex-col md:flex-row">
                      <label class="md:w-1/4 font-medium text-gray-700">
                        Phone
                      </label>
                      <p class="md:w-3/4 text-gray-500">{contact.phone}</p>
                    </div>

                    <div class="flex flex-col md:flex-row">
                      <label class="md:w-1/4 font-medium text-gray-700">
                        Address
                      </label>
                      <p class="md:w-3/4 text-gray-500">{contact.address}</p>
                    </div>

                    <hr class="my-4" />

                    <div class="flex flex-wrap gap-2 md:ml-[25%]">
                      <a class="px-4 py-2 bg-sky-500 text-white rounded hover:bg-sky-600 transition">
                        Edit
                      </a>

                      <a
                        href="#"
                        class="px-4 py-2 border border-red-500 text-red-500 rounded hover:bg-red-50 transition"
                      >
                        Delete
                      </a>
                      <a
                        onClick={onClose}
                        class="px-4 py-2 border border-gray-400 text-gray-600 rounded hover:bg-gray-50 transition"
                      >
                        Cancel
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ShowContactDetails;

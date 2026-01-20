import { useContact } from "../../components/ContactContext";

const AddContact = () => {
  const {
    handleContactSubmit,
    firstNameRef,
    lastNameRef,
    emailRef,
    phoneRef,
    addressRef,
  } = useContact();

  //handle contact submit

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form
        onSubmit={handleContactSubmit}
        className="bg-white p-6 rounded shadow w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold mb-4">Add New Contact</h2>

        <input
          ref={firstNameRef}
          type="text"
          name="firstName"
          placeholder="First Name"
          className="input"
          required
        />

        <input
          ref={lastNameRef}
          type="text"
          name="lastName"
          placeholder="Last Name"
          className="input"
          required
        />

        <input
          ref={emailRef}
          type="email"
          name="email"
          placeholder="Email"
          className="input"
          required
        />

        <input
          ref={phoneRef}
          type="text"
          name="phone"
          placeholder="Phone"
          className="input"
          required
        />
        <input
          ref={addressRef}
          type="text"
          name="address"
          placeholder="address"
          className="input"
        />

        <button
          type="submit"
          className="w-full mt-4 bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Save Contact
        </button>
      </form>
    </div>
  );
};

export default AddContact;

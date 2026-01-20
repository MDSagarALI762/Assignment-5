import { createContext, useContext, useEffect, useRef, useState } from "react";

export const ContactContext = createContext(null);
export default function ContactContextProvider({ children }) {
  const [contacts, setContacts] = useState([]);
  const [allContacts, setAllContacts] = useState([]);
  //add contact ref
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const addressRef = useRef(null);
  //search contact ref
  const searchRef = useRef(null);
  //edit contact ref
  const firstNameEditRef = useRef(null);
  const lastNameEditRef = useRef(null);
  const emailEditRef = useRef(null);
  const phoneEditRef = useRef(null);
  const editAddressRef = useRef(null);
  //show no data state
  const [showNoData, setShowNoData] = useState(false);
  //filter state
  const [currentFilter, setCurrentFilter] = useState("all");
  // get all contacts
  const getAllContacts = async () => {
    const url = `https://fake-json-2-1.onrender.com/contacts`;
    const res = await fetch(url);
    const data = await res.json();

    let finalData = data;

    if (currentFilter === "first") {
      finalData = [...data].sort((a, b) => a.first.localeCompare(b.first));
    } else if (currentFilter === "last") {
      finalData = [...data].sort((a, b) => a.last.localeCompare(b.last));
    } else if (currentFilter === "oldest") {
      finalData = [...data].sort((a, b) => b.id - a.id);
    }

    setContacts(finalData);
    setAllContacts(finalData);
  };

  //load all contacts
  useEffect(() => {
    getAllContacts();
  }, [currentFilter]);
  //search contact
  const handleContactSearch = (e) => {
    e.preventDefault();

    const searchValue = searchRef.current.value.trim().toLowerCase();
    if (!searchValue) {
      setShowNoData(false);
      setContacts(allContacts);
      return;
    }
    const filter = allContacts.filter(
      (contact) =>
        contact.first.toLowerCase() === searchValue ||
        contact.last.toLowerCase() === searchValue ||
        contact.email.toLowerCase() === searchValue ||
        contact.phone?.toString() === searchValue,
    );
    if (filter.length === 0) {
      setShowNoData(true);
    } else {
      setShowNoData(false);
    }

    setContacts(filter);
  };
  // add new contact
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const newContact = {
      first: firstNameRef.current.value,
      last: lastNameRef.current.value,
      email: emailRef.current.value,
      phone: phoneRef.current.value,
      address: addressRef.current.value,
    };
    await fetch(`https://fake-json-2-1.onrender.com/contacts`, {
      method: "POST",
      body: JSON.stringify(newContact),
      headers: {
        "Content-type": "application/json",
      },
    });
    getAllContacts();
    firstNameRef.current.value = "";
    lastNameRef.current.value = "";
    emailRef.current.value = "";
    phoneRef.current.value = "";
    addressRef.current.value = "";
  };
  // edit contact
  const handleEditSubmit = async (contact) => {
    const first = firstNameEditRef.current.value;
    const last = lastNameEditRef.current.value;
    const email = emailEditRef.current.value;
    const phone = phoneEditRef.current.value;
    const address = editAddressRef.current.value;
    if (!first.trim() || !last.trim() || !email.trim() || !phone.trim()) {
      return alert("you provide a valid contact");
    }
    await fetch(`https://fake-json-2-1.onrender.com/contacts/${contact.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        first,
        last,
        email,
        phone,
        address,
      }),
      headers: {
        "Content-type": "application/json",
      },
    });
    getAllContacts();
  };
  // handle delete contact
  const handleOnDeleteConfirm = async (contact) => {
    await fetch(`https://fake-json-2-1.onrender.com/contacts/${contact.id}`, {
      method: "DELETE",
    });
    getAllContacts();
  };

  return (
    <ContactContext.Provider
      value={{
        contacts,
        handleContactSearch,
        handleContactSubmit,
        firstNameRef,
        lastNameRef,
        emailRef,
        phoneRef,
        setCurrentFilter,
        searchRef,
        showNoData,
        firstNameEditRef,
        lastNameEditRef,
        emailEditRef,
        phoneEditRef,
        handleEditSubmit,
        handleOnDeleteConfirm,
        addressRef,
        editAddressRef,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}
export function useContact() {
  return useContext(ContactContext);
}

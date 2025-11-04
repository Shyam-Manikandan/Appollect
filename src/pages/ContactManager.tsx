import axios from "axios";
import { AgGridReact } from "ag-grid-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { contactData } from "../Data/ContactData";

type contacts = {
  id: Number;
  name: String;
  phone: String;
};

export default function ContactManager() {
  const [contact, setContact] = useState<contacts[]>([]);
  const [formName, setName] = useState("");
  const [formPhone, setPhone] = useState("");
  const gridRef = useRef<AgGridReact | null>(null);

  const url = "http://localhost:5142/api/contacts";

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await axios.get(url);
        setContact(response.data);
      } catch (error) {
        setContact(contactData);
        console.log("fetching error :", error);
      }
    };
    fetchContacts();
  }, []);

  const colData = useMemo(
    () => [
      {
        field: "id",
        headerName: "Emp.Id",
      },
      {
        field: "name",
        headerName: "Name",
      },
      {
        field: "phone",
        headerName: "Contact Number",
      },
      {
        headerName: "Delete",
        cellRenderer: (node: any) => {
          return <button className="del-btn">delete</button>;
        },
        editable: false,
        filter: false,
      },
    ],
    [contact]
  );

  const defaultColDef = useMemo(
    () => ({
      editable: true,
      filter: true,
    }),
    []
  );

  const handelAddContact = (e) => {
    e.preventDefault();
    if (!formName && !formPhone) return;
    const cont = {
      id: contact.length + 1,
      name: formName,
      phone: formPhone,
    };
    setContact((prev) => [...prev, cont]);
    console.log(contact);
    setName("");
    setPhone("");
  };

  return (
    <div className="h-screen">
      <h1>Contact Manager</h1>
      <form
        onSubmit={handelAddContact}
        className="flex justify-center items-center space-x-2 my-2"
      >
        <span>Name</span>
        <input
          type="text"
          placeholder="Enter Name"
          value={formName}
          onChange={(e) => setName(e.target.value)}
          className="border-b"
          required
        />

        <span>Phone</span>
        <input
          type="text"
          placeholder="Enter Phone no"
          value={formPhone}
          onChange={(e) => setPhone(e.target.value)}
          className="border-b"
          required
        />

        <button
          type="submit"
          className="Add-btn"
          style={{ padding: "0.1rem 0.5rem" }}
        >
          Add contact
        </button>
      </form>

      <div className="h-3/4">
        <AgGridReact
          defaultColDef={defaultColDef}
          columnDefs={colData}
          rowData={contact}
          ref={gridRef}
        />
      </div>
    </div>
  );
}

import { BrowserRouter, Route, Routes } from "react-router";
import { contacts } from "./data/contact";
import HomePage from "./pages/HomePage";
import { useState } from "react";
import type { Contact, NewContact } from "./models/contact";
import InfoContact from "./pages/InfoContactPage";
import AddContactPage from "./pages/AddContactPage";
import EditContactPage from "./pages/EditContactPage";

const App = () => {
  const [contact,setContact] = useState<Contact[]>(contacts);

  const deleteContact = (id :number) =>{
    setContact(contact.filter((c)=>c.id!==id));
  }

  const addContact = (newContact : NewContact) =>{
    const cntct = {...newContact,id:Date.now()};
    setContact([...contact,cntct]);
    return cntct.id;
  }

  const updateContact = (cntct : Contact) => {
    setContact(contact.map((m)=>m.id===cntct.id ? cntct : m));
  }
  return(
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<HomePage contacts={contact}/>} />
    <Route path="/contacts/:id" element={<InfoContact contacts={contact} onDelete={deleteContact} />}/>
    <Route path="/contacts/new" element={<AddContactPage onAdd={addContact}/>} />
    <Route path="/contacts/:id/edit" element={<EditContactPage contacts={contact} onUpdate={updateContact}/>}/>
  
    </Routes>
    </BrowserRouter>
  )
};
export default App;
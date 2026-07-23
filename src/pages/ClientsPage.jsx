import { useState } from "react";
import Button from "../components/Button";
import SearchInput from "../components/SearchInput";
import ClientCard from "../components/ClientCard";
import SlidePanel from "../components/SlidePanel";
import Input from "../components/Input";
import Select from "../components/Select";


const mockClients = [
  {
    id:1,
    name: "Anna Nowak",
    orderCount: 8,
    email: "anna.nowak@email.com",
    phone: "723 723 823",
    bikesCount: 2
  },
  {
    id: 2,
    name: "Piotr Wiśniewski",
    ordersCount: 5,
    email: "p.wisniewski@gmail.com",
    phone: "+48 601 234 567",
    bikesCount: 1,
    notes: "spoko morda"
  },
  {
    id: 3,
    name: "Katarzyna Lewandowska",
    ordersCount: 12,
    email: "k.lewandowska@email.pl",
    phone: "+48 602 345 678",
    bikesCount: 3
  },
  {
    id: 4,
    name: "Tomasz Kowalczyk",
    ordersCount: 3,
    email: "tomasz.k@email.pl",
    phone: "+48 603 456 789",
    bikesCount: 1
  },
  {
    id: 5,
    name: "Magdalena Zielińska",
    ordersCount: 7,
    email: "m.zielinska@gmail.com",
    phone: "+48 604 567 890",
    bikesCount: 2
  },
  {
    id: 6,
    name: "Krzysztof Dąbrowski",
    ordersCount: 15,
    email: "k.dabrowski@email.pl",
    phone: "+48 605 678 901",
    bikesCount: 4
  }
];

const mockBikes = [
  { id: 1, clientId: 1, manufacturer: "Giant", model: "TCR Advanced", type: "Szosowy" },
  { id: 2, clientId: 1, manufacturer: "Kross", model: "Level 6.0", type: "MTB" },
  { id: 3, clientId: 2, manufacturer: "Trek", model: "Domane SL5", type: "Szosowy" },
  { id: 4, clientId: 3, manufacturer: "Specialized", model: "Rockhopper", type: "MTB" },
  { id: 5, clientId: 3, manufacturer: "Canyon", model: "Grizl", type: "Gravel" },
  { id: 6, clientId: 3, manufacturer: "Rondo", model: "Ruut", type: "Gravel" }
];

const EditIcon = () => (
  <button className="text-gray-400 hover:text-gray-700 transition-colors">
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
  </button>
);

export default function ClientsPage() {

  const [selectedClient, setSelectedClient] = useState(null);
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  const [isAddBikeFormOpen, setIsAddBikeFormOpen] = useState(false);

  const handleAddClient = (e) => {
    e.preventDefault();
    console.log("Miejsce na przesłanie klienta do bazy");
    setIsAddFormOpen(false);
  };

  const handleEditClient = (e) => {
    e.preventDefault();
    console.log("Miejsce na przesłanie klienta do bazy");
    setIsEditFormOpen(false); 

  };

  const handleAddBike = (e) => {
    e.preventDefault();
    console.log("Miejsce na przesłanie roweru do bazy");
    setIsAddBikeFormOpen(false);
  };

  const clientOptions = mockClients.map(client => ({
    value: client.id,
    label: client.name
  }));

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Baza klientów</h1>
        <div className="flex gap-4">
          <Button onClick={() => setIsAddBikeFormOpen(true)}>+ Dodaj rower</Button>
          <Button onClick={() => setIsAddFormOpen(true)}>+ Dodaj klienta</Button>
        </div>  
      </div>

      <SearchInput placeholder="Szukaj klienta..."/>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grod-cols-3 gap-6">
        {mockClients.map(client => (
          <ClientCard 
            key={client.id} 
            client={client} 
            onClick={() => setSelectedClient(client)}
          />
        ))}
      </div>

      {/*Szczegóły klienta*/}
      <SlidePanel
        isOpen={!!selectedClient}
        onClose={() => setSelectedClient(null)}
      >
        {selectedClient && (
          <div className="space-y-6">

            <div className="flex justify-end px-1">
              <button onClick={() => setIsEditFormOpen(true)} className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#009ceb] hover:cursor-pointer transition-colors">
                <EditIcon />
                <span className="hidden sm:inline">Edytuj dane</span>
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center font-bold text-2xl shrink-0">
                  {selectedClient.name.split(' ').map(n => n[0]).join('').substring(0,2)}
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-2">{selectedClient.name}</h2>
                  
                  <div className="space-y-1 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {selectedClient.email}
                    </p>

                    <p className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {selectedClient.phone}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {selectedClient.notes && (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-center mb-3 pb-2">
                  <h3 className="text-lg font-semibold text-gray-800">Notatki</h3>
                </div>
                <p className="text-sm text-gray-600 min-h-[60px]">
                  {selectedClient.notes}
                </p>
              </div>
            )}

            {(() => {
              const clientBikes = mockBikes.filter(bike => bike.clientId === selectedClient.id);

              return (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Zarejestrowane rowery</h3>
                  </div> 

                  {clientBikes.length > 0 ? (
                    <div className="space-y-3">
                      {clientBikes.map(bike => (
                        <div
                          key={bike.id}
                          className="p-4 border border-gray-100 rounded-lg bg-gray-50 flex justify-between items-center"
                        >
                          <div>
                            <p className="font-semibold text-gray-800">
                              {bike.manufacturer} <span className="font-normal text-gray-600">{bike.model}</span>
                            </p>
                            <p className="text-xs text-gray-500 mt-1">{bike.type}</p>
                          </div>
                          <button className="text-sm font-medium text-[#009ceb] hover:underline">Historia</button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">Brak przypisanych rowerów</p>
                  )}

                </div>
              );
            })()}

            <div className="bg-gray-300 rounded text-gray-600 font-medium p-3 text-sm">
              Lista zamówień - w budowie
            </div>

          </div>
        )}
      </SlidePanel>
      
      {/*Formularz dodawnia klienta*/}
      <SlidePanel
        isOpen={isAddFormOpen}
        onClose={() => setIsAddFormOpen(false)}
      >
        
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 px-1">Nowy klient</h2>

          <form onSubmit={handleAddClient} className="flex flex-col gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Dane kontaktowe</h3>

              <Input
                label="Imie i nazwisko"
                placeholder="np. Jan kowalski"
                required={true}
              />

              <Input
                label="Adres e-mail"
                type="email"
                placeholder="np. jan.kowalski@email.com"
              />

              <Input
                label="Numer telefonu"
                type="tel"
                placeholder="np. +48 222 222 222"
                required={true}
              />
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex justify-between items-center mb-3 pb-2">
                <h3 className="text-lg font-semibold text-gray-800">
                  Notatki
                </h3>
              </div>
              
              <textarea 
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg text-sm bg-white placeholder-gray-400 text-gray-800 focus:outline-none 
                          focus:ring-2 focus:ring-[#009ceb]/50 focus:border-[#009ceb] min-h-[120px] resize-y"
                placeholder="Dodatkowe informacje o kliencie"
              ></textarea>
            </div>

            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setIsAddFormOpen(false)}
                className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              >Anuluj</button>

              <Button type='submit'>Zapisz klienta</Button>
            </div>
          </form>
        </div>
      </SlidePanel>

      {/*Formularz edycji klienta*/}
      <SlidePanel
        isOpen={isEditFormOpen}
        onClose={() => setIsEditFormOpen(false)}
      >
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 px-1">
            Edytuj dane
          </h2>
          
          <form 
            onSubmit={handleEditClient} 
            className="flex flex-col gap-6"
          >
            <div className="bg-white border border-gray-200 rounded-lg 
                            p-6 flex flex-col gap-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Dane kontaktowe
              </h3>

              <Input
                label="Imię i nazwisko"
                defaultValue={selectedClient?.name}
                required={true}
              />

              <Input
                label="Adres e-mail"
                type="email"
                defaultValue={selectedClient?.email}
              />

              <Input
                label="Numer telefonu"
                type="tel"
                defaultValue={selectedClient?.phone}
                required={true}
              />
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex justify-between items-center mb-3 pb-2">
                <h3 className="text-lg font-semibold text-gray-800">
                  Notatki
                </h3>
              </div>
              
              <textarea 
                defaultValue={selectedClient?.notes}
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg text-sm bg-white placeholder-gray-400 text-gray-800 
                           focus:outline-none focus:ring-2 focus:ring-[#009ceb]/50 focus:border-[#009ceb] min-h-[120px] resize-y"
                placeholder="Dodatkowe informacje o kliencie..."
              ></textarea>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setIsEditFormOpen(false)}
                className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              >Anuluj</button>

              <Button type="submit">Zapisz zmiany</Button>
            </div>
          </form>
        </div>
      </SlidePanel>

      {/* Formularz dodania roweru */}
      <SlidePanel 
        isOpen={isAddBikeFormOpen}
        onClose={() => setIsAddBikeFormOpen(false)}
      >
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 px-1">Nowy rower</h2>

            <form onSubmit={handleAddBike} className="flex flex-col gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col gap-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Dane roweru</h3>

                <Select
                  label="Klient"
                  options={clientOptions}
                  placeholder="Wybierz klienta..."
                  required={true}
                />
                <Input
                  label="Producent"
                  placeholder="np. Trek, Giant, Kross"
                  required={true}
                />
                <Input
                  label="Model"
                  placeholder="np. Domane SL5"
                  required={true}
                />
                <Input
                  label="Typ"
                  placeholder="np. Szosowy, MTB, Gravel"
                  required={true}
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddBikeFormOpen(false)}
                  className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-md transiton-colors"
                >Anuluj</button>

                <Button type="submit">Zapisz rower</Button>

              </div>
            </form>
        </div>
      </SlidePanel>
    </div>
  );
}
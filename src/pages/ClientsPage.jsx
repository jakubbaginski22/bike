import { useState } from "react";
import Button from "../components/Button";
import SearchInput from "../components/SearchInput";
import ClientCard from "../components/ClientCard";
import SlidePanel from "../components/SlidePanel";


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
    bikesCount: 1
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

const EditIcon = () => (
  <button className="text-gray-400 hover:text-gray-700 transition-colors">
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
  </button>
);

export default function ClientsPage() {

  const [selectedClient, setSelectedClient] = useState(null);

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Baza klientów</h1>
        <Button>
          + Dodaj klienta
        </Button>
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

      <SlidePanel
        isOpen={!!selectedClient}
        onClose={() => setSelectedClient(null)}
      >
        {selectedClient && (
          <div className="space-y-6">

            <div className="bg-white border-gray-800 rounded-lg p-6 relative">
              <div className="absolute top-4 right-4"><EditIcon /></div>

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

            <div className="bg-white border border-gray-800 rounded-lg p-6 relative">
              <div className="flex justify-between items-center mb-3 pb-2 border-b-4 border-black">
                <h3 className="text-lg font-semibold text-gray-800">Notatki</h3>
                <EditIcon />
              </div>

              <p className="text-sm text-gray-600 min-h-[60px]">
                {selectedClient.notes || "Brak notatek dla tego klienta."}
              </p>
            </div>

            <div className="bg-gray-300 rounded text-gray-600 font-medium p-3 text-sm">
              Lista zamówień - w budowie
            </div>

            <div className="bg-gray-300 rounded text-gray-600 font-medium p-3 text-sm">
              Lista rowerów - w budowie
            </div>

          </div>
        )}
      </SlidePanel>
    </div>
  );
}
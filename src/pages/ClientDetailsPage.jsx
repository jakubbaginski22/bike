import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import SlidePanel from "../components/SlidePanel";
import Input from "../components/Input";
import Select from "../components/Select";


const mockBikes = [
  { id: 1, clientId: 1, manufacturer: "Giant", model: "TCR Advanced", type: "Szosowy" },
  { id: 2, clientId: 1, manufacturer: "Kross", model: "Level 6.0", type: "MTB" },
  { id: 3, clientId: 2, manufacturer: "Trek", model: "Domane SL5", type: "Szosowy" }
];

const EditIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
);

export default function ClientDetailsPage() {
  const { id } = useParams(); // Odczytujemy ID z paska adresu URL
  const navigate = useNavigate();
  
  // Szukamy klienta w naszej bazie (zamieniamy id na liczbę)
  const client = mockClients.find(c => c.id === parseInt(id));

  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  const [isAddBikeFormOpen, setIsAddBikeFormOpen] = useState(false);

  // Zabezpieczenie: jeśli wpiszesz w URL ID klienta, którego nie ma
  if (!client) {
    return <div className="p-8 text-red-500">Nie znaleziono klienta.</div>;
  }

  // Rowery dla tego konkretnego klienta
  const clientBikes = mockBikes.filter(bike => bike.clientId === client.id);

  return (
    <div className="p-8">
      {/* Przycisk powrotu do pełnej listy */}
      <button 
        onClick={() => navigate('/clients')}
        className="text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 flex items-center gap-2 transition-colors"
      >
        <span>&larr;</span> Wróć do bazy klientów
      </button>

      {/* NAGŁÓWEK KARTY KLIENTA */}
      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center font-bold text-2xl shrink-0">
            {client.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{client.name}</h1>
            <p className="text-gray-500 mt-1">{client.email} • {client.phone}</p>
          </div>
        </div>

        {/* Przyciski akcji (Dodaj rower, Edytuj profil) */}
        <div className="flex gap-3">
          <Button onClick={() => setIsAddBikeFormOpen(true)}>
            + Dodaj rower
          </Button>
          <button 
            onClick={() => setIsEditFormOpen(true)} 
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
          >
            <EditIcon /> Edytuj profil
          </button>
        </div>
      </div>

      {/* GRID Z INFORMACJAMI: np. 2 kolumny na dużym ekranie */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Kolumna lewa: Notatki i Rowery */}
        <div className="space-y-6">
          {client.notes && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Notatki</h3>
              <p className="text-sm text-gray-600">{client.notes}</p>
            </div>
          )}

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Zarejestrowane rowery</h3>
            {clientBikes.length > 0 ? (
              <div className="space-y-3">
                {clientBikes.map(bike => (
                  <div key={bike.id} className="p-4 border border-gray-100 rounded-lg bg-gray-50 flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-800">{bike.manufacturer} <span className="font-normal text-gray-600">{bike.model}</span></p>
                      <p className="text-xs text-gray-500 mt-1">{bike.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">Brak rowerów w bazie.</p>
            )}
          </div>
        </div>

        {/* Kolumna prawa: Zamówienia */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Historia zleceń</h3>
            <div className="bg-gray-100 rounded text-gray-500 text-sm p-4 text-center">
              Tu wstawimy historię zamówień klienta
            </div>
          </div>
        </div>

      </div>

      {/* SlidePanel: Formularz edycji (skopiuj zawartość formularza edycji z poprzednich kroków) */}
      <SlidePanel isOpen={isEditFormOpen} onClose={() => setIsEditFormOpen(false)}>
          {/* ... Twój formularz edycji ... */}
      </SlidePanel>

      {/* SlidePanel: Formularz roweru (skopiuj zawartość formularza roweru z poprzednich kroków) */}
      <SlidePanel isOpen={isAddBikeFormOpen} onClose={() => setIsAddBikeFormOpen(false)}>
          {/* ... Twój formularz dodawania roweru ... */}
      </SlidePanel>

    </div>
  );
}
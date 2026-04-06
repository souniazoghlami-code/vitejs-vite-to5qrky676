import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "sonia-travel-deluxe-v21";

const tripTypes = {
  city: {
    label: "Städtetrip",
    capsule: [
      "Blazer oder Statement-Jacke",
      "2 vielseitige Tops",
      "1 Jeans oder City-Hose",
      "1 Kleid für Dinner / Brunch",
      "Leichte Schicht für abends",
    ],
    extras: ["Powerbank", "Crossbody-Tasche", "Ladekabel", "Sonnenbrille"],
  },
  business: {
    label: "Business",
    capsule: [
      "1 Business-Blazer",
      "2 business-taugliche Oberteile",
      "1 Stoffhose oder smarter Look",
      "1 Reserve-Outfit",
      "1 Abendoption für Dinner / Termin",
    ],
    extras: [
      "Laptop + Ladegerät",
      "Unterlagen / Buchungsdaten",
      "Notizbuch",
      "Kamm",
      "Mini-Steamer oder Anti-Knitter-Spray",
    ],
  },
  beach: {
    label: "Strand",
    capsule: [
      "2 luftige Kleider / Kaftane",
      "2 Badeoutfits",
      "1 leichtes Abendteil",
      "1 luftige Hose oder Shorts",
      "1 Überwurf",
    ],
    extras: [
      "Sonnencreme",
      "After-Sun",
      "Strandtasche",
      "Sonnenhut",
      "Wasserflasche",
    ],
  },
};

const oscarPack = [
  "Oskars Futter",
  "Napf",
  "Leine + Geschirr",
  "Kotbeutel",
  "Hundedecke",
  "Leckerli",
  "Impfpass / Unterlagen",
  "Medikamente / Pflege",
];

const jewelryModes = {
  low: {
    label: "Low Profile",
    items: ["Minimaler Schmuck", "Nichts Auffälliges", "Sicher & clean"],
  },
  balanced: {
    label: "Balanced",
    items: ["Dezent + 1 Highlight", "Flexible Kombination", "Ein Tages- und ein Abendstück"],
  },
  statement: {
    label: "Statement",
    items: ["Layering-Optionen", "Mehrere sichtbare Stücke", "Statement-Schmuck für City"],
  },
};

const budgetCategories = ["Hotel", "Essen", "Transport", "Shopping", "Aktivitäten", "Oscar", "Sonstiges"];
const bookingTypes = ["Flug", "Hotel", "Zug", "Restaurant", "Transfer", "Termin"];
const placeTypes = ["Restaurant", "Café", "Spot", "Shopping", "Bar", "Beach Club"];

const uid = () => Math.random().toString(36).slice(2, 10);

function formatMoney(value) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(Number(value || 0));
}

function fileToDataUrl(file, callback) {
  const reader = new FileReader();
  reader.onload = () => callback(reader.result);
  reader.readAsDataURL(file);
}

function buildCapsule(trip) {
  const baseType = tripTypes[trip.type] || tripTypes.city;

  const wardrobe = [...baseType.capsule];
  const extras = [...baseType.extras];

  if (trip.hybrid) {
    wardrobe.push("1 Hybrid-Look: City + Beach tauglich");
    wardrobe.push("1 Strandkleid oder Kaftan");
    extras.push("Slides / Strand-Schuhe");
    extras.push("Badeoutfit");
  }

  const shoes = [
    "Bequeme Alltagsschuhe",
    "Smartes Paar für Tagsüber / Dinner",
    "Abendschuhe / Statement-Schuhe",
  ];

  if (trip.type === "beach" || trip.hybrid) {
    shoes.push("Slides / Flip-Flops");
  }

  const skincare = ["Reinigung", "1 Serum", "Creme", "SPF"];

  const makeup = [
    "Foundation oder Tint",
    "Concealer",
    "Mascara",
    "Blush / Bronzer",
    "1–2 Lippenstifte",
  ];

  const businessSmart =
    trip.type === "business"
      ? ["Laptop", "Ladegerät", "Kamm", "Dokumente", "Notizbuch", "Pflege light"]
      : [];

  const forgetMe = ["Kamm", "Ladegeräte", "Schmuck", "Dokumente", "Powerbank"];

  return {
    wardrobe,
    shoes,
    jewelry: jewelryModes[trip.jewelryMode]?.items || jewelryModes.balanced.items,
    skincare,
    makeup,
    businessSmart,
    extras,
    oscar: trip.includeOscar ? oscarPack : [],
    forgetMe,
  };
}

function getResponsiveStyles() {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 900;
  const isSmall = typeof window !== "undefined" && window.innerWidth < 560;

  return {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #eef5f7 0%, #dfecef 40%, #f6efe9 100%)",
      color: "#1f2328",
      fontFamily: "Arial, sans-serif",
      padding: isSmall ? "10px" : "16px",
    },
    container: {
      maxWidth: "1320px",
      margin: "0 auto",
    },
    hero: {
      background: "linear-gradient(135deg, rgba(255,255,255,0.94), rgba(245,250,251,0.96))",
      borderRadius: "24px",
      padding: isSmall ? "16px" : "22px",
      boxShadow: "0 10px 28px rgba(67,90,99,0.12)",
      marginBottom: "16px",
      border: "1px solid rgba(128,162,173,0.18)",
    },
    heroTag: {
      display: "inline-block",
      background: "#436d7a",
      color: "white",
      borderRadius: "999px",
      padding: "8px 12px",
      fontSize: "12px",
      fontWeight: 700,
      marginBottom: "10px",
    },
    shell: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "340px 1fr",
      gap: "16px",
      alignItems: "start",
    },
    card: {
      background: "rgba(255,255,255,0.95)",
      borderRadius: "22px",
      padding: isSmall ? "14px" : "18px",
      boxShadow: "0 8px 24px rgba(67,90,99,0.10)",
      border: "1px solid rgba(128,162,173,0.16)",
      marginBottom: "14px",
    },
    darkCard: {
      background: "linear-gradient(180deg, #29424a, #1f3339)",
      color: "white",
      borderRadius: "22px",
      padding: isSmall ? "14px" : "18px",
      boxShadow: "0 10px 24px rgba(0,0,0,0.18)",
    },
    sectionTitle: {
      fontSize: isSmall ? "18px" : "20px",
      fontWeight: 700,
      marginBottom: "12px",
    },
    input: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: "16px",
      border: "1px solid #cfdde1",
      marginBottom: "10px",
      boxSizing: "border-box",
      fontSize: "14px",
      background: "white",
    },
    inputDark: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: "16px",
      border: "1px solid rgba(255,255,255,0.16)",
      marginBottom: "10px",
      boxSizing: "border-box",
      fontSize: "14px",
      background: "rgba(255,255,255,0.08)",
      color: "white",
    },
    textarea: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: "16px",
      border: "1px solid #cfdde1",
      marginBottom: "10px",
      boxSizing: "border-box",
      fontSize: "14px",
      background: "white",
      minHeight: "110px",
      resize: "vertical",
    },
    button: {
      background: "linear-gradient(135deg, #436d7a, #7ea6b0)",
      color: "white",
      border: "none",
      borderRadius: "16px",
      padding: "14px 18px",
      cursor: "pointer",
      fontWeight: 700,
      fontSize: "15px",
    },
    buttonFull: {
      width: "100%",
      background: "linear-gradient(135deg, #9d8263, #436d7a)",
      color: "white",
      border: "none",
      borderRadius: "16px",
      padding: "14px 18px",
      cursor: "pointer",
      fontWeight: 700,
      fontSize: "15px",
    },
    softButton: {
      background: "#e7f0f2",
      color: "#355963",
      border: "none",
      borderRadius: "12px",
      padding: "8px 12px",
      cursor: "pointer",
      fontWeight: 700,
    },
    dangerButton: {
      background: "#f4dfdf",
      color: "#7b3f3f",
      border: "none",
      borderRadius: "12px",
      padding: "8px 12px",
      cursor: "pointer",
      fontWeight: 700,
    },
    tripButton: {
      width: "100%",
      textAlign: "left",
      padding: "14px",
      borderRadius: "18px",
      border: "1px solid #dce8eb",
      background: "white",
      marginBottom: "10px",
      cursor: "pointer",
    },
    tripButtonActive: {
      width: "100%",
      textAlign: "left",
      padding: "14px",
      borderRadius: "18px",
      border: "1px solid #436d7a",
      background: "linear-gradient(135deg, #436d7a, #7ea6b0)",
      color: "white",
      marginBottom: "10px",
      cursor: "pointer",
    },
    tabs: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px",
      marginBottom: "16px",
    },
    tab: {
      border: "1px solid #dce8eb",
      background: "rgba(255,255,255,0.95)",
      borderRadius: "999px",
      padding: "10px 14px",
      cursor: "pointer",
      fontWeight: 700,
      color: "#355963",
      fontSize: isSmall ? "13px" : "14px",
    },
    tabActive: {
      border: "1px solid #436d7a",
      background: "linear-gradient(135deg, #436d7a, #7ea6b0)",
      color: "white",
      borderRadius: "999px",
      padding: "10px 14px",
      cursor: "pointer",
      fontWeight: 700,
      fontSize: isSmall ? "13px" : "14px",
    },
    statGrid: {
      display: "grid",
      gridTemplateColumns: isSmall ? "1fr 1fr" : "repeat(auto-fit, minmax(170px, 1fr))",
      gap: "12px",
      marginBottom: "16px",
    },
    statBox: {
      background: "linear-gradient(180deg, #f8fbfc, #edf4f6)",
      borderRadius: "18px",
      padding: "14px",
      border: "1px solid #dce8eb",
      minHeight: "72px",
    },
    listItem: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: "10px",
      padding: "12px",
      borderRadius: "14px",
      border: "1px solid #dce8eb",
      background: "white",
      marginBottom: "14px",
    },
    capsuleSection: {
      background: "linear-gradient(180deg, #f8fbfc, #eef4f6)",
      borderRadius: "20px",
      padding: "14px",
      border: "1px solid #dce8eb",
      marginBottom: "14px",
    },
    badge: {
      display: "inline-block",
      background: "#e7f0f2",
      color: "#355963",
      borderRadius: "999px",
      padding: "6px 10px",
      fontSize: "12px",
      marginRight: "8px",
      marginBottom: "8px",
      fontWeight: 700,
    },
    twoCol: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
      gap: "16px",
    },
    small: {
      fontSize: "13px",
      color: "#5f6f75",
    },
    imagePreview: {
      width: "100%",
      maxWidth: isSmall ? "100%" : "220px",
      borderRadius: "14px",
      marginTop: "10px",
      display: "block",
      border: "1px solid #dce8eb",
    },
    mobileDate: {
      fontSize: isSmall ? "12px" : "13px",
      opacity: 0.9,
      marginTop: "6px",
      lineHeight: 1.4,
      display: "block",
      whiteSpace: "normal",
      wordBreak: "break-word",
    },
  };
}

export default function App() {
  const [viewportWidth, setViewportWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  const s = getResponsiveStyles();

  const [trips, setTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [editingTrip, setEditingTrip] = useState(false);

  const [tripForm, setTripForm] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    type: "city",
    hybrid: false,
    jewelryMode: "balanced",
    budget: "",
    includeOscar: false,
  });

  const [editTripForm, setEditTripForm] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    type: "city",
    hybrid: false,
    jewelryMode: "balanced",
    budget: "",
    includeOscar: false,
  });

  const [packItem, setPackItem] = useState("");
  const [expenseForm, setExpenseForm] = useState({ title: "", amount: "", category: "Hotel" });

  const [bookingForm, setBookingForm] = useState({
    type: "Flug",
    title: "",
    ref: "",
    notes: "",
    image: null,
  });

  const [noteText, setNoteText] = useState("");
  const [noteImage, setNoteImage] = useState(null);

  const [placeForm, setPlaceForm] = useState({
    title: "",
    type: "Restaurant",
    note: "",
    image: null,
  });

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      setTrips(saved.trips || []);
      setSelectedTripId(saved.selectedTripId || saved.trips?.[0]?.id || null);
    } catch {
      setTrips([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ trips, selectedTripId }));
  }, [trips, selectedTripId]);

  const selectedTrip = useMemo(
    () => trips.find((trip) => trip.id === selectedTripId) || null,
    [trips, selectedTripId]
  );

  const totalSpent = useMemo(
    () => (selectedTrip?.expenses || []).reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [selectedTrip]
  );

  const budgetLeft = Number(selectedTrip?.budget || 0) - totalSpent;
  const capsule = useMemo(() => (selectedTrip ? buildCapsule(selectedTrip) : null), [selectedTrip]);

  const countdown = useMemo(() => {
    if (!selectedTrip?.startDate) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(selectedTrip.startDate);
    start.setHours(0, 0, 0, 0);
    return Math.ceil((start - today) / (1000 * 60 * 60 * 24));
  }, [selectedTrip]);

  const byCategory = useMemo(() => {
    const map = {};
    budgetCategories.forEach((cat) => {
      map[cat] = 0;
    });
    (selectedTrip?.expenses || []).forEach((item) => {
      map[item.category] = (map[item.category] || 0) + Number(item.amount || 0);
    });
    return map;
  }, [selectedTrip]);

  const doneCount = selectedTrip ? selectedTrip.checklist.filter((item) => item.done).length : 0;
  const dailyBudget =
    selectedTrip?.startDate && selectedTrip?.endDate && selectedTrip?.budget
      ? Math.max(
          budgetLeft /
            Math.max(
              1,
              Math.ceil(
                (new Date(selectedTrip.endDate) - new Date(selectedTrip.startDate)) /
                  (1000 * 60 * 60 * 24) +
                  1
              )
            ),
          0
        )
      : 0;

  function updateSelectedTrip(updater) {
    setTrips((prev) => prev.map((trip) => (trip.id === selectedTripId ? updater(trip) : trip)));
  }

  function createTrip() {
    if (!tripForm.title || !tripForm.destination) return;

    const newTrip = {
      id: uid(),
      ...tripForm,
      budget: Number(tripForm.budget || 0),
      checklist: [],
      expenses: [],
      bookings: [],
      notes: [],
      places: [],
    };

    const cap = buildCapsule(newTrip);
    const initialChecklist = [
      ...cap.wardrobe,
      ...cap.shoes,
      ...cap.jewelry,
      ...cap.skincare,
      ...cap.makeup,
      ...cap.businessSmart,
      ...cap.extras,
      ...cap.oscar,
      ...cap.forgetMe,
    ].map((text) => ({ id: uid(), text, done: false }));

    newTrip.checklist = initialChecklist;

    setTrips([newTrip, ...trips]);
    setSelectedTripId(newTrip.id);
    setActiveTab("overview");

    setTripForm({
      title: "",
      destination: "",
      startDate: "",
      endDate: "",
      type: "city",
      hybrid: false,
      jewelryMode: "balanced",
      budget: "",
      includeOscar: false,
    });
  }

  function startEditTrip() {
    if (!selectedTrip) return;
    setEditTripForm({
      title: selectedTrip.title || "",
      destination: selectedTrip.destination || "",
      startDate: selectedTrip.startDate || "",
      endDate: selectedTrip.endDate || "",
      type: selectedTrip.type || "city",
      hybrid: !!selectedTrip.hybrid,
      jewelryMode: selectedTrip.jewelryMode || "balanced",
      budget: selectedTrip.budget || "",
      includeOscar: !!selectedTrip.includeOscar,
    });
    setEditingTrip(true);
  }

  function saveTripChanges() {
    if (!selectedTrip || !editTripForm.title || !editTripForm.destination) return;

    setTrips((prev) =>
      prev.map((trip) => {
        if (trip.id !== selectedTripId) return trip;

        const updatedCore = {
          ...trip,
          ...editTripForm,
          budget: Number(editTripForm.budget || 0),
        };

        return updatedCore;
      })
    );

    setEditingTrip(false);
  }

  function cancelTripChanges() {
    setEditingTrip(false);
  }

  function deleteTrip(id) {
    const next = trips.filter((trip) => trip.id !== id);
    setTrips(next);
    if (selectedTripId === id) setSelectedTripId(next[0]?.id || null);
  }

  function addPackItem() {
    if (!packItem.trim()) return;
    updateSelectedTrip((trip) => ({
      ...trip,
      checklist: [...trip.checklist, { id: uid(), text: packItem.trim(), done: false }],
    }));
    setPackItem("");
  }

  function toggleChecklist(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      checklist: trip.checklist.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    }));
  }

  function removeChecklist(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      checklist: trip.checklist.filter((item) => item.id !== id),
    }));
  }

  function addExpense() {
    if (!expenseForm.title || !expenseForm.amount) return;
    updateSelectedTrip((trip) => ({
      ...trip,
      expenses: [{ id: uid(), ...expenseForm, amount: Number(expenseForm.amount) }, ...trip.expenses],
    }));
    setExpenseForm({ title: "", amount: "", category: "Hotel" });
  }

  function removeExpense(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      expenses: trip.expenses.filter((item) => item.id !== id),
    }));
  }

  function addBooking() {
    if (!bookingForm.title.trim()) return;

    updateSelectedTrip((trip) => ({
      ...trip,
      bookings: [{ id: uid(), ...bookingForm }, ...(trip.bookings || [])],
    }));

    setBookingForm({
      type: "Flug",
      title: "",
      ref: "",
      notes: "",
      image: null,
    });
  }

  function removeBooking(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      bookings: trip.bookings.filter((item) => item.id !== id),
    }));
  }

  function addNote() {
    if (!noteText.trim() && !noteImage) return;

    updateSelectedTrip((trip) => ({
      ...trip,
      notes: [
        {
          id: uid(),
          text: noteText.trim(),
          image: noteImage,
          createdAt: new Date().toLocaleString("de-DE"),
        },
        ...(trip.notes || []),
      ],
    }));

    setNoteText("");
    setNoteImage(null);
  }

  function addPlace() {
    if (!placeForm.title.trim()) return;

    updateSelectedTrip((trip) => ({
      ...trip,
      places: [{ id: uid(), ...placeForm }, ...(trip.places || [])],
    }));

    setPlaceForm({
      title: "",
      type: "Restaurant",
      note: "",
      image: null,
    });
  }

  function removePlace(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      places: trip.places.filter((item) => item.id !== id),
    }));
  }

  return (
    <div style={s.page}>
      <div style={s.container}>
        <div style={s.hero}>
          <div style={s.heroTag}>SONIA PRIVATE</div>
          <h1 style={{ margin: 0, fontSize: viewportWidth < 560 ? 28 : 36 }}>Sonias persönliche Reiseapp</h1>
          <p style={{ color: "#5f6f75", lineHeight: 1.7, maxWidth: 900, marginBottom: 0 }}>
            Dein persönlicher Reiseplaner für Trips, Capsule, Packliste, Budget, Buchungen, Places und Notizen
            mit Bildern.
          </p>
        </div>

        <div style={s.shell}>
          <div>
            <div style={s.darkCard}>
              <div style={s.sectionTitle}>Neuen Trip anlegen</div>

              <input
                style={s.inputDark}
                placeholder="Trip-Name"
                value={tripForm.title}
                onChange={(e) => setTripForm({ ...tripForm, title: e.target.value })}
              />

              <input
                style={s.inputDark}
                placeholder="Destination"
                value={tripForm.destination}
                onChange={(e) => setTripForm({ ...tripForm, destination: e.target.value })}
              />

              <input
                style={s.inputDark}
                type="date"
                value={tripForm.startDate}
                onChange={(e) => setTripForm({ ...tripForm, startDate: e.target.value })}
              />

              <input
                style={s.inputDark}
                type="date"
                value={tripForm.endDate}
                onChange={(e) => setTripForm({ ...tripForm, endDate: e.target.value })}
              />

              <select
                style={s.inputDark}
                value={tripForm.type}
                onChange={(e) => setTripForm({ ...tripForm, type: e.target.value })}
              >
                <option value="city">Städtetrip</option>
                <option value="business">Business</option>
                <option value="beach">Strand</option>
              </select>

              <select
                style={s.inputDark}
                value={tripForm.jewelryMode}
                onChange={(e) => setTripForm({ ...tripForm, jewelryMode: e.target.value })}
              >
                <option value="low">Low Profile</option>
                <option value="balanced">Balanced</option>
                <option value="statement">Statement</option>
              </select>

              <input
                style={s.inputDark}
                type="number"
                placeholder="Budget in €"
                value={tripForm.budget}
                onChange={(e) => setTripForm({ ...tripForm, budget: e.target.value })}
              />

              <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <input
                  type="checkbox"
                  checked={tripForm.hybrid}
                  onChange={(e) => setTripForm({ ...tripForm, hybrid: e.target.checked })}
                />
                Hybrid (City + Beach)
              </label>

              <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <input
                  type="checkbox"
                  checked={tripForm.includeOscar}
                  onChange={(e) => setTripForm({ ...tripForm, includeOscar: e.target.checked })}
                />
                Oscar kommt mit
              </label>

              <button style={s.buttonFull} onClick={createTrip}>
                Trip speichern
              </button>
            </div>

            <div style={{ ...s.card, marginTop: 18 }}>
              <div style={s.sectionTitle}>Meine Trips</div>

              {trips.length === 0 ? (
                <div style={s.small}>Noch kein Trip angelegt.</div>
              ) : (
                trips.map((trip) => (
                  <div key={trip.id}>
                    <button
                      style={selectedTripId === trip.id ? s.tripButtonActive : s.tripButton}
                      onClick={() => setSelectedTripId(trip.id)}
                    >
                      <div style={{ fontWeight: 700 }}>{trip.title}</div>
                      <div style={{ fontSize: 13, opacity: 0.9 }}>{trip.destination}</div>
                      <span style={s.mobileDate}>
                        {trip.startDate || "ohne Datum"}
                        {trip.endDate ? ` bis ${trip.endDate}` : ""}
                      </span>
                      <div style={{ fontSize: 12, opacity: 0.9, marginTop: 6 }}>
                        {tripTypes[trip.type]?.label}
                        {trip.hybrid ? " + Hybrid" : ""}
                      </div>
                    </button>
                    <button style={s.dangerButton} onClick={() => deleteTrip(trip.id)}>
                      Löschen
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            {!selectedTrip ? (
              <div style={s.card}>
                <h2>Noch kein Trip ausgewählt</h2>
                <p style={s.small}>
                  Lege links deinen ersten Trip an. Danach kannst du ihn jederzeit bearbeiten.
                </p>
              </div>
            ) : (
              <>
                <div style={s.card}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                    <div>
                      <div style={{ fontSize: 22, fontWeight: 700 }}>{selectedTrip.title}</div>
                      <div style={s.small}>{selectedTrip.destination}</div>
                    </div>
                    {!editingTrip ? (
                      <button style={s.button} onClick={startEditTrip}>
                        Trip bearbeiten
                      </button>
                    ) : null}
                  </div>

                  {editingTrip && (
                    <div style={{ marginTop: 16 }}>
                      <input
                        style={s.input}
                        placeholder="Trip-Name"
                        value={editTripForm.title}
                        onChange={(e) => setEditTripForm({ ...editTripForm, title: e.target.value })}
                      />
                      <input
                        style={s.input}
                        placeholder="Destination"
                        value={editTripForm.destination}
                        onChange={(e) => setEditTripForm({ ...editTripForm, destination: e.target.value })}
                      />
                      <input
                        style={s.input}
                        type="date"
                        value={editTripForm.startDate}
                        onChange={(e) => setEditTripForm({ ...editTripForm, startDate: e.target.value })}
                      />
                      <input
                        style={s.input}
                        type="date"
                        value={editTripForm.endDate}
                        onChange={(e) => setEditTripForm({ ...editTripForm, endDate: e.target.value })}
                      />
                      <select
                        style={s.input}
                        value={editTripForm.type}
                        onChange={(e) => setEditTripForm({ ...editTripForm, type: e.target.value })}
                      >
                        <option value="city">Städtetrip</option>
                        <option value="business">Business</option>
                        <option value="beach">Strand</option>
                      </select>
                      <select
                        style={s.input}
                        value={editTripForm.jewelryMode}
                        onChange={(e) => setEditTripForm({ ...editTripForm, jewelryMode: e.target.value })}
                      >
                        <option value="low">Low Profile</option>
                        <option value="balanced">Balanced</option>
                        <option value="statement">Statement</option>
                      </select>
                      <input
                        style={s.input}
                        type="number"
                        placeholder="Budget in €"
                        value={editTripForm.budget}
                        onChange={(e) => setEditTripForm({ ...editTripForm, budget: e.target.value })}
                      />

                      <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                        <input
                          type="checkbox"
                          checked={editTripForm.hybrid}
                          onChange={(e) => setEditTripForm({ ...editTripForm, hybrid: e.target.checked })}
                        />
                        Hybrid (City + Beach)
                      </label>

                      <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                        <input
                          type="checkbox"
                          checked={editTripForm.includeOscar}
                          onChange={(e) => setEditTripForm({ ...editTripForm, includeOscar: e.target.checked })}
                        />
                        Oscar kommt mit
                      </label>

                      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                        <button style={s.button} onClick={saveTripChanges}>
                          Änderungen speichern
                        </button>
                        <button style={s.softButton} onClick={cancelTripChanges}>
                          Abbrechen
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div style={s.tabs}>
                  {[
                    ["overview", "Übersicht"],
                    ["capsule", "Capsule"],
                    ["pack", "Packliste"],
                    ["places", "Places"],
                    ["budget", "Budget"],
                    ["bookings", "Buchungen"],
                    ["notes", "Notizen"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      style={activeTab === key ? s.tabActive : s.tab}
                      onClick={() => setActiveTab(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {activeTab === "overview" && (
                  <div style={s.card}>
                    <div style={s.statGrid}>
                      <div style={s.statBox}>
                        <strong>Destination</strong>
                        <br />
                        {selectedTrip.destination}
                      </div>
                      <div style={s.statBox}>
                        <strong>Typ</strong>
                        <br />
                        {tripTypes[selectedTrip.type]?.label}
                        {selectedTrip.hybrid ? " + Hybrid" : ""}
                      </div>
                      <div style={s.statBox}>
                        <strong>Budget übrig</strong>
                        <br />
                        {formatMoney(budgetLeft)}
                      </div>
                      <div style={s.statBox}>
                        <strong>Packstatus</strong>
                        <br />
                        {doneCount}/{selectedTrip.checklist.length}
                      </div>
                      <div style={s.statBox}>
                        <strong>Countdown</strong>
                        <br />
                        {countdown === null ? "—" : countdown > 0 ? `${countdown} Tage` : countdown === 0 ? "Heute" : "läuft"}
                      </div>
                      <div style={s.statBox}>
                        <strong>Pro Tag verfügbar</strong>
                        <br />
                        {formatMoney(dailyBudget)}
                      </div>
                    </div>

                    <div>
                      <span style={s.badge}>{jewelryModes[selectedTrip.jewelryMode]?.label}</span>
                      <span style={s.badge}>{selectedTrip.includeOscar ? "Mit Oscar" : "Ohne Oscar"}</span>
                      {selectedTrip.hybrid && <span style={s.badge}>City + Beach</span>}
                    </div>
                  </div>
                )}

                {activeTab === "capsule" && capsule && (
                  <div style={s.card}>
                    <div style={s.sectionTitle}>Deine Capsule</div>

                    {[
                      ["Wardrobe", capsule.wardrobe],
                      ["Schuhe", capsule.shoes],
                      ["Schmuck", capsule.jewelry],
                      ["Skincare", capsule.skincare],
                      ["Make-up", capsule.makeup],
                      ["Business Smart", capsule.businessSmart],
                      ["Extras", capsule.extras],
                      ["Oscar", capsule.oscar],
                      ["Vergesse ich immer", capsule.forgetMe],
                    ].map(([title, items]) =>
                      items && items.length > 0 ? (
                        <div key={title} style={s.capsuleSection}>
                          <div style={{ fontWeight: 700, marginBottom: 8 }}>{title}</div>
                          {items.map((item, index) => (
                            <div key={index} style={{ marginBottom: 6 }}>
                              {item}
                            </div>
                          ))}
                        </div>
                      ) : null
                    )}
                  </div>
                )}

                {activeTab === "pack" && (
                  <div style={s.card}>
                    <div style={s.sectionTitle}>Packliste</div>

                    <input
                      style={s.input}
                      placeholder="Eigenen Punkt ergänzen"
                      value={packItem}
                      onChange={(e) => setPackItem(e.target.value)}
                    />

                    <button style={{ ...s.button, marginBottom: 16 }} onClick={addPackItem}>
                      Hinzufügen
                    </button>

                    {selectedTrip.checklist.map((item) => (
                      <div key={item.id} style={s.listItem}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <input type="checkbox" checked={item.done} onChange={() => toggleChecklist(item.id)} />
                          <span style={{ textDecoration: item.done ? "line-through" : "none" }}>{item.text}</span>
                        </div>
                        <button style={s.softButton} onClick={() => removeChecklist(item.id)}>
                          X
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "places" && (
                  <div style={s.card}>
                    <div style={s.sectionTitle}>Places</div>

                    <input
                      style={s.input}
                      placeholder="Name"
                      value={placeForm.title}
                      onChange={(e) => setPlaceForm({ ...placeForm, title: e.target.value })}
                    />

                    <select
                      style={s.input}
                      value={placeForm.type}
                      onChange={(e) => setPlaceForm({ ...placeForm, type: e.target.value })}
                    >
                      {placeTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>

                    <textarea
                      style={s.textarea}
                      placeholder="Notiz"
                      value={placeForm.note}
                      onChange={(e) => setPlaceForm({ ...placeForm, note: e.target.value })}
                    />

                    <input
                      style={s.input}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          fileToDataUrl(file, (result) => setPlaceForm({ ...placeForm, image: result }));
                        }
                      }}
                    />

                    {placeForm.image && <img src={placeForm.image} alt="Place Preview" style={s.imagePreview} />}

                    <button style={{ ...s.button, marginBottom: 16 }} onClick={addPlace}>
                      Place speichern
                    </button>

                    {(selectedTrip.places || []).length === 0 ? (
                      <div style={s.small}>Noch keine Places gespeichert.</div>
                    ) : (
                      selectedTrip.places.map((item) => (
                        <div key={item.id} style={s.listItem}>
                          <div style={{ flex: 1 }}>
                            <div style={s.small}>{item.type}</div>
                            <strong>{item.title}</strong>
                            {item.note ? <div style={{ marginTop: 6 }}>{item.note}</div> : null}
                            {item.image ? <img src={item.image} alt={item.title} style={s.imagePreview} /> : null}
                          </div>
                          <button style={s.softButton} onClick={() => removePlace(item.id)}>
                            X
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === "budget" && (
                  <div style={s.card}>
                    <div style={s.sectionTitle}>Budget</div>

                    <input
                      style={s.input}
                      placeholder="Ausgabe"
                      value={expenseForm.title}
                      onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })}
                    />

                    <input
                      style={s.input}
                      type="number"
                      placeholder="Betrag"
                      value={expenseForm.amount}
                      onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                    />

                    <select
                      style={s.input}
                      value={expenseForm.category}
                      onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                    >
                      {budgetCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>

                    <button style={{ ...s.button, marginBottom: 16 }} onClick={addExpense}>
                      Speichern
                    </button>

                    <div style={s.statGrid}>
                      {budgetCategories.map((cat) => (
                        <div key={cat} style={s.statBox}>
                          <strong>{cat}</strong>
                          <br />
                          {formatMoney(byCategory[cat])}
                        </div>
                      ))}
                    </div>

                    {(selectedTrip.expenses || []).map((item) => (
                      <div key={item.id} style={s.listItem}>
                        <div>
                          <strong>{item.title}</strong>
                          <br />
                          <span style={s.small}>{item.category}</span>
                        </div>
                        <div>
                          <strong>{formatMoney(item.amount)}</strong>{" "}
                          <button style={s.softButton} onClick={() => removeExpense(item.id)}>
                            X
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "bookings" && (
                  <div style={s.card}>
                    <div style={s.sectionTitle}>Buchungen</div>

                    <select
                      style={s.input}
                      value={bookingForm.type}
                      onChange={(e) => setBookingForm({ ...bookingForm, type: e.target.value })}
                    >
                      {bookingTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>

                    <input
                      style={s.input}
                      placeholder="Titel"
                      value={bookingForm.title}
                      onChange={(e) => setBookingForm({ ...bookingForm, title: e.target.value })}
                    />

                    <input
                      style={s.input}
                      placeholder="Referenz"
                      value={bookingForm.ref}
                      onChange={(e) => setBookingForm({ ...bookingForm, ref: e.target.value })}
                    />

                    <textarea
                      style={s.textarea}
                      placeholder="Notizen"
                      value={bookingForm.notes}
                      onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                    />

                    <input
                      style={s.input}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          fileToDataUrl(file, (result) => setBookingForm({ ...bookingForm, image: result }));
                        }
                      }}
                    />

                    {bookingForm.image && <img src={bookingForm.image} alt="Booking Preview" style={s.imagePreview} />}

                    <button style={{ ...s.button, marginBottom: 16 }} onClick={addBooking}>
                      Buchung speichern
                    </button>

                    {(selectedTrip.bookings || []).length === 0 ? (
                      <div style={s.small}>Noch keine Buchungen gespeichert.</div>
                    ) : (
                      selectedTrip.bookings.map((item) => (
                        <div key={item.id} style={s.listItem}>
                          <div style={{ flex: 1 }}>
                            <div style={s.small}>{item.type}</div>
                            <strong>{item.title}</strong>
                            {item.ref ? <div style={{ fontSize: 13, marginTop: 4 }}>Ref: {item.ref}</div> : null}
                            {item.notes ? <div style={{ fontSize: 13, marginTop: 4 }}>{item.notes}</div> : null}
                            {item.image ? <img src={item.image} alt={item.title} style={s.imagePreview} /> : null}
                          </div>
                          <button style={s.softButton} onClick={() => removeBooking(item.id)}>
                            X
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === "notes" && (
                  <div style={s.card}>
                    <div style={s.sectionTitle}>Notizen</div>

                    <textarea
                      style={s.textarea}
                      placeholder="Notiz, Erinnerung, Adresse, Restaurant, Moment ..."
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                    />

                    <input
                      style={s.input}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          fileToDataUrl(file, (result) => setNoteImage(result));
                        }
                      }}
                    />

                    {noteImage && <img src={noteImage} alt="Note Preview" style={s.imagePreview} />}

                    <button style={{ ...s.button, marginBottom: 16 }} onClick={addNote}>
                      Eintrag speichern
                    </button>

                    {(selectedTrip.notes || []).length === 0 ? (
                      <div style={s.small}>Noch keine Notizen gespeichert.</div>
                    ) : (
                      selectedTrip.notes.map((entry) => (
                        <div key={entry.id} style={s.listItem}>
                          <div style={{ flex: 1 }}>
                            <div style={s.small}>{entry.createdAt}</div>
                            <div>{entry.text}</div>
                            {entry.image ? <img src={entry.image} alt="Notiz" style={s.imagePreview} /> : null}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
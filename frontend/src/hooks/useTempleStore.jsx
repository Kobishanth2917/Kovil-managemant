import { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_BOOKINGS,
  INITIAL_DEVOTEES,
  INITIAL_DONATIONS,
  INITIAL_FESTIVALS,
  INITIAL_GALLERY,
  INITIAL_POOJAS,
  INITIAL_PRIESTS,
  INITIAL_TEMPLE_INFO,
} from '../data/templeData';

const STORE_KEY = 'koovil_demo_store_v1';

export const DEMO_ACCOUNTS = [
  {
    role: 'DEVOTEE',
    email: 'devotee@koovil.com',
    password: '123456',
    id: 'dev-1',
    name: 'Meenakshi Sundaram',
    phone: '+94 77 234 5678',
    gotram: 'Bharadwaja',
    nakshatram: 'Rohini',
  },
  {
    role: 'PRIEST',
    email: 'priest@koovil.com',
    password: '123456',
    id: 'priest-1',
    name: 'Sivashri K. Subramania Kurukkal',
    phone: '+94 77 412 8890',
    specialty: 'Agama & Maha Abhishekam',
    duty: 'Morning Kaala Pooja & Abhishekam',
  },
  {
    role: 'ADMIN',
    email: 'admin@koovil.com',
    password: '123456',
    id: 'admin-1',
    name: 'Temple Trustee Administrator',
    phone: '+94 21 222 4108',
  },
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    targetRole: 'PRIEST',
    message: 'New Abhishekam request (KVL-2026-102) from Aravindan Nadarajah.',
    time: '10 mins ago',
    read: false,
  },
  {
    id: 'notif-2',
    targetRole: 'DEVOTEE',
    message: 'Your Archana booking KVL-2026-101 has been accepted by Sivashri K. Subramania Kurukkal.',
    time: '1 hour ago',
    read: false,
  },
];

function getInitialState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch {
    // Fallback to fresh mock state
  }
  return {
    templeInfo: INITIAL_TEMPLE_INFO,
    poojas: INITIAL_POOJAS,
    festivals: INITIAL_FESTIVALS,
    gallery: INITIAL_GALLERY,
    announcements: INITIAL_ANNOUNCEMENTS,
    priests: INITIAL_PRIESTS,
    devotees: INITIAL_DEVOTEES,
    bookings: INITIAL_BOOKINGS,
    donations: INITIAL_DONATIONS,
    notifications: DEFAULT_NOTIFICATIONS,
    registeredAccounts: [],
    currentUser: null,
  };
}

const TempleStoreContext = createContext(null);

export function TempleStoreProvider({ children }) {
  const [state, setState] = useState(getInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage limits
    }
  }, [state]);

  const updateState = (updater) => {
    setState((prev) => (typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }));
  };

  // Authentication (Mock)
  const loginWithCredentials = (email, password) => {
    const normalizedEmail = (email || '').trim().toLowerCase();
    const allAccounts = [...DEMO_ACCOUNTS, ...(state.registeredAccounts || [])];
    const match = allAccounts.find(
      (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === password
    );
    if (!match) {
      return { ok: false, error: 'Invalid demo email or password. Use one of the demo credentials below.' };
    }
    const { password: _pwd, ...safeUser } = match;
    updateState({ currentUser: safeUser });
    return { ok: true, user: safeUser };
  };

  const loginMockUser = ({ email, role = 'DEVOTEE', name }) => {
    const targetRole = role.toUpperCase();
    const found = DEMO_ACCOUNTS.find((a) => a.role === targetRole) || DEMO_ACCOUNTS[0];
    const { password: _pwd, ...safeUser } = found;
    const user = {
      ...safeUser,
      ...(name ? { name } : {}),
      ...(email ? { email } : {}),
    };
    updateState({ currentUser: user });
    return user;
  };

  const registerDevotee = ({ name, phone, email, nakshatram, gotram, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const exists = [...DEMO_ACCOUNTS, ...(state.registeredAccounts || [])].some(
      (a) => a.email.toLowerCase() === cleanEmail
    );
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newId = `dev-${Date.now()}`;
    const account = {
      id: newId,
      role: 'DEVOTEE',
      name: name.trim(),
      phone: phone.trim(),
      email: cleanEmail,
      nakshatram: nakshatram || 'Rohini',
      gotram: gotram || 'Bharadwaja',
      password: password || '123456',
      bookingsCount: 0,
      active: true,
    };
    const { password: _pwd, ...safeUser } = account;
    updateState((prev) => ({
      ...prev,
      registeredAccounts: [...(prev.registeredAccounts || []), account],
      devotees: [safeUser, ...prev.devotees],
      currentUser: safeUser,
    }));
    return { ok: true, user: safeUser };
  };

  const logout = () => updateState({ currentUser: null });

  const updateDevoteeProfile = (updates) => {
    updateState((prev) => {
      const updatedUser = prev.currentUser ? { ...prev.currentUser, ...updates } : null;
      return {
        ...prev,
        currentUser: updatedUser,
        devotees: prev.devotees.map((d) =>
          d.id === prev.currentUser?.id ? { ...d, ...updates } : d
        ),
      };
    });
  };

  const updatePriestProfile = (updates) => {
    updateState((prev) => {
      const updatedUser = prev.currentUser ? { ...prev.currentUser, ...updates } : null;
      return {
        ...prev,
        currentUser: updatedUser,
        priests: prev.priests.map((p) =>
          p.id === prev.currentUser?.id ? { ...p, ...updates } : p
        ),
      };
    });
  };

  // Bookings
  const addBooking = (bookingInput) => {
    const pooja = state.poojas.find(
      (p) => p.id === bookingInput.poojaId || p.nameEn === bookingInput.poojaName
    );
    const id = `KVL-2026-${Math.floor(200 + Math.random() * 799)}`;
    const newBooking = {
      id,
      devoteeId: state.currentUser?.role === 'DEVOTEE' ? state.currentUser.id : 'dev-1',
      devoteeName: bookingInput.name,
      phone: bookingInput.phone,
      email: bookingInput.email,
      poojaId: pooja?.id || 'archana',
      poojaName: pooja?.nameEn || bookingInput.poojaName,
      date: bookingInput.date,
      time: bookingInput.time,
      people: Number(bookingInput.people) || 1,
      totalAmount: Number(bookingInput.totalAmount) || 500,
      specialRequest: bookingInput.specialRequest || '',
      priestId: state.priests[0]?.id || 'priest-1',
      priestName: state.priests[0]?.name || 'Temple Shivacharyar',
      status: 'Pending',
      priestNote: '',
      completedAt: '',
    };

    updateState((prev) => ({
      ...prev,
      bookings: [newBooking, ...prev.bookings],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          targetRole: 'PRIEST',
          message: `New ${newBooking.poojaName} request (${id}) from ${newBooking.devoteeName} for ${newBooking.date} at ${newBooking.time}.`,
          time: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ],
    }));

    return newBooking;
  };

  const updateBookingStatus = (bookingId, status, priestNote = '') => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    updateState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status,
              priestNote: priestNote || b.priestNote,
              completedAt: status === 'Completed' ? `${b.date} ${timestamp}` : b.completedAt,
            }
          : b
      ),
      notifications: [
        {
          id: `notif-${Date.now()}`,
          targetRole: 'DEVOTEE',
          message: `Booking ${bookingId} status changed to "${status}"${priestNote ? ` — ${priestNote}` : '.'}`,
          time: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ],
    }));
  };

  const assignPriestToBooking = (bookingId, priestId) => {
    const priest = state.priests.find((p) => p.id === priestId);
    if (!priest) return;
    updateState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === bookingId ? { ...b, priestId: priest.id, priestName: priest.name } : b
      ),
    }));
  };

  // Donations
  const addDonation = (donationInput) => {
    const newDonation = {
      id: `DON-2026-${Math.floor(500 + Math.random() * 499)}`,
      devoteeId: state.currentUser?.role === 'DEVOTEE' ? state.currentUser.id : 'dev-1',
      donorName: donationInput.name,
      phone: donationInput.phone,
      email: donationInput.email,
      purpose: donationInput.purpose,
      amount: Number(donationInput.amount),
      date: new Date().toISOString().slice(0, 10),
      receiptNo: `KVL-REC-${Math.floor(8900 + Math.random() * 999)}`,
      paymentMethod: donationInput.paymentMethod || 'Mock Online Card',
    };
    updateState((prev) => ({
      ...prev,
      donations: [newDonation, ...prev.donations],
    }));
    return newDonation;
  };

  // Poojas CRUD
  const savePooja = (poojaData) => {
    updateState((prev) => {
      if (poojaData.id && prev.poojas.some((p) => p.id === poojaData.id)) {
        return {
          ...prev,
          poojas: prev.poojas.map((p) => (p.id === poojaData.id ? { ...p, ...poojaData } : p)),
        };
      }
      return {
        ...prev,
        poojas: [
          {
            ...poojaData,
            id: `pooja-${Date.now()}`,
            iconName: poojaData.iconName || 'Flame',
            categoryEn: poojaData.categoryEn || 'Special Seva',
            categoryTa: poojaData.categoryTa || 'சிறப்பு சேவை',
            durationTa: poojaData.durationTa || poojaData.durationEn || '30 mins',
            descTa: poojaData.descTa || poojaData.descEn || 'Sacred temple pooja offering.',
            availableTimes: poojaData.availableTimes || ['07:30 AM', '09:00 AM', '06:00 PM'],
            available: poojaData.available ?? true,
          },
          ...prev.poojas,
        ],
      };
    });
  };

  const deletePooja = (id) => {
    updateState((prev) => ({
      ...prev,
      poojas: prev.poojas.filter((p) => p.id !== id),
    }));
  };

  // Festivals CRUD
  const saveFestival = (festivalData) => {
    updateState((prev) => {
      if (festivalData.id && prev.festivals.some((f) => f.id === festivalData.id)) {
        return {
          ...prev,
          festivals: prev.festivals.map((f) =>
            f.id === festivalData.id ? { ...f, ...festivalData } : f
          ),
        };
      }
      return {
        ...prev,
        festivals: [
          {
            ...festivalData,
            id: `fest-${Date.now()}`,
            image: festivalData.image || INITIAL_FESTIVALS[0].image,
            pastelClass: 'bg-[#FFF5E6]',
            highlightsEn: festivalData.highlightsEn || ['Special Morning Abhishekam', 'Evening Deeparadhana'],
            highlightsTa: festivalData.highlightsTa || ['காலை சிறப்பு அபிஷேகம்', 'மாலை தீபாராதனை'],
          },
          ...prev.festivals,
        ],
      };
    });
  };

  const deleteFestival = (id) => {
    updateState((prev) => ({
      ...prev,
      festivals: prev.festivals.filter((f) => f.id !== id),
    }));
  };

  // Gallery CRUD
  const saveGalleryItem = (item) => {
    updateState((prev) => {
      if (item.id && prev.gallery.some((g) => g.id === item.id)) {
        return {
          ...prev,
          gallery: prev.gallery.map((g) => (g.id === item.id ? { ...g, ...item } : g)),
        };
      }
      return {
        ...prev,
        gallery: [
          {
            id: `gal-${Date.now()}`,
            image: item.image || INITIAL_GALLERY[0].image,
            category: item.category || 'Temple',
            categoryTa: item.categoryTa || item.category || 'கோவில்',
            titleEn: item.titleEn,
            titleTa: item.titleTa || item.titleEn,
            captionEn: item.captionEn || '',
            captionTa: item.captionTa || item.captionEn || '',
          },
          ...prev.gallery,
        ],
      };
    });
  };

  const deleteGalleryItem = (id) => {
    updateState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
  };

  // Announcements CRUD
  const saveAnnouncement = (ann) => {
    updateState((prev) => {
      if (ann.id && prev.announcements.some((a) => a.id === ann.id)) {
        return {
          ...prev,
          announcements: prev.announcements.map((a) => (a.id === ann.id ? { ...a, ...ann } : a)),
        };
      }
      return {
        ...prev,
        announcements: [
          {
            ...ann,
            id: `ann-${Date.now()}`,
            date:
              ann.date ||
              new Date().toLocaleDateString('en-US', {
                month: 'short',
                day: '2-digit',
                year: 'numeric',
              }),
            dateTa: ann.date || 'இன்று',
            badgeTone: 'saffron',
            published: true,
          },
          ...prev.announcements,
        ],
      };
    });
  };

  const toggleAnnouncementPublish = (id) => {
    updateState((prev) => ({
      ...prev,
      announcements: prev.announcements.map((a) =>
        a.id === id ? { ...a, published: !a.published } : a
      ),
    }));
  };

  const deleteAnnouncement = (id) => {
    updateState((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((a) => a.id !== id),
    }));
  };

  // Priests CRUD
  const savePriest = (priest) => {
    updateState((prev) => {
      if (priest.id && prev.priests.some((p) => p.id === priest.id)) {
        return {
          ...prev,
          priests: prev.priests.map((p) => (p.id === priest.id ? { ...p, ...priest } : p)),
        };
      }
      return {
        ...prev,
        priests: [{ ...priest, id: `priest-${Date.now()}`, active: true }, ...prev.priests],
      };
    });
  };

  const togglePriestActive = (id) => {
    updateState((prev) => ({
      ...prev,
      priests: prev.priests.map((p) => (p.id === id ? { ...p, active: !p.active } : p)),
    }));
  };

  const deletePriest = (id) => {
    updateState((prev) => ({
      ...prev,
      priests: prev.priests.filter((p) => p.id !== id),
    }));
  };

  // Devotees management
  const toggleDevoteeActive = (id) => {
    updateState((prev) => ({
      ...prev,
      devotees: prev.devotees.map((d) => (d.id === id ? { ...d, active: !d.active } : d)),
    }));
  };

  const markNotificationsRead = (role) => {
    updateState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.targetRole === role ? { ...n, read: true } : n
      ),
    }));
  };

  const resetDemoData = () => {
    try {
      localStorage.removeItem(STORE_KEY);
    } catch {
      // Ignore
    }
    setState(getInitialState());
  };

  return (
    <TempleStoreContext.Provider
      value={{
        ...state,
        setTempleInfo: (val) =>
          updateState((prev) => ({
            ...prev,
            templeInfo: typeof val === 'function' ? val(prev.templeInfo) : val,
          })),
        loginWithCredentials,
        loginMockUser,
        registerDevotee,
        logout,
        updateDevoteeProfile,
        updatePriestProfile,
        addBooking,
        updateBookingStatus,
        assignPriestToBooking,
        addDonation,
        savePooja,
        deletePooja,
        saveFestival,
        deleteFestival,
        saveGalleryItem,
        addGalleryItem: saveGalleryItem,
        deleteGalleryItem,
        saveAnnouncement,
        toggleAnnouncementPublish,
        deleteAnnouncement,
        savePriest,
        togglePriestActive,
        deletePriest,
        toggleDevoteeActive,
        markNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </TempleStoreContext.Provider>
  );
}

export function useTempleStore() {
  const ctx = useContext(TempleStoreContext);
  if (!ctx) {
    throw new Error('useTempleStore must be used inside TempleStoreProvider');
  }
  return ctx;
}

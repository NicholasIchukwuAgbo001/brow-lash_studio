import React, { useState, useEffect } from 'react';
import { SERVICES, STYLISTS } from '../data';
import { Service, Stylist } from '../types';
import { Calendar as CalendarIcon, User, Clock, Check, Sparkles, AlertCircle, Bookmark, Share2, ClipboardCheck, Phone, Mail, HelpCircle } from 'lucide-react';

interface BookingWidgetProps {
  preSelectedService: Service | null;
  onClose: () => void;
}

export default function BookingWidget({ preSelectedService, onClose }: BookingWidgetProps) {
  const [step, setStep] = useState(1); // 1: Service, 2: Stylist, 3: Date & Time, 4: Client Info, 5: Receipt
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStylist, setSelectedStylist] = useState<Stylist | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');

  // Handle pre-selected service triggers
  useEffect(() => {
    if (preSelectedService) {
      setSelectedService(preSelectedService);
      setStep(2); // Jump to stylist selection since service is pre-filled
    }
  }, [preSelectedService]);

  const timeSlots = [
    "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:30 PM", "3:30 PM", "4:30 PM", "5:30 PM"
  ];

  const handleNextStep = () => {
    if (step < 5) setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerEmail) {
      alert("Please enter all required customer information.");
      return;
    }
    setStep(5); // Show Ticket Receipt Screen
  };

  // Generate date array for the next 7 days (Tuesday to Saturday filter)
  const getNextAvailableDates = () => {
    const dates = [];
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    let current = new Date();
    
    // Add 10 future days
    for (let i = 0; i < 11; i++) {
      const nextDate = new Date();
      nextDate.setDate(current.getDate() + i);
      const dayName = daysOfWeek[nextDate.getDay()];
      
      // BLS operates Tuesday to Saturday only (as per images)
      if (dayName !== 'Sunday' && dayName !== 'Monday') {
        dates.push({
          raw: nextDate.toISOString().split('T')[0],
          day: dayName.substring(0, 3),
          num: nextDate.getDate(),
          month: months[nextDate.getMonth()],
          full: `${dayName}, ${months[nextDate.getMonth()]} ${nextDate.getDate()}`
        });
      }
    }
    return dates;
  };

  const availableDates = getNextAvailableDates();

  return (
    <div id="booking-modal-overlay" className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/85 backdrop-blur-md flex items-center justify-center p-4">
      <div 
        id="booking-modal-card"
        className="relative bg-white text-stone-900 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden border border-stone-100 flex flex-col md:flex-row min-h-[550px]"
      >
        
        {/* Left Side: Summary Panel / Visual Sidebar */}
        <div className="md:w-1/3 bg-[#faeae4]/60 p-6 md:p-8 border-r border-[#faeae4] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-6 text-amber-800">
              <Sparkles className="w-4.5 h-4.5" />
              <span className="font-sans text-[10px] tracking-widest font-bold uppercase">Booking Platform</span>
            </div>

            <h3 className="font-serif text-xl font-light text-stone-950 mb-6">
              Your Appointment
            </h3>

            {/* Step-by-step summary list */}
            <div className="space-y-4">
              {/* Service selection */}
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  selectedService ? 'bg-amber-800 text-white' : 'bg-stone-200 text-stone-500 font-mono'
                }`}>
                  {selectedService ? '✓' : '1'}
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-[11px] text-stone-400 uppercase tracking-widest leading-none">Service</h4>
                  <p className="font-serif text-xs text-stone-800 mt-1">
                    {selectedService ? selectedService.name : 'Not selected yet'}
                  </p>
                  {selectedService && <span className="text-[10px] text-stone-500 font-mono">${selectedService.price}</span>}
                </div>
              </div>

              {/* Stylist selection */}
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  selectedStylist ? 'bg-amber-800 text-white' : 'bg-stone-200 text-stone-500 font-mono'
                }`}>
                  {selectedStylist ? '✓' : '2'}
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-[11px] text-stone-400 uppercase tracking-widest leading-none">Stylist</h4>
                  <p className="font-serif text-xs text-stone-800 mt-1">
                    {selectedStylist ? selectedStylist.name : 'Next available expert'}
                  </p>
                </div>
              </div>

              {/* Date & Time selection */}
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  selectedDate && selectedTimeSlot ? 'bg-amber-800 text-white' : 'bg-stone-200 text-stone-500 font-mono'
                }`}>
                  {selectedDate && selectedTimeSlot ? '✓' : '3'}
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-[11px] text-stone-400 uppercase tracking-widest leading-none">Timing</h4>
                  <p className="font-serif text-xs text-stone-800 mt-1">
                    {selectedDate && selectedTimeSlot 
                      ? `${selectedDate} at ${selectedTimeSlot}` 
                      : 'Choose timing'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-stone-200/50">
            <div className="flex justify-between items-baseline mb-3">
              <span className="text-[10px] uppercase text-stone-400 tracking-wider">Estimated Due</span>
              <span className="text-xl font-serif text-stone-900 font-semibold">
                ${selectedService ? selectedService.price : 0}
              </span>
            </div>
            <p className="text-[9px] text-stone-400 leading-relaxed font-sans font-light">
              No deposit required currently. Pay at the salon using Apple Pay, Zelle, Visa, or Mastercard. Rescheduling is free up to 24HR prior.
            </p>
          </div>
        </div>

        {/* Right Side: Main Interactive Workspace */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
          
          {/* Top header navigation inside widget */}
          <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6">
            <span className="font-sans text-[11px] tracking-widest text-stone-400 uppercase font-medium">
              Step {step} of 5 — {
                step === 1 ? 'Select Beauty Service' :
                step === 2 ? 'Select Stylist Artist' :
                step === 3 ? 'Choose Date & Time' :
                step === 4 ? 'Client Reservation Information' :
                'Secure Luxury Ticket Created!'
              }
            </span>
            <button 
              onClick={onClose}
              className="text-stone-400 hover:text-stone-800 p-1.5 hover:bg-stone-100 rounded-full transition-colors font-bold text-sm"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          {/* Core Steps */}
          <div className="flex-1">
            
            {/* Step 1: Select Service */}
            {step === 1 && (
              <div className="space-y-4">
                <h4 className="font-serif text-md text-stone-900 mb-3">Which treatment are we booking?</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSelectedService(s);
                        handleNextStep();
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        selectedService?.id === s.id
                          ? 'bg-[#faeae4]/50 border-amber-600/30 ring-1 ring-amber-600/10'
                          : 'bg-stone-50 hover:bg-stone-100/60 border-stone-200'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-serif text-sm text-stone-950 font-normal">{s.name}</span>
                        <span className="font-serif text-sm text-stone-900 ml-2 font-semibold">${s.price}</span>
                      </div>
                      <span className="text-[10px] font-mono text-stone-400 block mt-1 uppercase tracking-wider">
                        ⏰ {s.duration}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Select Artist */}
            {step === 2 && (
              <div className="space-y-4">
                <h4 className="font-serif text-md text-stone-900 mb-4">Choose your custom Lash & Brow expert</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  
                  {/* Next available layout option */}
                  <button
                    onClick={() => {
                      setSelectedStylist(null);
                      handleNextStep();
                    }}
                    className={`p-4 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                      selectedStylist === null
                        ? 'bg-[#faeae4]/50 border-amber-600/30'
                        : 'bg-stone-50 hover:bg-stone-100 border-stone-200'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 font-mono font-bold text-xs mb-3">
                      ANY
                    </div>
                    <span className="font-serif text-sm text-stone-900 font-semibold">First Available Artist</span>
                    <span className="text-[10px] text-stone-400 font-sans mt-1">Saves wait time / Maximum speed</span>
                  </button>

                  {/* Preloaded stylists */}
                  {STYLISTS.map((artist) => (
                    <button
                      key={artist.id}
                      onClick={() => {
                        setSelectedStylist(artist);
                        handleNextStep();
                      }}
                      className={`p-4 rounded-xl border text-left transition-all flex flex-col items-center text-center ${
                        selectedStylist?.id === artist.id
                          ? 'bg-[#faeae4]/50 border-amber-600/30'
                          : 'bg-stone-50 hover:bg-stone-100 border-stone-200'
                      }`}
                    >
                      <img
                        src={artist.image}
                        alt={artist.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover mb-3 shadow border border-white"
                      />
                      <span className="font-serif text-sm text-stone-900 font-semibold">{artist.name}</span>
                      <span className="text-[10px] text-amber-700 font-sans tracking-wide mt-0.5">{artist.role}</span>
                      <span className="text-[9px] text-[#cca022] font-mono mt-1">★ {artist.rating} ({artist.reviews} reviews)</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Choose Date & Time */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h4 className="font-serif text-sm text-stone-900 mb-2 flex items-center gap-1.5">
                    <CalendarIcon className="w-4 h-4 text-amber-800" /> Select Day (Tues - Sat Operational)
                  </h4>
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pr-1">
                    {availableDates.map((dObj) => (
                      <button
                        key={dObj.raw}
                        onClick={() => setSelectedDate(dObj.full)}
                        className={`p-3 rounded-lg text-center shrink-0 min-w-[70px] border transition-all ${
                          selectedDate === dObj.full
                            ? 'bg-amber-900 text-white border-amber-900 scale-102 font-medium'
                            : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
                        }`}
                      >
                        <span className="block text-[10px] uppercase font-mono tracking-widest leading-none mb-1">
                          {dObj.day}
                        </span>
                        <span className="block text-lg font-serif">
                          {dObj.num}
                        </span>
                        <span className="block text-[9px] uppercase font-mono tracking-wider">
                          {dObj.month}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-sm text-stone-900 mb-3 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-amber-800" /> Choose Available Symmetrical Slot
                  </h4>
                  {selectedDate ? (
                    <div className="grid grid-cols-4 gap-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => {
                            setSelectedTimeSlot(time);
                          }}
                          className={`p-2.5 rounded-lg border text-center font-mono text-xs transition-all ${
                            selectedTimeSlot === time
                              ? 'bg-[#1e1918] text-white border-stone-900 font-semibold'
                              : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-800'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 bg-amber-50 rounded-lg text-xs text-amber-800 flex items-center gap-2 border border-amber-100 font-sans font-light">
                      <AlertCircle className="w-4 h-4 shrink-0" /> Selection Required: Choose an operational date day tab above first.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 4: Client Info Reservation Form */}
            {step === 4 && (
              <form onSubmit={handleCompleteBooking} className="space-y-4">
                <h4 className="font-serif text-md text-stone-900 mb-3">Provide Booking Identification details</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-mono text-stone-400 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Charlotte Rose"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:border-amber-700/50 outline-none text-sm transition-all bg-stone-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-mono text-stone-400 mb-1">Mobile Number (For Reminders) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. (786) 498-5762"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:border-amber-700/50 outline-none text-sm transition-all bg-stone-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-mono text-stone-400 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. charlotte@example.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:border-amber-700/50 outline-none text-sm transition-all bg-[#faf8f7]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-mono text-stone-400 mb-1">Stylist Notes or Eyes / Lash Allergies (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. I prefer subtle cat-eye style curls, no lavender scented essential oil please."
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 focus:border-amber-700/50 outline-none text-sm transition-all bg-[#faf8f7] resize-none"
                  />
                </div>

                <div className="p-3 bg-amber-50 rounded-xl border border-amber-100/50 text-[10px] font-sans text-amber-800 leading-relaxed font-light">
                  🔔 By submitting, you agree to our 24HR cancellation policy. A friendly SMS and confirmation e-ticket will instantly lock your time slot with {selectedStylist ? selectedStylist.name : 'our Next available expert'}.
                </div>

                <button type="submit" className="hidden" id="submit-booking-hidden-button" />
              </form>
            )}

            {/* Step 5: Golden Ticket Receipt */}
            {step === 5 && (
              <div id="booking-e-ticket" className="bg-[#fffdfd] p-6 sm:p-8 rounded-2xl border border-amber-500/10 text-center relative overflow-hidden max-w-md mx-auto">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-300 via-amber-500 to-amber-200" />
                
                <span className="mx-auto w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4 text-emerald-600 font-bold">
                  ✓
                </span>

                <span className="text-[9px] tracking-[0.25em] text-emerald-800 uppercase font-mono font-bold block mb-1">
                  Confirmed E-Ticket Reservation
                </span>
                
                <h4 className="font-serif text-lg text-stone-900 tracking-wide">
                  See You Soon, {customerName}!
                </h4>

                <div className="my-6 bg-gradient-to-br from-[#fdfbf9] to-[#faf5f2] rounded-xl p-5 border border-stone-200/40 text-left relative">
                  {/* Decorative ticket punches on left and right */}
                  <div className="absolute top-1/2 -translate-y-1/2 -left-3 w-6 h-6 rounded-full bg-white border border-stone-200/50" />
                  <div className="absolute top-1/2 -translate-y-1/2 -right-3 w-6 h-6 rounded-full bg-white border border-stone-200/50" />

                  <div className="space-y-2 font-mono text-xs text-stone-700">
                    <div className="flex justify-between border-b border-stone-100 pb-2">
                      <span className="text-[#cca022]">RESERVATION:</span>
                      <span className="font-semibold select-all">#BLS-{Math.floor(1000 + Math.random() * 9000)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">TREATMENT:</span>
                      <span className="font-sans font-semibold text-stone-900">{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">ARTIST:</span>
                      <span className="font-sans text-stone-900">{selectedStylist ? selectedStylist.name : 'Senior Lash Specialist'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">TIMING:</span>
                      <span className="font-sans font-medium text-stone-900 text-[11px] bg-amber-50 px-2 py-0.5 rounded">{selectedDate} @ {selectedTimeSlot}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">ESTIMATED DUE:</span>
                      <span className="font-sans font-semibold text-stone-950">${selectedService?.price}</span>
                    </div>
                  </div>
                </div>

                {/* Helpful directions / quick guides */}
                <div className="text-left bg-stone-50 border border-stone-200/20 p-4 rounded-xl mb-6">
                  <h5 className="font-sans font-bold text-[10px] uppercase text-stone-500 tracking-wider mb-1">📍 Essential Studio Directions</h5>
                  <p className="font-sans font-light text-[11px] text-stone-500 leading-relaxed mb-2">
                    We are located at <strong className="text-stone-700">1091 S University Dr, Plantation, FL 33324 (Salons by JC Suite 8)</strong> (Tues-Sat 10:00am - 6:00pm). Phone: (786) 498-5762.
                  </p>
                  <h5 className="font-sans font-bold text-[10px] uppercase text-stone-500 tracking-wider mb-1">🧴 Safe Preparation Guide</h5>
                  <p className="font-sans font-light text-[11px] text-stone-500 leading-relaxed">
                    Arrive with clean facial areas. Please avoid waterproof mascara or heavy oily eye creams for 24HR prior.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      const text = `BLS Appointment Ticket: ${selectedService?.name} on ${selectedDate} @ ${selectedTimeSlot} at BL Brow & Lash Studio!`;
                      navigator.clipboard.writeText(text);
                      alert("Ticket details copied to clipboard!");
                    }}
                    className="flex-1 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200 hover:text-stone-900 text-stone-600 text-[10px] font-sans font-semibold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Copy Ticket Detail
                  </button>
                  <button 
                    onClick={onClose}
                    className="flex-1 py-2.5 rounded-full bg-[#1e1918] hover:bg-stone-850 text-white text-[10px] font-sans font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-all"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" /> Done
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Bottom navigation action bar (Skip on ticket confirmation page) */}
          {step < 5 && (
            <div className="flex justify-between pt-6 border-t border-stone-100 mt-6 shrink-0">
              <button
                onClick={handlePrevStep}
                disabled={step === 1}
                className={`py-2 px-4 rounded-full font-sans text-xs uppercase tracking-widest ${
                  step === 1 
                    ? 'text-stone-300 cursor-not-allowed'
                    : 'text-stone-600 hover:text-stone-950 font-medium'
                }`}
              >
                ← Back
              </button>

              <button
                onClick={() => {
                  if (step === 1 && !selectedService) {
                    alert("Please select a target service first.");
                    return;
                  }
                  if (step === 3 && (!selectedDate || !selectedTimeSlot)) {
                    alert("Please choose a date and available time slot.");
                    return;
                  }
                  if (step === 4) {
                    // Trigger forms validations
                    const hiddenSubmitBtn = document.getElementById("submit-booking-hidden-button");
                    if (hiddenSubmitBtn) {
                      hiddenSubmitBtn.click();
                    }
                    return;
                  }
                  handleNextStep();
                }}
                className="px-6 py-3 rounded-full bg-[#1e1918] hover:bg-stone-850 text-white font-sans text-xs uppercase tracking-widest font-semibold hover:shadow-md transition flex items-center gap-1.5"
              >
                {step === 4 ? (
                  <>✓ Finalize Booking</>
                ) : (
                  <>Continue →</>
                )}
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

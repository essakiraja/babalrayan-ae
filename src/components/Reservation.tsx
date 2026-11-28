import { useState, FormEvent } from 'react';
import { Calendar, Users, Clock, CheckCircle, X, ChevronDown, MapPin, Phone, Mail } from 'lucide-react';
import { siteData } from '../content/siteData';

export default function Reservation() {
  const [step, setStep] = useState<'form' | 'confirm'>('form');
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 2,
    name: '',
    phone: '',
    email: '',
    occasion: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<typeof formData>>({});

  const timeSlots = [
    '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
    '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
    '19:00', '19:30', '20:00', '20:30', '21:00', '21:30',
    '22:00', '22:30', '23:00', '23:30',
  ];

  const today = new Date().toISOString().split('T')[0];

  const validate = () => {
    const newErrors: Partial<typeof formData> = {};
    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time';
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStep('confirm');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const incrementGuests = () => setFormData(prev => ({ ...prev, guests: Math.min(prev.guests + 1, 20) }));
  const decrementGuests = () => setFormData(prev => ({ ...prev, guests: Math.max(prev.guests - 1, 1) }));

  const resetForm = () => {
    setFormData({ date: '', time: '', guests: 2, name: '', phone: '', email: '', occasion: '', notes: '' });
    setErrors({});
    setStep('form');
  };

  return (
    <section id="reserve" className="relative min-h-screen flex items-center justify-center px-4 md:px-10 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-sand-900 via-sand-900/90 to-sand-900" />
      <div className="absolute inset-0 bg-[url(&quot;data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E&quot;)]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-500/20 to-yellow-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="relative z-10 w-full max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md text-xs font-semibold tracking-widest uppercase text-amber-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>VIP Booking Lounge</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-white">
            Reserve Your <span className="italic font-normal text-amber-300">Majlis</span>
          </h2>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            Experience authentic Emirati hospitality. Book your table for breakfast, lunch, or late-night karak.
          </p>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="relative overflow-hidden rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] hover:border-white/20 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-6 md:p-10">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="date" className="block text-xs font-semibold tracking-wider uppercase text-amber-400 mb-2">
                  <Calendar className="inline w-4 h-4 mr-1" /> Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  min={today}
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-white placeholder-slate-500 transition-all duration-300"
                  required
                />
                {errors.date && <p className="mt-1 text-sm text-rose-400">{errors.date}</p>}
              </div>

              <div>
                <label htmlFor="time" className="block text-xs font-semibold tracking-wider uppercase text-amber-400 mb-2">
                  <Clock className="inline w-4 h-4 mr-1" /> Time
                </label>
                <div className="relative">
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="appearance-none w-full px-4 py-3 pr-12 rounded-xl bg-white border border-white/10 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-white transition-all duration-300 cursor-pointer"
                    required
                  >
                    <option value="" disabled>Select a time</option>
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </div>
                {errors.time && <p className="mt-1 text-sm text-rose-400">{errors.time}</p>}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-semibold tracking-wider uppercase text-amber-400 mb-2">
                <Users className="inline w-4 h-4 mr-1" /> Guests
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-white/10 rounded-xl overflow-hidden bg-white/5">
                  <button
                    type="button"
                    onClick={decrementGuests}
                    className="px-4 py-3 text-white hover:bg-amber-500/20 transition-colors"
                    aria-label="Decrease guests"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <span className="px-6 py-3 text-xl font-medium text-white min-w-[60px] text-center">
                    {formData.guests}
                  </span>
                  <button
                    type="button"
                    onClick={incrementGuests}
                    className="px-4 py-3 text-white hover:bg-amber-500/20 transition-colors"
                    aria-label="Increase guests"
                  >
                    <Users className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-slate-400 text-sm">(Max 20 guests • For larger parties, please call)</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold tracking-wider uppercase text-amber-400 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ahmed Al Mansoori"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-white placeholder-slate-500 transition-all duration-300"
                  required
                />
                {errors.name && <p className="mt-1 text-sm text-rose-400">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="block text-xs font-semibold tracking-wider uppercase text-amber-400 mb-2">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+971 50 123 4567"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-white placeholder-slate-500 transition-all duration-300"
                  required
                />
                {errors.phone && <p className="mt-1 text-sm text-rose-400">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="email" className="block text-xs font-semibold tracking-wider uppercase text-amber-400 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="ahmed@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-white placeholder-slate-500 transition-all duration-300"
                  required
                />
                {errors.email && <p className="mt-1 text-sm text-rose-400">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="occasion" className="block text-xs font-semibold tracking-wider uppercase text-amber-400 mb-2">Occasion (Optional)</label>
                <select
                  id="occasion"
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                  className="appearance-none w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-white transition-all duration-300 cursor-pointer"
                >
                  <option value="">Select occasion</option>
                  <option value="family">Family Gathering</option>
                  <option value="business">Business Meeting</option>
                  <option value="celebration">Celebration</option>
                  <option value="casual">Casual Dining</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="mb-8">
              <label htmlFor="notes" className="block text-xs font-semibold tracking-wider uppercase text-amber-400 mb-2">Special Requests</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                placeholder="Dietary requirements, seating preference, high chair needed, etc."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-white placeholder-slate-500 transition-all duration-300 resize-none"
              />
            </div>

            <button
              type="submit"
              className="relative overflow-hidden w-full px-8 py-4 rounded-full font-medium text-black bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 shadow-[0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_0_35px_rgba(212,175,55,0.6)] transition-all duration-300 before:absolute before:inset-0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent"
            >
              Confirm Reservation
            </button>
          </form>
        ) : (
          <div className="relative overflow-hidden rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-amber-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-6 md:p-10 text-center">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.5)]">
              <CheckCircle className="w-10 h-10 text-black" />
            </div>
            <h3 className="text-3xl md:text-4xl font-serif tracking-tight text-white mb-4">Reservation Confirmed</h3>
            <p className="text-slate-300 mb-8 max-w-md mx-auto">
              Thank you, <span className="font-medium text-amber-300">{formData.name}</span>! Your table for <span className="font-medium text-amber-300">{formData.guests}</span> on <span className="font-medium text-amber-300">{new Date(formData.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span> at <span className="font-medium text-amber-300">{formData.time}</span> has been reserved.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 mb-8 text-left">
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                <MapPin className="w-5 h-5 text-amber-400" />
                <span className="text-sm text-slate-300">{siteData.contact?.address || 'Khalidiyah, Abu Dhabi, UAE'}</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                <Phone className="w-5 h-5 text-amber-400" />
                <span className="text-sm text-slate-300">{siteData.contact?.phone || '+971 3 765 4321'}</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                <Mail className="w-5 h-5 text-amber-400" />
                <span className="text-sm text-slate-300">{siteData.contact?.email || 'info@babalrayan.ae'}</span>
              </div>
            </div>
            <button
              onClick={resetForm}
              className="px-8 py-3 rounded-full font-medium text-amber-400 bg-transparent border border-amber-500/30 hover:bg-amber-500/10 transition-all duration-300"
            >
              Make Another Reservation
            </button>
          </div>
        )}

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <a
            href={siteData.contact?.mapUrl || 'https://maps.google.com'}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] hover:border-amber-500/30 transition-all duration-500 p-6 text-center"
          >
            <MapPin className="w-8 h-8 mx-auto mb-3 text-amber-400 group-hover:scale-110 transition-transform" />
            <h4 className="font-serif text-xl text-white mb-1">Find Us</h4>
            <p className="text-slate-400 text-sm">{siteData.contact?.address || 'Khalidiyah, Abu Dhabi, UAE'}</p>
          </a>
          <a
            href={`tel:${siteData.contact?.phone || '+97137654321'}`}
            className="group relative overflow-hidden rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] hover:border-amber-500/30 transition-all duration-500 p-6 text-center"
          >
            <Phone className="w-8 h-8 mx-auto mb-3 text-amber-400 group-hover:scale-110 transition-transform" />
            <h4 className="font-serif text-xl text-white mb-1">Call Us</h4>
            <p className="text-slate-400 text-sm">{siteData.contact?.phone || '+971 3 765 4321'}</p>
          </a>
          <a
            href={`mailto:${siteData.contact?.email || 'info@babalrayan.ae'}`}
            className="group relative overflow-hidden rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] hover:border-amber-500/30 transition-all duration-500 p-6 text-center"
          >
            <Mail className="w-8 h-8 mx-auto mb-3 text-amber-400 group-hover:scale-110 transition-transform" />
            <h4 className="font-serif text-xl text-white mb-1">Email Us</h4>
            <p className="text-slate-400 text-sm">{siteData.contact?.email || 'info@babalrayan.ae'}</p>
          </a>
        </div>
      </div>
    </section>
  );
}

export { Reservation };
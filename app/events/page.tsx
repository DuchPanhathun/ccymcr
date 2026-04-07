"use client";

import { useState } from "react";
import EditableHero from "@/components/EditableHero";
import EditableUpcomingEvents from "@/components/EditableUpcomingEvents";
import EditablePastEvents from "@/components/EditablePastEvents";
import EditableHostEvent from "@/components/EditableHostEvent";
import FadeInSection from "@/components/FadeInSection";

export default function EventsPage() {
  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  const handleRsvp = (eventTitle: string) => {
    setSelectedEvent(eventTitle);
    setShowRsvpModal(true);
  };

  return (
    <>
      <FadeInSection>
        <EditableHero
          variant="centered"
          page="events"
        />
      </FadeInSection>

      <FadeInSection>
        <EditableUpcomingEvents onRsvp={handleRsvp} />
      </FadeInSection>

      <FadeInSection>
        <EditablePastEvents />
      </FadeInSection>

      <FadeInSection>
        <EditableHostEvent />
      </FadeInSection>

      {showRsvpModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowRsvpModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3 className="text-2xl font-bold text-gray-900 mb-2">RSVP for Event</h3>
            <p className="text-gray-600 mb-6">{selectedEvent}</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for your RSVP! We'll send confirmation details to your email.");
                setShowRsvpModal(false);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Number of Attendees</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5+</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                Confirm RSVP
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

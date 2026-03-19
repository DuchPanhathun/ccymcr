"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import Card from "@/components/Card";

export default function EventsPage() {
  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  const upcomingEvents = [
    {
      id: 1,
      title: "Annual Gala Fundraiser",
      date: "April 15, 2026",
      time: "6:00 PM - 10:00 PM",
      location: "Grand Hotel Ballroom, New York City",
      description:
        "Join us for an elegant evening of dining, entertainment, and inspiration as we celebrate our impact and raise funds for education programs.",
      category: "Fundraiser",
      price: "$150 per person",
      spots: "120 spots remaining",
    },
    {
      id: 2,
      title: "Clean Water 5K Run/Walk",
      date: "May 8, 2026",
      time: "8:00 AM - 12:00 PM",
      location: "Central Park, New York",
      description:
        "Participate in our charity run to raise awareness and funds for clean water initiatives. All fitness levels welcome!",
      category: "Community",
      price: "Free (donations encouraged)",
      spots: "500 spots remaining",
    },
    {
      id: 3,
      title: "Virtual Volunteer Orientation",
      date: "April 22, 2026",
      time: "7:00 PM - 8:30 PM",
      location: "Online (Zoom)",
      description:
        "Learn about remote volunteer opportunities and how you can contribute from anywhere in the world. Q&A session included.",
      category: "Volunteer",
      price: "Free",
      spots: "Unlimited",
    },
    {
      id: 4,
      title: "Women's Empowerment Workshop",
      date: "May 20, 2026",
      time: "2:00 PM - 5:00 PM",
      location: "Community Center, San Francisco",
      description:
        "Interactive workshop featuring successful women entrepreneurs from our programs sharing their stories and insights.",
      category: "Workshop",
      price: "Free",
      spots: "50 spots remaining",
    },
    {
      id: 5,
      title: "Art for Impact Exhibition",
      date: "June 1-30, 2026",
      time: "10:00 AM - 6:00 PM daily",
      location: "City Gallery, Chicago",
      description:
        "Month-long art exhibition featuring works created by program beneficiaries. All proceeds support our arts education programs.",
      category: "Exhibition",
      price: "Free admission",
      spots: "Open to all",
    },
    {
      id: 6,
      title: "Global Development Conference",
      date: "June 15-17, 2026",
      time: "9:00 AM - 5:00 PM",
      location: "Convention Center, Washington DC",
      description:
        "Three-day conference bringing together NGO leaders, policymakers, and experts to discuss sustainable development strategies.",
      category: "Conference",
      price: "$300 (early bird $250)",
      spots: "200 spots remaining",
    },
  ];

  const pastEvents = [
    {
      title: "Holiday Gift Drive 2025",
      date: "December 2025",
      attendees: "500+ participants",
      impact: "Collected gifts for 2,000 children",
    },
    {
      title: "Global Health Symposium",
      date: "October 2025",
      attendees: "300+ healthcare professionals",
      impact: "Shared best practices across 20 countries",
    },
    {
      title: "Community Garden Launch",
      date: "August 2025",
      attendees: "150+ community members",
      impact: "Established 5 new urban gardens",
    },
  ];

  const handleRsvp = (eventTitle: string) => {
    setSelectedEvent(eventTitle);
    setShowRsvpModal(true);
  };

  return (
    <>
      <Hero
        variant="centered"
        title="Events & Gatherings"
        subtitle="Join us at fundraisers, workshops, conferences, and community events. Connect with fellow supporters and see our impact firsthand."
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Upcoming" title="Join Us at These Events" subtitle="RSVP today to secure your spot." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden flex flex-col">
                <div className="p-6 flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs">
                      {event.category}
                    </span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>

                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-start gap-2">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{event.description}</p>

                  <div className="flex items-center justify-between text-sm pt-4 border-t border-gray-100">
                    <span className="font-semibold text-gray-900">{event.price}</span>
                    <span className="text-gray-500">{event.spots}</span>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    onClick={() => handleRsvp(event.title)}
                    className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                  >
                    RSVP Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Past Events" title="Recent Highlights" subtitle="See what we've accomplished together." />
          <div className="grid md:grid-cols-3 gap-8">
            {pastEvents.map((event, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md">
                <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-secondary-green/20 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{event.date}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{event.attendees}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{event.impact}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Get Involved"
            title="Host an Event"
            subtitle="Organize a fundraiser, awareness campaign, or community gathering in your area."
          />
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-primary/5 to-secondary-green/5 rounded-2xl p-8 border border-primary/20">
              <p className="text-gray-600 leading-relaxed mb-6">
                Want to make a difference in your community? We provide everything you need to host a successful event:
                promotional materials, event planning guides, and ongoing support from our team.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Fundraising dinners and galas",
                  "Community awareness campaigns",
                  "School or workplace presentations",
                  "Sports tournaments and charity runs",
                  "Art exhibitions and cultural events",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                Contact Us to Get Started
              </a>
            </div>
          </div>
        </div>
      </section>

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

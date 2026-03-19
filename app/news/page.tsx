"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import Card from "@/components/Card";
import Link from "next/link";

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Stories" },
    { id: "news", label: "News" },
    { id: "case-study", label: "Case Studies" },
    { id: "success-story", label: "Success Stories" },
    { id: "press", label: "Press Releases" },
  ];

  const articles = [
    {
      id: 1,
      title: "New School Opens in Rural Kenya",
      excerpt:
        "Thanks to our donors, 300 children now have access to quality education in their community. The school features six classrooms, a library, and a computer lab.",
      category: "news",
      date: "March 15, 2026",
      author: "Sarah Johnson",
      readTime: "5 min read",
      featured: true,
    },
    {
      id: 2,
      title: "Clean Water for 5,000 Families in Bangladesh",
      excerpt:
        "Our latest well installation project brings safe drinking water to remote villages, dramatically reducing waterborne diseases and freeing up time for education and economic activities.",
      category: "news",
      date: "March 10, 2026",
      author: "Michael Chen",
      readTime: "4 min read",
      featured: true,
    },
    {
      id: 3,
      title: "From Poverty to Prosperity: Maria's Journey",
      excerpt:
        "How our microfinance program helped a single mother build a thriving business and send her three children to university.",
      category: "success-story",
      date: "March 5, 2026",
      author: "David Martinez",
      readTime: "8 min read",
      featured: true,
    },
    {
      id: 4,
      title: "Impact Report: Healthcare Reaches 25,000 Patients",
      excerpt:
        "Analysis of our mobile clinic program shows significant improvements in maternal health and childhood vaccination rates across 12 countries.",
      category: "case-study",
      date: "February 28, 2026",
      author: "Dr. James Okonkwo",
      readTime: "12 min read",
      featured: false,
    },
    {
      id: 5,
      title: "Partnership Announcement: Tech Company Donates $2M",
      excerpt:
        "Major technology company commits funding for digital literacy programs in underserved communities across Africa and Asia.",
      category: "press",
      date: "February 25, 2026",
      author: "NGO Impact Team",
      readTime: "3 min read",
      featured: false,
    },
    {
      id: 6,
      title: "Teacher Training Program Transforms Education Quality",
      excerpt:
        "Case study examining how professional development for local teachers led to 40% improvement in student literacy rates.",
      category: "case-study",
      date: "February 20, 2026",
      author: "Amina Patel",
      readTime: "10 min read",
      featured: false,
    },
    {
      id: 7,
      title: "Women's Cooperative Triples Income in Two Years",
      excerpt:
        "Success story of 25 women in Peru who transformed their textile skills into a profitable export business with our support.",
      category: "success-story",
      date: "February 15, 2026",
      author: "Fatima Okafor",
      readTime: "6 min read",
      featured: false,
    },
    {
      id: 8,
      title: "Emergency Response: 10,000 Families Receive Aid",
      excerpt:
        "Our rapid response team provides food, shelter, and medical care following devastating floods in Southeast Asia.",
      category: "news",
      date: "February 10, 2026",
      author: "James Williams",
      readTime: "5 min read",
      featured: false,
    },
    {
      id: 9,
      title: "Reforestation Project Plants 250,000 Trees",
      excerpt:
        "Environmental restoration program in Uganda creates jobs while combating climate change and protecting biodiversity.",
      category: "news",
      date: "February 5, 2026",
      author: "Sarah Johnson",
      readTime: "4 min read",
      featured: false,
    },
  ];

  const filteredArticles = activeCategory === "all" ? articles : articles.filter((a) => a.category === activeCategory);
  const featuredArticles = articles.filter((a) => a.featured);
  const regularArticles = filteredArticles.filter((a) => !a.featured);

  return (
    <>
      <Hero
        variant="centered"
        title="News, Stories & Impact"
        subtitle="Read about the lives we're transforming, the communities we're serving, and the lasting change we're creating together."
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Featured Stories" title="Latest Impact Highlights" />

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {featuredArticles.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.id}`}
                className="group bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary-green/20" />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs uppercase">
                      {article.category.replace("-", " ")}
                    </span>
                    <span className="text-sm text-gray-500">{article.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{article.author}</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                  activeCategory === category.id
                    ? "bg-primary text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.id}`}
                className="group bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                <div className="aspect-video bg-gradient-to-br from-secondary-blue/20 to-primary/20" />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-semibold text-xs uppercase">
                      {article.category.replace("-", " ")}
                    </span>
                    <span className="text-sm text-gray-500">{article.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{article.author}</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="inline-block px-8 py-3.5 rounded-lg border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue">
              Load More Stories
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Subscribe to Our Newsletter</h2>
            <p className="text-lg text-gray-600 mb-8">
              Get monthly updates on our programs, impact stories, and opportunities to get involved.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-gray-500 mt-4">We respect your privacy. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Media" title="In the Press" subtitle="Recent media coverage and press releases." />
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                outlet: "Global Development Journal",
                title: "NGO Impact Ranked Top 10 for Transparency",
                date: "March 2026",
                link: "#",
              },
              {
                outlet: "International Herald",
                title: "How One Organization is Transforming Education in Rural Africa",
                date: "February 2026",
                link: "#",
              },
              {
                outlet: "Philanthropy Today",
                title: "Microfinance Programs Show 85% Success Rate",
                date: "January 2026",
                link: "#",
              },
              {
                outlet: "Tech for Good Magazine",
                title: "Digital Literacy Programs Bridge the Technology Gap",
                date: "December 2025",
                link: "#",
              },
            ].map((press, index) => (
              <a
                key={index}
                href={press.link}
                className="block p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-sm font-semibold text-primary mb-2 block">{press.outlet}</span>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {press.title}
                    </h3>
                    <span className="text-sm text-gray-500">{press.date}</span>
                  </div>
                  <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

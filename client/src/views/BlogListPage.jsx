'use client';

import React, { useEffect } from "react";
import { getBlogs } from "../data/blog";
import BlogGrid from "../blog/BlogGrid";

export default function BlogListPage() {
  const blogs = getBlogs();

  useEffect(() => {
    document.title = "Insights & ISO Standards Blog | eGrowth India";
    return () => {
      document.title = "eGrowthIndia";
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-black pb-20">
      {/* Header Hero Banner matching project design */}
      <section className="hero page-hero isolate">
        <img
          src="/assets/bghero.webp"
          srcSet="/assets/bghero-mobile.webp 762w, /assets/bghero.webp 1525w"
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={1525}
          height={581}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none -z-[1]"
        />
        <div className="wrap hero-in relative z-[1]">
          <div className="eyebrow eyebrow-white">
            Knowledge Hub · <span style={{ textTransform: "none" }}>eGrowthIndia</span>
          </div>
          <h1>
            Insights &amp; <span className="hl">ISO Standards</span> <br /> Blog
            &amp; Articles<span className="text-[#f18032]">.</span>
          </h1>
          <p className="sub">
            Explore complete guides on ISO 9001, ISO 14001, ISO 27001, ESG
            compliance, quality management, and professional growth in India.
          </p>
        </div>
      </section>

      {/* Main Static Blog Grid Section */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mt-12 md:mt-16">
        <BlogGrid blogs={blogs} loading={false} />
      </div>
    </div>
  );
}

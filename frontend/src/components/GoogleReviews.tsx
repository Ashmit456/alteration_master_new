"use client";

import { motion, useReducedMotion } from "framer-motion";
import { googleBusinessProfileUrl } from "@/lib/googleBusiness";

const reviews = [
  {
    name: "shivam shrivastava",
    initials: "SS",
    text: "Its the best leather store for customized leather prodcut restoration. I gave my LV bag for repairing and i am 100% satisfied with their work. Excellent top quality craftmanship with leather",
  },
  {
    name: "Arnav Jain",
    initials: "AJ",
    text: "Amazing quality of leather at a great price point can customize easily and design great work, best for jackets.",
  },
];

export default function GoogleReviews() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="google-reviews" aria-labelledby="google-reviews-title">
      <header className="reviews-heading">
        <p className="eyebrow">Customer stories</p>
        <h2 id="google-reviews-title">What our clients say</h2>
        <p>Experiences shared by customers of Alteration Master.</p>
      </header>
      <div className="review-grid">
        {reviews.map((review, index) => (
          <motion.figure
            className="review-card"
            key={review.name}
            initial={reduceMotion ? false : { opacity: 1, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
            whileHover={reduceMotion ? undefined : { y: -5, transition: { duration: 0.2 } }}
          >
            <blockquote><p>{review.text}</p></blockquote>
            <figcaption><span className="review-mark" aria-hidden="true">{review.initials}</span>{review.name}</figcaption>
          </motion.figure>
        ))}
      </div>
      <div className="reviews-action">
        <a className="text-link" href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
          Read more on Google <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

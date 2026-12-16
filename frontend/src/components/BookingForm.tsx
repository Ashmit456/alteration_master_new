"use client";

import { FormEvent } from "react";
import { whatsappPhoneNumber } from "@/lib/site";

const services: Record<string, string> = {
  jacketRepair: "Jacket repair",
  bagRepair: "Bag repair",
  customJacket: "Custom jacket",
  upholsteryRestoration: "Upholstery restoration",
};

export default function BookingForm() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello Alteration Master, I'd like to request an assessment.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${services[String(data.get("service"))]}`,
      `Details: ${data.get("description")}`,
      "",
      "I can share photos here if needed.",
    ].join("\n");
    const whatsappUrl = `https://wa.me/${whatsappPhoneNumber.number.slice(1)}?text=${encodeURIComponent(message)}`;
    window.location.assign(whatsappUrl);
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" /></div>
      <div className="field"><label htmlFor="phone">Phone number</label><input id="phone" name="phone" required minLength={10} maxLength={20} autoComplete="tel" /></div>
      <div className="field"><label htmlFor="service">Service</label><select id="service" name="service" required><option value="">Select a service</option><option value="jacketRepair">Jacket repair</option><option value="bagRepair">Bag repair</option><option value="customJacket">Custom jacket</option><option value="upholsteryRestoration">Upholstery restoration</option></select></div>
      <div className="field"><label htmlFor="description">Describe the item and issue</label><textarea id="description" name="description" required minLength={10} maxLength={2000} /></div>
      <p>WhatsApp will open with your message ready to send. You can attach photos in the chat.</p>
      <button className="button" type="submit">Continue to WhatsApp</button>
    </form>
  );
}

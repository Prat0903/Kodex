import Link from "next/link";
import React from "react";

const ContactLayout = ({ children }) => {
  return (
    <div className="p-3">
      <div className="flex gap-6">
        <Link href="/contact/phone">Phone</Link>
        <Link href="/contact/message">Message</Link>
      </div>
      {children}
    </div>
  );
};

export default ContactLayout;

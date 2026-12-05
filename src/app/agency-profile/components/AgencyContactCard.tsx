interface Props {
  contact: {
    phone: string;
    email: string;
    response: string;
  };
  whyChooseUs: string[];
}

export default function AgencyContactCard({ contact, whyChooseUs }: Props) {
  return (
    <aside className="sidebar">
      {/* CONTACT */}
      <div className="contact-panel">
        <h3>Contact Information</h3>

        <div className="contact-row">
          <span>📞</span>
          <p>{contact.phone}</p>
        </div>

        <div className="contact-row">
          <span>📧</span>
          <p>{contact.email}</p>
        </div>

        <div className="contact-row muted">
          <span>⏱</span>
          <p>{contact.response}</p>
        </div>

        <button className="contact-btn small">
          Message
        </button>
      </div>

      {/* WHY CHOOSE US */}
      <div className="why-card">
        <h4>Why Choose Us</h4>

        <div className="why-buttons">
          {whyChooseUs.map((item) => (
            <span key={item} className="why-btn">
              {item}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}

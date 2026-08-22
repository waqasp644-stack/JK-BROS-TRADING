import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import SectionTitle from '../components/common/SectionTitle';
import { saveContactMessage } from '../services/contactService';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      await saveContactMessage(form);

      setStatus('Thanks! Your message has been received.');

      setForm({
        name: '',
        email: '',
        message: '',
      });
    } catch {
      setStatus('Something went wrong. Please try again.');
    }
  };

  return (
    <section className="section contact-page">
      <div className="container contact-grid">

        <div>
          <SectionTitle
            eyebrow="CONTACT"
            title="Let’s talk."
            text="Have a product question, order question or business inquiry? Send us a message."
          />

          <div className="contact-list">

            <span>
              <MapPin size={18} />
              Dubai, United Arab Emirates
            </span>

            <a href="tel:+971500000000">
              <Phone size={18} />
              +971 50 000 0000
            </a>

            <a href="mailto:jkbrostrading@gmail.com">
              <Mail size={18} />
              jkbrostrading@gmail.com
            </a>

          </div>
        </div>

        <form className="form-card" onSubmit={submit}>

          <label>
            Name
            <input
              required
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />
          </label>

          <label>
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />
          </label>

          <label>
            Message
            <textarea
              required
              rows="7"
              value={form.message}
              onChange={(e) =>
                setForm({
                  ...form,
                  message: e.target.value,
                })
              }
            />
          </label>

          {status && (
            <p className="form-status">
              {status}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
          >
            Send message
          </button>

        </form>

      </div>
    </section>
  );
}
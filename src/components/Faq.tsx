'use client';

import { useState } from 'react';
import styles from '@/components/Marketplace.module.css';

type Faq = {
  question: string;
  answer: string;
};

const FAQ_LIST: Faq[] = [
  {
    question: 'Apa itu Premigo.id?',
    answer:
      'Marketplace yang menyediakan berbagai aplikasi premium dengan harga terjangkau dalam satu platform.',
  },
  {
    question: 'Apakah harus menghubungi seller untuk membeli?',
    answer:
      'Proses utama tersedia agar pengguna dapat memilih produk, checkout, dan melakukan pembayaran langsung melalui website.',
  },
  {
    question: 'Bagaimana mengetahui masa premium akan berakhir?',
    answer:
      'Sistem secara otomatis menyediakan pengingat tiga hari (H-3) sebelum masa berlangganan berakhir.',
  },
  {
    question: 'Bagaimana mendapatkan poin reward?',
    answer: 'Poin diperoleh setelah pengguna menyelesaikan transaksi pembayaran.',
  },
  {
    question: 'Bagaimana jika mengalami masalah setelah membeli?',
    answer:
      'Pengguna dapat menggunakan layanan bantuan, menghubungi seller/admin, atau mengajukan pengaduan.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className={styles.faqContainer}>
      <h1 className={styles.faqTitle}>Pertanyaan Umum (FAQ)</h1>

      <p className={styles.faqSub}>
        Temukan jawaban atas pertanyaan yang sering diajukan sebelum membeli.
      </p>

      <div className={styles.faqList}>
        {FAQ_LIST.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={faq.question} className={styles.faqItem}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className={styles.faqQuestion}
              >
                <span>{faq.question}</span>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {isOpen && <p className={styles.faqAnswer}>{faq.answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

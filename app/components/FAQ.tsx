'use client'

import { useState } from 'react'

const faqs = [
  {
    question: "Berapa biaya jasa arsitek di Situbondo?",
    answer: "Biaya jasa arsitek bervariasi tergantung kompleksitas proyek. Untuk desain rumah tinggal, biaya berkisar 3-8% dari total biaya pembangunan. Kami menyediakan konsultasi gratis untuk estimasi yang lebih akurat."
  },
  {
    question: "Berapa lama proses desain arsitektur?",
    answer: "Proses desain biasanya memakan waktu 2-6 minggu tergantung kompleksitas proyek. Ini termasuk konsep awal, pengembangan desain, dan finalisasi gambar kerja."
  },
  {
    question: "Apakah ADA Studio melayani area di luar Situbondo?",
    answer: "Ya, kami melayani seluruh wilayah Jawa Timur dan sekitarnya. Untuk proyek di luar Situbondo, akan ada biaya tambahan untuk transportasi dan akomodasi tim."
  },
  {
    question: "Apa saja dokumen yang diperlukan untuk memulai proyek?",
    answer: "Dokumen yang diperlukan meliputi: sertifikat tanah, IMB (jika ada), survey topografi, dan brief kebutuhan klien. Tim kami akan membantu mempersiapkan dokumen yang diperlukan."
  },
  {
    question: "Apakah ada garansi untuk hasil desain?",
    answer: "Ya, kami memberikan garansi revisi desain hingga klien puas. Untuk jasa pembangunan, kami memberikan garansi konstruksi sesuai standar industri."
  }
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-section px-6 md:px-12 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-darker-grotesque font-black text-display uppercase tracking-tight text-primary text-center mb-16">
          PERTANYAAN UMUM
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-border rounded-lg overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-darker-grotesque font-semibold text-lg text-primary">
                    {faq.question}
                  </h3>
                  <span className="text-accent text-xl">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ